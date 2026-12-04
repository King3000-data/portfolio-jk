// Number formatting shared by server and client components.
export const fmt = {
  int: (v) => Math.round(v).toLocaleString('en-US'),
  pct: (v, d = 0) => `${(v * 100).toFixed(d)}%`,
  gbp: (v) => `£${Math.round(v).toLocaleString('en-GB')}`,
  num: (v, d = 1) => Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }),
  rate: (v) => (v >= 10 ? Math.round(v).toLocaleString('en-US') : v.toFixed(1)),
  p: (p) => {
    if (p >= 0.001) return p.toFixed(3);
    const [m, e] = p.toExponential(1).split('e');
    return `${m} × 10${superscript(e)}`;
  },
};

function superscript(e) {
  const map = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  return String(Number(e))
    .split('')
    .map((c) => map[c] ?? c)
    .join('');
}
