import { formatMad, initials } from './format';

describe('formatMad', () => {
  it('rounds and groups amounts with the MAD suffix', () => {
    expect(formatMad(12500)).toBe('12,500 MAD');
    expect(formatMad(640.4)).toBe('640 MAD');
  });
});

describe('initials', () => {
  it('takes at most two uppercase initials', () => {
    expect(initials('Salma Benjelloun')).toBe('SB');
    expect(initials('Achraf Taffah')).toBe('AT');
    expect(initials('  cher   ')).toBe('C');
  });
});
