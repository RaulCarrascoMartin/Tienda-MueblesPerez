import { normalizeText } from './normalize-text';

describe('normalizeText', () => {
  it('removes accents and upper case', () => {
    expect(normalizeText('ÁviLa Coruña')).toBe('avila coruna');
  });
});
