import { getChainId } from './getChainId';

// Mock the networks module since it's imported
jest.mock('./networks', () => ({
  __esModule: true,
  default: {
    // Example networks for testing
    ethereum: {
      chain_id: 1,
      chain_aliases: ['mainnet', 'eth']
    },
    polygon: {
      chain_id: 137,
      chain_aliases: ['matic', 'polygon-mainnet']
    },
    optimism: {
      chain_id: 10,
      chain_aliases: ['op', 'optimism-mainnet']
    },
    arbitrum: {
      chain_id: 42161,
      chain_aliases: ['arb', 'arbitrum-one']
    },
    goerli: {
      chain_id: 5,
      chain_aliases: ['ethereum-goerli', 'eth-goerli']
    },
    'polygon-mumbai': {
      chain_id: 80001,
      chain_aliases: ['mumbai', 'polygon-testnet']
    },
    localhost: {
      chain_id: 31337,
      chain_aliases: ['local', 'dev']
    }
  }
}));

describe('getChainId', () => {
  it('should return the correct chain ID when given a valid network name', () => {
    expect(getChainId('ethereum')).toBe(1);
    expect(getChainId('polygon')).toBe(137);
    expect(getChainId('optimism')).toBe(10);
    expect(getChainId('arbitrum')).toBe(42161);
    expect(getChainId('goerli')).toBe(5);
    expect(getChainId('polygon-mumbai')).toBe(80001);
    expect(getChainId('localhost')).toBe(31337);
  });

  it('should return the correct chain ID when given a valid alias', () => {
    expect(getChainId('mainnet')).toBe(1); // alias for ethereum
    expect(getChainId('eth')).toBe(1);     // alias for ethereum
    expect(getChainId('matic')).toBe(137); // alias for polygon
    expect(getChainId('polygon-mainnet')).toBe(137); // alias for polygon
    expect(getChainId('op')).toBe(10); // alias for optimism
    expect(getChainId('optimism-mainnet')).toBe(10); // alias for optimism
    expect(getChainId('arb')).toBe(42161); // alias for arbitrum
    expect(getChainId('arbitrum-one')).toBe(42161); // alias for arbitrum
    expect(getChainId('ethereum-goerli')).toBe(5); // alias for goerli
    expect(getChainId('eth-goerli')).toBe(5); // alias for goerli
    expect(getChainId('mumbai')).toBe(80001); // alias for polygon-mumbai
    expect(getChainId('polygon-testnet')).toBe(80001); // alias for polygon-mumbai
    expect(getChainId('local')).toBe(31337); // alias for localhost
    expect(getChainId('dev')).toBe(31337); // alias for localhost
  });

  it('should return null for invalid network name or alias', () => {
    expect(getChainId('invalid-network')).toBeNull();
    expect(getChainId('nonexistent')).toBeNull();
    expect(getChainId('fake-chain')).toBeNull();
    expect(getChainId('')).toBeNull();
    expect(getChainId('unknown')).toBeNull();
  });

  it('should handle case-sensitive inputs correctly', () => {
    // Network names and aliases are case-sensitive
    expect(getChainId('ETHEREUM')).toBeNull();
    expect(getChainId('Mainnet')).toBeNull();
    expect(getChainId('POLYGON')).toBeNull();
    expect(getChainId('Matic')).toBeNull();
  });

  it('should distinguish between network names and aliases properly', () => {
    // Ensure that both network names and aliases return the same chain ID
    expect(getChainId('ethereum')).toBe(getChainId('mainnet'));
    expect(getChainId('ethereum')).toBe(getChainId('eth'));
    expect(getChainId('polygon')).toBe(getChainId('matic'));
    expect(getChainId('polygon')).toBe(getChainId('polygon-mainnet'));
  });
});