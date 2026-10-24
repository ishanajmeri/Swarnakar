/**
 * Development size charts, and the rule that decides which chart and which
 * sizes each catalogue product is offered in.
 *
 * Shared by the size seed, which writes the charts and the per-listing sizes,
 * and the order seed, which needs to know which sizes exist.
 */

const range = (from, to, step = 1) => {
  const values = [];
  for (let value = from; value <= to + 1e-9; value += step) {
    values.push(Math.round(value * 10) / 10);
  }
  return values;
};

// Indian ring sizes, with the inner circumference each one fits.
const RING_SIZES = range(1, 30).map(n => {
  const circumference = Math.round((39.8 + n) * 10) / 10;
  return { label: String(n), value: circumference, description: `${circumference} mm inner circumference` };
});

// Necklace lengths in inches, named by where each one falls on the body.
const NECKLACE_NAMES = {
  14: 'Collar',
  16: 'Choker',
  17: 'Choker',
  18: 'Princess',
  20: 'Matinee',
  22: 'Matinee',
  24: 'Matinee',
  26: 'Opera',
  28: 'Opera',
  30: 'Opera'
};

// Bracelets are sized by the bangle trade notation. Customers see the size
// only; the inside diameter in mm is stored as the value.
const BRACELET_SIZES = [
  ['2.2', 54],
  ['2.3', 55.6],
  ['2.4', 57.2],
  ['2.5', 58.7],
  ['2.6', 60.3],
  ['2.7', 61.9],
  ['2.8', 63.5],
  ['2.9', 65.1],
  ['2.10', 66.7],
  ['2.12', 69.9],
  ['2.14', 73],
  ['2.15', 74.6],
  ['3.0', 76]
].map(([label, mm]) => ({ label, value: mm, description: `${mm} mm inside diameter` }));

const cm = (values, names = {}) =>
  values.map(value => ({ label: `${value} cm`, value, description: names[value] || null }));

const inches = (values, names = {}) =>
  values.map(value => ({ label: `${value}"`, value, description: names[value] || null }));

export const SIZE_CHARTS = [
  { code: 'RING_IN', category: 'Rings', title: 'Ring size', unit: 'Indian size', sizes: RING_SIZES },
  {
    code: 'NECKLACE_LEN',
    category: 'Necklaces',
    title: 'Necklace length',
    unit: 'in',
    sizes: inches([14, 16, 17, 18, 20, 22, 24, 26, 28, 30], NECKLACE_NAMES)
  },
  { code: 'BRACELET', category: 'Bracelets', title: 'Bracelet size', unit: 'bangle size', sizes: BRACELET_SIZES },
  { code: 'CHAIN_LEN', category: 'Chain', title: 'Chain length', unit: 'cm', sizes: cm([40, 45, 50, 55, 60]) }
];

/**
 * The chart a product is sized by, or null for pieces sold in one size
 * (earrings, pendants, brooches, accessories).
 */
export const chartCodeFor = product => {
  switch (product.category) {
    case 'Rings':
      return 'RING_IN';
    case 'Necklaces':
      return 'NECKLACE_LEN';
    case 'Chain':
      return 'CHAIN_LEN';
    case 'Bracelets':
      return 'BRACELET';
    default:
      return null;
  }
};

const parseLength = text => {
  const match = /(\d+(?:\.\d+)?)\s*cm/.exec(text || '');
  return match ? parseFloat(match[1]) : null;
};

/**
 * The sizes a product is offered in, each with its surcharge and stock.
 *
 * Rings come in every Indian size, 1 to 30, at one price. Lengths cost 2% more per
 * step above the product's own length, for the extra metal. A product whose
 * title names its length (e.g. "Aurelia Chain, 45 cm") is sold in that length
 * only. One size of every fifth product is sold out, so the storefront has a
 * sold-out state to show.
 */
export const listingSizesFor = (product, index) => {
  const code = chartCodeFor(product);
  if (!code) return [];

  const chart = SIZE_CHARTS.find(item => item.code === code);
  // Catalogue lengths are in cm; a chart in inches is compared after converting.
  const inChartUnit = length => (length && chart.unit === 'in' ? length / 2.54 : length);
  const ownLength = inChartUnit(parseLength(product.info.size));
  const lengthInTitle = parseLength(product.title);

  let sizes = chart.sizes;
  if (lengthInTitle && chart.unit === 'cm') {
    sizes = sizes.filter(size => size.value === lengthInTitle);
  }

  const defaultLabel = (() => {
    if (code === 'RING_IN') return '12';
    if (code === 'BRACELET') return '2.6';
    if (ownLength) {
      const closest = sizes.reduce((best, size) =>
        Math.abs(size.value - ownLength) < Math.abs(best.value - ownLength) ? size : best
      );
      return closest.label;
    }
    return sizes[Math.floor(sizes.length / 2)].label;
  })();
  const defaultPosition = sizes.findIndex(size => size.label === defaultLabel);
  const isLength = chart.unit === 'cm' || chart.unit === 'in';

  return sizes.map((size, position) => {
    const stepsAbove = position - defaultPosition;
    const extraCost = isLength && stepsAbove > 0 ? Math.round(product.cost * 0.02 * stepsAbove) : 0;
    const soldOut = index % 5 === 0 && position === sizes.length - 1 && sizes.length > 1;

    return {
      chartCode: code,
      label: size.label,
      extraCost,
      inventoryCount: soldOut ? 0 : 3,
      isDefault: size.label === defaultLabel
    };
  });
};
