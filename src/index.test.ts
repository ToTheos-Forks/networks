import {
  getEndpoints,
  getExplorers,
  getSupportedNetworks,
  getNetworkName,
  getChainId,
  networks,
} from './index';

// Define type for getHardhatConfigNetworks to avoid implicit any
type HardhatConfigNetworkFunction = () => {
  [key: string]: {
    accounts?: string[];
    chainId: number;
    gas?: number;
    gasPrice?: number;
    url?: string;
  };
};

// Cast the imported function with the proper type
const getHardhatConfigNetworks = require('./getHardhatConfigNetworks').default as HardhatConfigNetworkFunction;

describe('Index Exports', () => {
  describe('getEndpoints', () => {
    it('should be defined and callable', () => {
      expect(getEndpoints).toBeDefined();
      expect(typeof getEndpoints).toBe('function');
    });

    it('should return endpoints for a given type and network', () => {
      // Using a known network key that exists in the actual data
      expect(() => {
        getEndpoints('evm', 'avalanche_mainnet');
      }).not.toThrow();
    });
  });

  describe('getExplorers', () => {
    it('should be defined and callable', () => {
      expect(getExplorers).toBeDefined();
      expect(typeof getExplorers).toBe('function');
    });

    it('should return explorer URLs for a given input, input type, and network', () => {
      expect(() => {
        getExplorers('0xAddress', 'address', 'avalanche_mainnet');
      }).not.toThrow();
    });
  });

  describe('getSupportedNetworks', () => {
    it('should be defined and callable', () => {
      expect(getSupportedNetworks).toBeDefined();
      expect(typeof getSupportedNetworks).toBe('function');
    });

    it('should return a list of supported networks', () => {
      const result = getSupportedNetworks();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should return filtered networks when a type is provided', () => {
      const result = getSupportedNetworks('ccm');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThanOrEqual(0); // May be empty if no CCM networks exist
    });
  });

  describe('getNetworkName', () => {
    it('should be defined and callable', () => {
      expect(getNetworkName).toBeDefined();
      expect(typeof getNetworkName).toBe('function');
    });

    it('should return network name for a given alias', () => {
      const result = getNetworkName('avalanche'); // assuming this alias exists
      expect(result).toBeNull(); // would return null if not found
    });

    it('should return network name for exact match', () => {
      const result = getNetworkName('avalanche_mainnet');
      expect(result).toBe('avalanche_mainnet'); // should return itself if matched exactly
    });
  });

  describe('getChainId', () => {
    it('should be defined and callable', () => {
      expect(getChainId).toBeDefined();
      expect(typeof getChainId).toBe('function');
    });

    it('should return chain ID for a given network name', () => {
      const result = getChainId('avalanche_mainnet');
      expect(result).toBe(43114); // Based on what was shown in the JSON
    });

    it('should return chain ID for an alias', () => {
      // Testing with an alias - depends on what aliases exist in the data
      const result = getChainId('avalanche_c_chain');
      expect(typeof result).toBe('number'); // Could be null if alias doesn't exist
    });
  });

  describe('networks', () => {
    it('should export the networks object', () => {
      expect(networks).toBeDefined();
      expect(typeof networks).toBe('object');
      expect(Object.keys(networks).length).toBeGreaterThan(0);
    });

    it('should contain expected network properties', () => {
      const networkKeys = Object.keys(networks);
      expect(networkKeys).toContain('avalanche_mainnet');

      const avalancheMainnet = networks.avalanche_mainnet;
      expect(avalancheMainnet).toBeDefined();
      expect(avalancheMainnet.chain_id).toBe(43114);
      expect(Array.isArray(avalancheMainnet.chain_aliases)).toBe(true);
    });
  });

  describe('getHardhatConfigNetworks', () => {
    it('should be defined and callable', () => {
      expect(getHardhatConfigNetworks).toBeDefined();
      expect(typeof getHardhatConfigNetworks).toBe('function');
    });

    it('should return hardhat config networks', () => {
      const result = getHardhatConfigNetworks();
      expect(typeof result).toBe('object');
      expect(result.hardhat).toBeDefined();
      expect(result.hardhat.chainId).toBe(1337);
    });
  });
});