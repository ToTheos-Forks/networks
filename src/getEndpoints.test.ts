import { getEndpoints } from './getEndpoints';
import networks from './networks';

describe('getEndpoints', () => {
  // Test that valid networks and types return expected results
  test('should return endpoints for valid network and type', () => {
    const result = getEndpoints('evm', 'avalanche_mainnet');
    
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    
    // Check that all returned endpoints have the correct type
    result.forEach(endpoint => {
      expect(endpoint.type).toBe('evm');
      expect(endpoint.url).toBeDefined();
      expect(typeof endpoint.url).toBe('string');
    });
  });

  test('should return empty array when no matching endpoints found', () => {
    const result = getEndpoints('cosmos-grpc', 'avalanche_mainnet'); // Using a type that probably doesn't exist for this network
    
    expect(result).toEqual([]);
  });

  test('should throw an error when network does not exist', () => {
    const nonExistentNetwork = 'nonexistent_network';
    
    expect(() => {
      getEndpoints('evm', nonExistentNetwork);
    }).toThrow(`Network ${nonExistentNetwork} does not exist.`);
  });

  test('should handle different API types correctly', () => {
    // Since we know avalanche_mainnet has EVM endpoints, test another type
    // that might not exist to ensure filtering works properly
    const evmEndpoints = getEndpoints('evm', 'avalanche_mainnet');
    const cosmosHttpEndpoints = getEndpoints('cosmos-http', 'avalanche_mainnet');
    
    // EVM endpoints should exist for Avalanche
    expect(evmEndpoints.length).toBeGreaterThan(0);
    
    // Cosmos HTTP endpoints likely don't exist for Avalanche
    expect(cosmosHttpEndpoints.length).toBe(0);
  });

  test('should filter endpoints correctly by type', () => {
    const result = getEndpoints('evm', 'avalanche_mainnet');
    
    result.forEach(endpoint => {
      expect(endpoint.type).toBe('evm');
    });
  });

  test('should work with other valid network names', () => {
    // Find another network in the data to test with
    const networkKeys = Object.keys(networks);
    const testNetwork = networkKeys.find(key => {
      const networkData = (networks as any)[key];
      return key !== 'avalanche_mainnet' && networkData?.api && networkData.api.length > 0;
    });

    if (testNetwork) {
      const networkData = (networks as any)[testNetwork];
      const sampleEndpointType = networkData.api[0]?.type;
      if (sampleEndpointType) {
        const result = getEndpoints(sampleEndpointType, testNetwork);

        expect(result).toBeDefined();
        expect(Array.isArray(result)).toBe(true);
      }
    }
  });

  test('should throw error for non-string network name', () => {
    // @ts-expect-error Testing invalid input
    expect(() => getEndpoints('evm', null)).toThrow();
    // @ts-expect-error Testing invalid input
    expect(() => getEndpoints('evm', undefined)).toThrow();
  });
});