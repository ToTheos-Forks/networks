import { getExplorers } from './getExplorers';

// Mock the networks module before importing anything that uses it
jest.mock('./networks', () => {
  return {
    ethereum: {
      apps: [
        {
          type: 'explorer',
          url: 'https://etherscan.io/',
          address: 'address/${address}',
          tx: 'tx/${tx}',
        },
        {
          type: 'explorer',
          url: 'https://polygonscan.com/',
          address: 'addr/${address}',
          tx: 'transaction/${tx}',
        },
        {
          type: 'wallet',
          url: 'https://mywallet.com/',
        },
      ],
    },
    bitcoin: {
      apps: [
        {
          type: 'explorer',
          url: 'https://blockchain.info/',
          address: 'address/${address}',
          tx: 'tx/${tx}',
        },
      ],
    },
    invalid_network: {
      // Network without apps property
    },
    no_explorers: {
      apps: [
        {
          type: 'wallet',
          url: 'https://mywallet.com/',
        },
      ],
    },
    no_address_field: {
      apps: [
        {
          type: 'explorer',
          url: 'https://some-explorer.com/',
          tx: 'tx/${tx}', // only has tx, no address field
        },
      ],
    },
  };
});

describe('getExplorers', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return explorer URLs for address input', () => {
    const result = getExplorers(
      '0x1234567890abcdef',
      'address',
      'ethereum'
    );

    expect(result).toEqual([
      'https://etherscan.io/address/0x1234567890abcdef',
      'https://polygonscan.com/addr/0x1234567890abcdef',
    ]);
  });

  it('should return explorer URLs for transaction input', () => {
    const result = getExplorers(
      '0xabcdef1234567890',
      'tx',
      'ethereum'
    );

    expect(result).toEqual([
      'https://etherscan.io/tx/0xabcdef1234567890',
      'https://polygonscan.com/transaction/0xabcdef1234567890',
    ]);
  });

  it('should return explorer URLs for different network', () => {
    const result = getExplorers(
      '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      'address',
      'bitcoin'
    );

    expect(result).toEqual([
      'https://blockchain.info/address/1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    ]);
  });

  it('should throw error when network does not exist', () => {
    expect(() => {
      getExplorers('0x1234567890abcdef', 'address', 'nonexistent' as any);
    }).toThrow('Network not found');
  });

  it('should throw error when network does not have apps property', () => {
    expect(() => {
      getExplorers('0x1234567890abcdef', 'address', 'invalid_network' as any);
    }).toThrow('Explorers not available for the provided network');
  });

  it('should return empty array when network has no explorer apps', () => {
    const result = getExplorers('0x1234567890abcdef', 'address', 'no_explorers' as any);
    expect(result).toEqual([]);
  });

  it('should return empty array when no explorers match input type', () => {
    const result = getExplorers('0x1234567890abcdef', 'address', 'no_address_field' as any);
    expect(result).toEqual([]);
  });
});