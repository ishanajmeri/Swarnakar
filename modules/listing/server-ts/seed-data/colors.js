/**
 * Development metal colours, and the rule that decides which colours each
 * catalogue product is offered in.
 */

export const COLORS = [
  { code: 'GOLD', name: 'Gold', hex: '#D4AF37' },
  { code: 'SILVER', name: 'Silver', hex: '#C0C0C0' },
  { code: 'ROSE_GOLD', name: 'Rose Gold', hex: '#B76E79' }
];

// The colour each catalogue material reads as.
const COLOR_OF_MATERIAL = {
  '18K yellow gold': 'GOLD',
  '18K rose gold': 'ROSE_GOLD',
  '18K white gold': 'SILVER',
  platinum: 'SILVER',
  '999 gold': 'GOLD'
};

/**
 * The colours a product is offered in: every product comes in all three, with
 * the colour of its own material selected by default (three-gold pieces
 * default to gold).
 */
export const listingColorsFor = product => {
  const own = COLOR_OF_MATERIAL[product.info.color] || 'GOLD';
  return COLORS.map(color => ({ code: color.code, isDefault: color.code === own }));
};
