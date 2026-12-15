import { formatiereDauer } from './dauer';

describe('formatiereDauer', () => {
  it('zeigt Minuten unter einer Stunde', () => {
    expect(formatiereDauer(11)).toBe('11 Min.');
  });

  it('zeigt ganze Stunden ohne Minuten', () => {
    expect(formatiereDauer(120)).toBe('2 Std.');
  });

  it('zeigt Stunden und Minuten', () => {
    expect(formatiereDauer(90)).toBe('1 Std. 30 Min.');
  });

  it('rundet auf ganze Minuten', () => {
    expect(formatiereDauer(4.6)).toBe('5 Min.');
  });

  it.each([0, -5, Number.NaN, Number.POSITIVE_INFINITY])('lehnt %p ab', (wert) => {
    expect(() => formatiereDauer(wert)).toThrow(RangeError);
  });
});
