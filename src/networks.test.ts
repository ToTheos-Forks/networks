import networks from './networks';

// Define types for our network objects to satisfy TypeScript
interface Denom {
  denom: string;
  exponent: number;
}

interface Asset {
  denoms: Denom[];
  base: string;
  symbol: string;
}

interface FeeAsset {
  denom: string;
  gas: number;
  gas_price: number;
}

interface Api {
  url: string;
  type: string;
}

interface Staking {
  denom: string;
}

interface App {
  type: string;
  url: string;
  tx?: string;
  address?: string;
}

interface Network {
  type: string; // 'mainnet' | 'testnet'
  chain_id: number;
  chain_name: string;
  chain_aliases?: string[];
  assets: Asset[];
  api: Api[];
  fees?: {
    assets: FeeAsset[];
  };
  bech32_prefix?: string;
  staking?: Staking;
  apps?: App[];
}

type Networks = Record<string, Network>;

describe('Networks Module', () => {
  // Test that the networks module exports correctly
  test('should export networks object', () => {
    expect(networks).toBeDefined();
    expect(typeof networks).toBe('object');
  });

  test('should have expected network keys', () => {
    const expectedKeys = [
      'avalanche_mainnet',
      'avalanche_testnet',
      'arbitrum_mainnet',
      'arbitrum_sepolia',
      'base_mainnet',
      'base_sepolia',
      'polygon_mainnet',
      'amoy_testnet',
      'btc_testnet',
      'btc_mainnet',
      'bsc_mainnet',
      'eth_mainnet',
      'zeta_mainnet',
      'zeta_testnet',
      'bsc_testnet',
      'sepolia_testnet',
      'solana_devnet',
      'kaia_testnet'
    ];

    expectedKeys.forEach(key => {
      expect(networks).toHaveProperty(key);
    });
  });

  test('should have expected properties for each network', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];

      // Check that each network has required properties
      expect(network).toHaveProperty('type'); // 'mainnet' or 'testnet'
      expect(network).toHaveProperty('chain_id');
      expect(network).toHaveProperty('chain_name');

      // Check that assets array exists
      expect(network).toHaveProperty('assets');
      expect(Array.isArray(network.assets)).toBe(true);

      // Check individual asset properties
      if (network.assets && network.assets.length > 0) {
        const asset = network.assets[0];
        expect(asset).toHaveProperty('denoms');
        expect(asset).toHaveProperty('base');
        expect(asset).toHaveProperty('symbol');

        // Check individual denom properties
        if (asset.denoms && asset.denoms.length > 0) {
          asset.denoms.forEach((denom: Denom) => {
            expect(denom).toHaveProperty('denom');
            expect(denom).toHaveProperty('exponent');
          });
        }
      }

      // Check that api array exists
      expect(network).toHaveProperty('api');
      expect(Array.isArray(network.api)).toBe(true);

      // Check api properties
      if (network.api && network.api.length > 0) {
        network.api.forEach((api: Api) => {
          expect(api).toHaveProperty('url');
          expect(api).toHaveProperty('type');
        });
      }
    });
  });

  test('should have correct chain_id types', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      expect(Number.isInteger(network.chain_id)).toBe(true);
    });
  });

  test('should have correct type values', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      expect(['mainnet', 'testnet']).toContain(network.type);
    });
  });

  test('should have expected network aliases', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      if (network.chain_aliases) {
        expect(Array.isArray(network.chain_aliases)).toBe(true);
      }
    });

    // Specific test for a known network that has aliases
    const ethMainnet = (typedNetworks as any).eth_mainnet as Network;
    if (ethMainnet?.chain_aliases) {
      expect(ethMainnet.chain_aliases).toContain('eth');
    }
  });

  test('should have correct asset structures', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      if (network.assets && network.assets.length > 0) {
        network.assets.forEach((asset: Asset) => {
          expect(Array.isArray(asset.denoms)).toBe(true);

          asset.denoms.forEach((denom: Denom) => {
            expect(typeof denom.denom).toBe('string');
            expect(Number.isInteger(denom.exponent)).toBe(true);
            expect(denom.exponent >= 0).toBe(true);
          });

          expect(typeof asset.base).toBe('string');
          expect(typeof asset.symbol).toBe('string');
        });
      }
    });
  });

  test('should have correct API structures', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      if (network.api && network.api.length > 0) {
        network.api.forEach((api: Api) => {
          expect(typeof api.url).toBe('string');
          expect(typeof api.type).toBe('string');
          // Valid URL format - supporting http, https, ws, wss protocols
          expect(api.url).toMatch(/^https?:\/\/|^wss?:\/\//);
        });
      }
    });
  });

  test('should have fees property for networks that have fees', () => {
    const typedNetworks = networks as Networks;
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      if (network.fees) {
        expect(network.fees).toHaveProperty('assets');
        expect(Array.isArray(network.fees.assets)).toBe(true);

        network.fees.assets.forEach((feeAsset: FeeAsset) => {
          expect(feeAsset).toHaveProperty('denom');
          expect(feeAsset).toHaveProperty('gas');
          expect(feeAsset).toHaveProperty('gas_price');

          expect(typeof feeAsset.denom).toBe('string');
          expect(Number.isInteger(feeAsset.gas)).toBe(true);
          expect(Number.isInteger(feeAsset.gas_price)).toBe(true);
        });
      }
    });
  });

  test('should handle special network properties correctly', () => {
    const typedNetworks = networks as Networks;

    // Networks with bech32_prefix
    const zetaMainnet = (typedNetworks as any).zeta_mainnet as Network;
    if (zetaMainnet?.bech32_prefix) {
      expect(typeof zetaMainnet.bech32_prefix).toBe('string');
    }

    const zetaTestnet = (typedNetworks as any).zeta_testnet as Network;
    if (zetaTestnet?.bech32_prefix) {
      expect(typeof zetaTestnet.bech32_prefix).toBe('string');
    }

    // Networks with staking info
    if (zetaMainnet?.staking) {
      expect(zetaMainnet.staking).toHaveProperty('denom');
    }

    if (zetaTestnet?.staking) {
      expect(zetaTestnet.staking).toHaveProperty('denom');
    }

    // Networks with apps
    Object.keys(typedNetworks).forEach(networkKey => {
      const network: Network = typedNetworks[networkKey];
      if (network.apps) {
        expect(Array.isArray(network.apps)).toBe(true);
        network.apps.forEach((app: App) => {
          expect(app).toHaveProperty('type');
          expect(app).toHaveProperty('url');
          expect(typeof app.type).toBe('string');
          expect(typeof app.url).toBe('string');
        });
      }
    });
  });
});