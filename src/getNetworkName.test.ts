import { getNetworkName } from './getNetworkName';

describe('getNetworkName', () => {
  // Test cases for exact network key matches
  test('returns network name for exact network key match', () => {
    expect(getNetworkName('avalanche_mainnet')).toBe('avalanche_mainnet');
    expect(getNetworkName('eth_mainnet')).toBe('eth_mainnet');
    expect(getNetworkName('polygon_mainnet')).toBe('polygon_mainnet');
  });

  // Test cases for aliases
  test('returns network name for chain alias matches', () => {
    // Avalanche aliases
    expect(getNetworkName('avalanche_c_chain')).toBe('avalanche_mainnet');
    expect(getNetworkName('avalanche_c')).toBe('avalanche_mainnet');
    expect(getNetworkName('avalanche-c-mainnet')).toBe('avalanche_mainnet');

    // Arbitrum aliases
    expect(getNetworkName('arbitrum')).toBe('arbitrum_mainnet');
    expect(getNetworkName('arbitrum_network')).toBe('arbitrum_mainnet');

    // Polygon aliases
    expect(getNetworkName('polygon')).toBe('polygon_mainnet');
    expect(getNetworkName('polygon_chain')).toBe('polygon_mainnet');

    // Bitcoin aliases
    expect(getNetworkName('btc')).toBe('btc_mainnet');
    expect(getNetworkName('bitcoin')).toBe('btc_mainnet');
    expect(getNetworkName('tbtc')).toBe('btc_testnet');

    // Note: eth_mainnet doesn't have aliases in the data, so skipping 'eth'

    // Sepolia aliases
    expect(getNetworkName('sepolia')).toBe('sepolia_testnet');
    expect(getNetworkName('sepolia-testnet')).toBe('sepolia_testnet');

    // ZetaChain aliases
    expect(getNetworkName('zetachain_mainnet')).toBe('zeta_mainnet');
    expect(getNetworkName('zeta_chain_mainnet')).toBe('zeta_mainnet');
    expect(getNetworkName('zeta-network-mainnet')).toBe('zeta_mainnet');

    // BSC aliases
    expect(getNetworkName('bsc-testnet')).toBe('bsc_testnet');
    expect(getNetworkName('bsc_testnet')).toBe('bsc_testnet');

    // Solana aliases
    expect(getNetworkName('solana_testnet')).toBe('solana_devnet');
    expect(getNetworkName('solana-devnet')).toBe('solana_devnet');

    // Kaia aliases
    expect(getNetworkName('kaia_kairos')).toBe('kaia_testnet');
    expect(getNetworkName('kaia-kairos-testnet')).toBe('kaia_testnet');
  });

  // Case insensitive tests
  test('handles case insensitive matching', () => {
    expect(getNetworkName('AVALANCHE_C_CHAIN')).toBe('avalanche_mainnet');
    expect(getNetworkName('avalanche_c_chain')).toBe('avalanche_mainnet');
    expect(getNetworkName('ARBITRUM')).toBe('arbitrum_mainnet');
    expect(getNetworkName('Polygon')).toBe('polygon_mainnet');
  });

  // Test network key matches (should match the key itself)
  test('returns network name when alias matches the network key case-insensitively', () => {
    expect(getNetworkName('AVALANCHE_MAINNET')).toBe('avalanche_mainnet');
    expect(getNetworkName('avalanche_mainnet')).toBe('avalanche_mainnet');
    expect(getNetworkName('ARBITRUM_MAINNET')).toBe('arbitrum_mainnet');
    expect(getNetworkName('BASE_MAINNET')).toBe('base_mainnet');
    expect(getNetworkName('POLYGON_MAINNET')).toBe('polygon_mainnet');
  });

  // Test negative cases
  test('returns null for non-existent aliases', () => {
    expect(getNetworkName('nonexistent_network')).toBeNull();
    expect(getNetworkName('fake_alias')).toBeNull();
    expect(getNetworkName('')).toBeNull();
    expect(getNetworkName('random_string')).toBeNull();
    expect(getNetworkName('not_a_real_network')).toBeNull();
  });

  // Test edge cases
  test('handles empty string and special inputs', () => {
    expect(getNetworkName('')).toBeNull();
    expect(getNetworkName('   ')).toBeNull(); // spaces shouldn't match anything in the real data
  });

  // Test some specific examples to make sure functionality works as expected
  test('works with known specific examples', () => {
    // Testing some specific mappings from the data
    expect(getNetworkName('avalanche_c_mainnet')).toBe('avalanche_mainnet');
    expect(getNetworkName('arbitrum_sepolia_testnet')).toBe('arbitrum_sepolia');
    expect(getNetworkName('base_sepolia')).toBe('base_sepolia');
    expect(getNetworkName('amoy_testnet')).toBe('amoy_testnet');
    expect(getNetworkName('amoy')).toBe('amoy_testnet');
    expect(getNetworkName('zetachain-athens-testnet')).toBe('zeta_testnet');
    expect(getNetworkName('athens')).toBe('zeta_testnet');
  });
});