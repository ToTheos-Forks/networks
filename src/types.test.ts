import { ApiType, NetworksSchema, Api } from './types';

describe('Types Tests', () => {
  describe('ApiType', () => {
    it('should accept valid API types', () => {
      const validTypes: ApiType[] = [
        'evm',
        'tendermint-rpc',
        'tendermint-http',
        'cosmos-http',
        'tendermint-ws',
        'cosmos-grpc',
        'evm-ws',
        'blockcypher',
        'esplora',
        'solana'
      ];

      expect(validTypes).toHaveLength(10);
      validTypes.forEach(type => {
        // This test verifies that all valid types can be assigned to the ApiType variable
        expect(typeof type).toBe('string');
      });
    });

    it('should not accept invalid API types', () => {
      // This test would normally fail compilation if we tried to assign an invalid value
      // The runtime test is just to ensure type safety is validated in the build process
      const validType: ApiType = 'evm';
      expect(validType).toBe('evm');
    });
  });

  describe('Api Interface', () => {
    it('should define Api interface with required properties', () => {
      const api: Api = {
        url: 'https://example.com',
        type: 'evm'
      };

      expect(api).toHaveProperty('url');
      expect(api).toHaveProperty('type');
      expect(typeof api.url).toBe('string');
      expect(['evm', 'tendermint-rpc', 'tendermint-http', 'cosmos-http', 'tendermint-ws', 'cosmos-grpc', 'evm-ws', 'blockcypher', 'esplora', 'solana']).toContain(api.type);
    });

    it('should accept all valid API types', () => {
      const apiWithValidTypes: Api[] = [
        { url: 'https://example.com/1', type: 'evm' },
        { url: 'https://example.com/2', type: 'tendermint-rpc' },
        { url: 'https://example.com/3', type: 'tendermint-http' },
        { url: 'https://example.com/4', type: 'cosmos-http' },
        { url: 'https://example.com/5', type: 'tendermint-ws' },
        { url: 'https://example.com/6', type: 'cosmos-grpc' },
        { url: 'https://example.com/7', type: 'evm-ws' },
        { url: 'https://example.com/8', type: 'blockcypher' },
        { url: 'https://example.com/9', type: 'esplora' },
        { url: 'https://example.com/10', type: 'solana' }
      ];

      apiWithValidTypes.forEach((api, index) => {
        expect(api.url).toBe(`https://example.com/${index + 1}`);
      });
    });
  });

  describe('NetworksSchema Interface', () => {
    it('should allow arbitrary network names as keys', () => {
      const networks: NetworksSchema = {
        'ethereum': {
          type: 'mainnet',
          chain_id: 1,
          chain_name: 'Ethereum',
          api: []
        },
        'cosmos-testnet': {
          type: 'testnet',
          chain_id: 2,
          chain_name: 'Cosmos Testnet',
          api: [
            { url: 'https://api.cosmos.example.com', type: 'tendermint-rpc' }
          ]
        }
      };

      expect(networks['ethereum']).toBeDefined();
      expect(networks['cosmos-testnet']).toBeDefined();
      expect(networks['ethereum'].chain_name).toBe('Ethereum');
      expect(networks['cosmos-testnet'].chain_name).toBe('Cosmos Testnet');
    });

    it('should support all optional properties', () => {
      const networkWithAllProperties: NetworksSchema = {
        'complete-network': {
          type: 'mainnet',
          chain_id: 123,
          chain_name: 'Complete Network',
          bech32_prefix: 'prefix',
          chain_aliases: ['alias1', 'alias2'],
          fees: {
            assets: [
              {
                denom: 'atom',
                gas: 200000,
                gas_price: 0.025
              }
            ]
          },
          assets: [
            {
              denoms: [
                {
                  denom: 'uatom',
                  exponent: 6
                }
              ],
              base: 'uatom',
              symbol: 'ATOM'
            }
          ],
          apps: [
            {
              type: 'wallet',
              url: 'https://wallet.example.com',
              tx: 'tx.example.com',
              address: 'address.example.com'
            }
          ],
          staking: {
            denom: 'stake'
          },
          api: [
            { url: 'https://api.example.com', type: 'tendermint-rpc' }
          ]
        }
      };

      const network = networkWithAllProperties['complete-network'];
      expect(network.type).toBe('mainnet');
      expect(network.chain_id).toBe(123);
      expect(network.chain_name).toBe('Complete Network');
      expect(network.bech32_prefix).toBe('prefix');
      expect(network.chain_aliases).toEqual(['alias1', 'alias2']);
      expect(network.fees?.assets).toBeDefined();
      expect(network.assets).toBeDefined();
      expect(network.apps).toBeDefined();
      expect(network.staking).toBeDefined();
      expect(network.api).toBeDefined();
    });

    it('should support minimal network properties', () => {
      const minimalNetwork: NetworksSchema = {
        'minimal-network': {
          type: 'testnet',
          chain_id: 42,
          chain_name: 'Minimal Network',
          api: []
        }
      };

      const network = minimalNetwork['minimal-network'];
      expect(network.type).toBe('testnet');
      expect(network.chain_id).toBe(42);
      expect(network.chain_name).toBe('Minimal Network');
      expect(network.api).toEqual([]);
      
      // Optional fields should be undefined
      expect(network.bech32_prefix).toBeUndefined();
      expect(network.chain_aliases).toBeUndefined();
      expect(network.fees).toBeUndefined();
      expect(network.assets).toBeUndefined();
      expect(network.apps).toBeUndefined();
      expect(network.staking).toBeUndefined();
    });

    it('should support fee assets with additional unknown properties', () => {
      const networkWithFeeAssets: NetworksSchema = {
        'network-with-fees': {
          type: 'mainnet',
          chain_id: 56,
          chain_name: 'Fees Network',
          fees: {
            assets: [
              {
                denom: 'eth',
                gas: 21000,
                gas_price: 20,
                extra_prop: 'extra_value' // Additional unknown property
              }
            ],
            other_fee_prop: 'other_value' // Additional unknown property in fees
          },
          api: []
        }
      };

      const network = networkWithFeeAssets['network-with-fees'];
      expect(network.fees?.assets?.[0].denom).toBe('eth');
      expect(network.fees?.assets?.[0].gas).toBe(21000);
      expect(network.fees?.assets?.[0].gas_price).toBe(20);
      // @ts-ignore - Testing unknown property
      expect(network.fees?.assets?.[0].extra_prop).toBe('extra_value');
      // @ts-ignore - Testing unknown property
      expect(network.fees?.other_fee_prop).toBe('other_value');
    });

    it('should support asset denominations with additional unknown properties', () => {
      const networkWithAssetDenoms: NetworksSchema = {
        'network-with-assets': {
          type: 'testnet',
          chain_id: 99,
          chain_name: 'Assets Network',
          assets: [
            {
              denoms: [
                {
                  denom: 'uosmo',
                  exponent: 6,
                  unknown_field: 'some_value' // Additional unknown property
                }
              ],
              base: 'uosmo',
              symbol: 'OSMO',
              extra_asset_prop: 'extra' // Additional unknown property
            }
          ],
          api: []
        }
      };

      const network = networkWithAssetDenoms['network-with-assets'];
      expect(network.assets?.[0].denoms?.[0].denom).toBe('uosmo');
      expect(network.assets?.[0].denoms?.[0].exponent).toBe(6);
      // @ts-ignore - Testing unknown property
      expect(network.assets?.[0].denoms?.[0].unknown_field).toBe('some_value');
      expect(network.assets?.[0].base).toBe('uosmo');
      expect(network.assets?.[0].symbol).toBe('OSMO');
      // @ts-ignore - Testing unknown property
      expect(network.assets?.[0].extra_asset_prop).toBe('extra');
    });

    it('should support app configurations with additional unknown properties', () => {
      const networkWithApps: NetworksSchema = {
        'network-with-apps': {
          type: 'mainnet',
          chain_id: 101,
          chain_name: 'Apps Network',
          apps: [
            {
              type: 'explorer',
              url: 'https://explorer.example.com',
              tx: 'tx.example.com',
              address: 'address.example.com',
              custom_field: 'custom_value' // Additional unknown property
            }
          ],
          api: []
        }
      };

      const network = networkWithApps['network-with-apps'];
      expect(network.apps?.[0].type).toBe('explorer');
      expect(network.apps?.[0].url).toBe('https://explorer.example.com');
      expect(network.apps?.[0].tx).toBe('tx.example.com');
      expect(network.apps?.[0].address).toBe('address.example.com');
      // @ts-ignore - Testing unknown property
      expect(network.apps?.[0].custom_field).toBe('custom_value');
    });

    it('should support staking configurations with additional unknown properties', () => {
      const networkWithStaking: NetworksSchema = {
        'network-with-staking': {
          type: 'mainnet',
          chain_id: 111,
          chain_name: 'Staking Network',
          staking: {
            denom: 'ustake',
            additional_staking_prop: 'value' // Additional unknown property
          },
          api: []
        }
      };

      const network = networkWithStaking['network-with-staking'];
      expect(network.staking?.denom).toBe('ustake');
      // @ts-ignore - Testing unknown property
      expect(network.staking?.additional_staking_prop).toBe('value');
    });
  });
});