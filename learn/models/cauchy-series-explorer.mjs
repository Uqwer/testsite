// Reine Rechenlogik für das Cauchy-Kriterium bei Reihen (Satz 2.16).
// Blöcke werden wie in der VO als Summe von k = n bis n + m geschrieben.

const harmonicPrefix = [0];
function harmonicNumber(k) {
  while (harmonicPrefix.length <= k) {
    const i = harmonicPrefix.length;
    harmonicPrefix.push(harmonicPrefix[i - 1] + 1 / i);
  }
  return harmonicPrefix[k];
}

const p2Prefix = [0];
function p2Partial(k) {
  while (p2Prefix.length <= k) {
    const i = p2Prefix.length;
    p2Prefix.push(p2Prefix[i - 1] + 1 / (i * i));
  }
  return p2Prefix[k];
}

export const SERIES = {
  geometric: {
    id: 'geometric',
    label: 'Geometrische Reihe ∑ (1/2)^k',
    formula: 'a_k = (1/2)^k, k ≥ 0',
    start: 0,
    converges: true,
    limit: 2
  },
  harmonic: {
    id: 'harmonic',
    label: 'Harmonische Reihe ∑ 1/k',
    formula: 'a_k = 1/k, k ≥ 1',
    start: 1,
    converges: false,
    limit: null
  },
  p2: {
    id: 'p2',
    label: 'Reihe ∑ 1/k²',
    formula: 'a_k = 1/k², k ≥ 1',
    start: 1,
    converges: true,
    limit: Math.PI * Math.PI / 6
  }
};

export function getSeries(series) {
  const entry = typeof series === 'string' ? SERIES[series] : series;
  if (!entry) throw new Error('Unbekannte Reihe: ' + series);
  return entry;
}

export function seriesTerm(series, k) {
  const entry = getSeries(series);
  if (!Number.isInteger(k) || k < entry.start) return 0;
  if (entry.id === 'geometric') return 0.5 ** k;
  if (entry.id === 'harmonic') return 1 / k;
  return 1 / (k * k);
}

export function partialSum(series, k) {
  const entry = getSeries(series);
  if (k < entry.start) return 0;
  if (entry.id === 'geometric') return 2 * (1 - 0.5 ** (k + 1));
  if (entry.id === 'harmonic') return harmonicNumber(k);
  return p2Partial(k);
}

// ∑_{k=n}^{n+m} a_k mit n ≥ Startindex und m ∈ ℕ_0
export function blockSum(series, n, m) {
  const entry = getSeries(series);
  if (!Number.isInteger(n) || !Number.isInteger(m) || n < entry.start || m < 0) return NaN;
  if (entry.id === 'geometric') {
    return 0.5 ** n * (1 - 0.5 ** (m + 1)) / (1 - 0.5);
  }
  if (entry.id === 'harmonic') return harmonicNumber(n + m) - harmonicNumber(n - 1);
  return p2Partial(n + m) - p2Partial(n - 1);
}

export function tailSum(series, n, m) {
  return blockSum(series, n, m);
}

// Bei positiven, monoton fallenden Gliedern ist der unendliche Rest eine obere Schranke für alle Blöcke.
export function infiniteTail(series, n) {
  const entry = getSeries(series);
  if (!Number.isInteger(n) || n < entry.start) return NaN;
  if (entry.id === 'geometric') return 2 ** (1 - n);
  if (entry.id === 'harmonic') return Infinity;
  return Math.max(0, entry.limit - p2Partial(n - 1));
}

export function requiredN(series, eps) {
  const entry = getSeries(series);
  if (!(eps > 0) || !Number.isFinite(eps)) throw new Error('ε muss positiv sein');
  if (entry.id === 'harmonic') return null;
  if (entry.id === 'geometric') {
    // Der unendliche Rest 2^(1-n) ist das Supremum der endlichen Blöcke und wird nicht erreicht:
    // Alle Blöcke sind < eps, sobald 2^(1-n) <= eps, also n >= 1 + log2(1/eps).
    return Math.max(entry.start, Math.ceil(1 + Math.log2(1 / eps)));
  }
  let n = entry.start;
  while (infiniteTail(entry, n) > eps + 1e-12) n += 1;
  return n;
}

export function violatingBlock(series, N, eps) {
  const entry = getSeries(series);
  if (!(eps > 0) || !Number.isFinite(eps)) throw new Error('ε muss positiv sein');
  if (!Number.isInteger(N) || N < 0) throw new Error('N muss eine nichtnegative ganze Zahl sein');
  const startN = Math.max(N, entry.start);
  if (entry.id === 'harmonic') {
    // Die harmonische Reihe wächst unbeschränkt; ein Block ab n ≥ startN überschreitet jedes ε.
    let n = startN;
    let m = Math.max(1, n);
    let value = blockSum(entry, n, m);
    let guard = 0;
    while (value < eps && m < 2000000 && guard < 24) {
      m = Math.min(2000000, m * 2);
      if (m >= 2000000) break;
      value = blockSum(entry, n, m);
      guard += 1;
    }
    return value >= eps ? { n, m, value } : null;
  }
  const limitN = requiredN(entry, eps);
  for (let n = startN; n < limitN; n += 1) {
    if (infiniteTail(entry, n) <= eps + 1e-12) break;
    let m = 0;
    let value = blockSum(entry, n, m);
    while (value < eps && m < 500000) {
      m = m === 0 ? 1 : m * 2;
      value = blockSum(entry, n, m);
    }
    if (value >= eps) return { n, m, value };
  }
  return null;
}

export function blockHolds(series, n, m, eps) {
  const value = blockSum(series, n, m);
  return Number.isFinite(value) && Math.abs(value) < eps;
}
