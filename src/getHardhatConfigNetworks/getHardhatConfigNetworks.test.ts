import * as dotenv from "dotenv";
import { getHardhatConfigNetworks } from "./getHardhatConfigNetworks";

// Mock the dotenv module
jest.mock("dotenv", () => ({
  config: jest.fn(),
}));

// Mock the networks module
jest.mock("../networks", () => ({
  __esModule: true,
  default: {
    // Mock network data with fees
    ethereum: {
      chain_id: 1,
      fees: {
        assets: [
          {
            gas: 21000,
            gas_price: 20000000000,
          },
        ],
      },
      api: [
        {
          type: "evm",
          url: "https://mainnet.infura.io/v3/MOCK_INFURA_KEY",
        },
      ],
    },
    polygon: {
      chain_id: 137,
      fees: {
        assets: [
          {
            gas: 21000,
            gas_price: 30000000000,
          },
        ],
      },
      api: [
        {
          type: "evm",
          url: "https://polygon-rpc.com/",
        },
      ],
    },
    // Network without fees (should be skipped)
    unsupported: {
      chain_id: 999,
      api: [
        {
          type: "evm",
          url: "https://unsupported-network.com/",
        },
      ],
      // No fees property, so this network should be skipped
    },
  },
}));

describe("getHardhatConfigNetworks", () => {
  beforeEach(() => {
    // Clear all environment variables before each test
    jest.clearAllMocks();
    process.env = {};
  });

  afterEach(() => {
    jest.resetModules(); // Reset modules to clear cache
  });

  it("should return networks config with default hardhat network when no PRIVATE_KEY is set", () => {
    const result = getHardhatConfigNetworks();

    // Check that hardhat network is included (it has a different structure)
    expect(result.hardhat).toBeDefined();
    expect(result.hardhat.chainId).toBe(1337);
    // The hardhat object has a forking property
    const hardhatWithForking = result.hardhat as any; // Type assertion for the special hardhat object
    expect(hardhatWithForking.forking).toBeDefined();
    expect(hardhatWithForking.forking.blockNumber).toBe(14672712);

    // Check that networks with fees are included
    expect(result.ethereum).toBeDefined();
    expect(result.ethereum.chainId).toBe(1);
    expect(result.ethereum.gas).toBe(21000);
    expect(result.ethereum.gasPrice).toBe(20000000000);
    expect(result.ethereum.url).toBe("https://mainnet.infura.io/v3/MOCK_INFURA_KEY");

    expect(result.polygon).toBeDefined();
    expect(result.polygon.chainId).toBe(137);
    expect(result.polygon.gas).toBe(21000);
    expect(result.polygon.gasPrice).toBe(30000000000);
    expect(result.polygon.url).toBe("https://polygon-rpc.com/");

    // Networks without fees should not be included
    expect(result.unsupported).toBeUndefined();
  });

  it("should include accounts when PRIVATE_KEY is properly formatted", () => {
    process.env.PRIVATE_KEY = "59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d";
    
    const result = getHardhatConfigNetworks();

    // Verify that the accounts array contains the properly formatted private key
    expect(result.ethereum.accounts).toEqual([
      "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d",
    ]);
    expect(result.polygon.accounts).toEqual([
      "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d",
    ]);
  });

  it("should throw error when PRIVATE_KEY starts with 0x", () => {
    process.env.PRIVATE_KEY = "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d";
    
    expect(() => getHardhatConfigNetworks()).toThrow(
      "PRIVATE_KEY env variable should not start with 0x"
    );
  });

  it("should throw error when PRIVATE_KEY is not a valid private key format", () => {
    process.env.PRIVATE_KEY = "invalid-key-format";
    
    expect(() => getHardhatConfigNetworks()).toThrow(
      "PRIVATE_KEY env variable is not a valid private key"
    );
  });

  it("should handle PRIVATE_KEY without 0x prefix correctly", () => {
    process.env.PRIVATE_KEY = "701b615bbdfb9de65240bc28bd21bbc0d996645a3dd57e7b12bc2bdf6f192c82";
    
    const result = getHardhatConfigNetworks();

    expect(result.ethereum.accounts).toEqual([
      "0x701b615bbdfb9de65240bc28bd21bbc0d996645a3dd57e7b12bc2bdf6f192c82",
    ]);
  });

  it("should return empty accounts array when PRIVATE_KEY is empty string", () => {
    process.env.PRIVATE_KEY = "";
    
    const result = getHardhatConfigNetworks();

    expect(result.ethereum.accounts).toEqual([]);
    expect(result.polygon.accounts).toEqual([]);
  });

  it("should handle networks with no EVM API URL properly", () => {
    // Reset module to mock networks with non-EVM API
    jest.resetModules();
    
    // Mock networks module with non-EVM API
    jest.doMock("../networks", () => ({
      __esModule: true,
      default: {
        ethereum: {
          chain_id: 1,
          fees: {
            assets: [
              {
                gas: 21000,
                gas_price: 20000000000,
              },
            ],
          },
          api: [
            {
              type: "non-evm",
              url: "https://non-evm-api.com/",
            },
          ],
        },
      },
    }));
    
    const { getHardhatConfigNetworks: getHardhatConfigNetworksWithNonEvm } = require("./getHardhatConfigNetworks");
    
    const result = getHardhatConfigNetworksWithNonEvm();

    // When no EVM API is found, URL should be empty string
    expect(result.ethereum.url).toBe("");
  });
});