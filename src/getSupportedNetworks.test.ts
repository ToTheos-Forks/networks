import { getSupportedNetworks } from './getSupportedNetworks';

describe('getSupportedNetworks', () => {
  describe('without type parameter', () => {
    it('should return all network names', () => {
      const networks = getSupportedNetworks();
      
      // Check that it returns an array
      expect(Array.isArray(networks)).toBe(true);
      
      // Check that it contains known networks
      expect(networks).toContain('avalanche_mainnet');
      expect(networks).toContain('btc_testnet');
      expect(networks).toContain('eth_mainnet');
      expect(networks).toContain('zeta_testnet');
      expect(networks).toContain('sepolia_testnet');
      expect(networks).toContain('polygon_mainnet');
      expect(networks).toContain('bsc_mainnet');
      expect(networks).toContain('solana_devnet');
      
      // Ensure it returns all available networks (should be quite a few)
      expect(networks.length).toBeGreaterThan(15); // Adjust this number based on actual count
    });
    
    it('should return all networks regardless of type undefined', () => {
      const networksWithUndefined = getSupportedNetworks(undefined);
      const networksWithoutParam = getSupportedNetworks();
      
      expect(networksWithUndefined).toEqual(networksWithoutParam);
    });
  });

  describe('with ccm parameter', () => {
    it('should return only networks that support CCM functionality', () => {
      const ccmNetworks = getSupportedNetworks('ccm');
      
      // Check that it returns an array
      expect(Array.isArray(ccmNetworks)).toBe(true);
      
      // Check that it contains networks that should be included
      expect(ccmNetworks).toContain('avalanche_mainnet');
      expect(ccmNetworks).toContain('avalanche_testnet');
      expect(ccmNetworks).toContain('polygon_mainnet');
      expect(ccmNetworks).toContain('bsc_mainnet');
      expect(ccmNetworks).toContain('arbitrum_mainnet');
      expect(ccmNetworks).toContain('base_mainnet');
      
      // Check that it does NOT contain networks that should be excluded
      expect(ccmNetworks).not.toContain('btc_testnet');
      expect(ccmNetworks).not.toContain('zeta_testnet');
      expect(ccmNetworks).not.toContain('eth_mainnet'); // According to the code, eth_mainnet is excluded
    });
    
    it('should exclude specific networks for CCM: btc_testnet, zeta_testnet, baobab_testnet, eth_mainnet', () => {
      const ccmNetworks = getSupportedNetworks('ccm');
      
      // Based on the implementation, these networks should be excluded from CCM
      const excludedNetworks = [
        'btc_testnet',
        'zeta_testnet', 
        'baobab_testnet', // This network might not exist in the data but according to the code it should be excluded if it did
        'eth_mainnet'
      ];
      
      excludedNetworks.forEach(network => {
        expect(ccmNetworks).not.toContain(network);
      });
    });
  });
  
  describe('with unknown type parameter', () => {
    it('should behave the same as calling without any parameter', () => {
      const networksWithUnknownType = getSupportedNetworks('unknown');
      const networksWithoutParam = getSupportedNetworks();
      
      expect(networksWithUnknownType).toEqual(networksWithoutParam);
    });
    
    it('should return all networks for any non-ccm type', () => {
      const networksForRandomType = getSupportedNetworks('some_random_type');
      const networksForAnotherType = getSupportedNetworks('another_type');
      const networksWithoutParam = getSupportedNetworks();
      
      expect(networksForRandomType).toEqual(networksWithoutParam);
      expect(networksForAnotherType).toEqual(networksWithoutParam);
    });
  });
  
  describe('edge cases', () => {
    it('should handle empty string type parameter', () => {
      const networks = getSupportedNetworks('');
      const networksWithoutParam = getSupportedNetworks();
      
      // Empty string should be treated as no filter (same as undefined)
      expect(networks).toEqual(networksWithoutParam);
    });
    
    it('should handle null as type parameter', () => {
      // Using type assertion to bypass TypeScript check for this test
      const networks = getSupportedNetworks(null as any);
      const networksWithoutParam = getSupportedNetworks();
      
      expect(networks).toEqual(networksWithoutParam);
    });
  });
});