import { decodeJwtToken } from './decodeJwtToken';

describe('decodeJwtToken', () => {
  test('returns the payload for a valid token', () => {
    const payload = btoa(JSON.stringify({ exp: 1999999999 })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
    expect(decodeJwtToken(`header.${payload}.sig`)).toEqual({ exp: 1999999999 });
  });

  test('returns null for a corrupt token', () => {
    expect(decodeJwtToken('not-a-token')).toBeNull();
  });
});
