/**
 * Development catalogue. Rings, necklaces, bracelets and earrings are real Chow
 * Sang Sang products, imported from the retailer's Hong Kong eshop: HKD prices
 * are converted to INR at roughly 10.8 and images are hot-linked from the
 * retailer's CDN, so keep this data out of demos. Pendants, chains, brooches and
 * accessories are invented pieces with placeholder photos.
 *
 * Shared by the `listing` and `category` seeds so that both build the same
 * catalogue and every product lands in the right category.
 */

import { CHOW_SANG_SANG } from './chowSangSang';

// The catalogue is a single flat tier: eight categories, no sub-categories. The
// `category` table still supports nesting, so depth can be added later.
export const CATEGORY_TREE = [
  {
    title: 'Rings',
    description: 'Solitaires, eternity bands, cocktail rings, signets and stacking bands.',
    photo: 'gold,ring,jewellery'
  },
  {
    title: 'Necklaces',
    description: 'Pendants, chokers, chains and statement pieces.',
    photo: 'diamond,necklace,jewellery'
  },
  {
    title: 'Bracelets',
    description: 'Bangles, cuffs, chain bracelets and charm bracelets.',
    photo: 'gold,bracelet,luxury'
  },
  {
    title: 'Earrings',
    description: 'Studs, hoops, drops and ear cuffs.',
    photo: 'diamond,earrings,jewellery'
  },
  {
    title: 'Pendant',
    description: 'Motifs worn on a fine chain, in gold and set stones.',
    photo: 'gold,pendant,jewellery'
  },
  {
    title: 'Chain',
    description: 'Cable, curb and box chains, for the neck and the wrist.',
    photo: 'gold,chain,jewellery'
  },
  {
    title: 'Brooches',
    description: 'Sculpted pins in gold, onyx and pave.',
    photo: 'gold,brooch,jewellery'
  },
  {
    title: 'Accessories',
    description: 'Cufflinks, tie bars, money clips and charms.',
    photo: 'gold,cufflinks,accessories'
  }
];

const YG = '18K yellow gold';
const RG = '18K rose gold';
const WG = '18K white gold';
const PT = 'platinum';

const p = (sku, title, category, cost, opts) => ({ sku, title, category, cost, ...opts });

// prettier-ignore
const CATALOGUE = [
  p('92309R-24GG-00', '999 Gold Ring', 'Rings', 27500, { material: '999 gold', carat: 0, gram: null, shape: 'Round', origin: 'Hong Kong', quality: 'Hallmarked 999', note: 'Simple yet sophisticated, this vintage hemp gold ring from "Fingers Play" makes various styles pop when mixed and matched with other rings.', isNew: true, images: [
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_647d441e-44cc-4c4c-9cb7-a6e979e093e5_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_74011a96-c9d2-4337-9a8f-d00777455d06_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_bef67d4e-d956-4d60-a09d-8283b8649a74_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_5e072ab8-9ade-478b-8cb4-a6ce59b30d17_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_dbd65392-74b9-4111-87b7-c9c75a48e9be_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_d4f3f787-dae7-48e0-a7a8-7b5a9d76bfc5_700.jpg'
  ] }),
  ...CHOW_SANG_SANG,

  // Invented pieces, kept after the imported ones so the imported ids stay put.
  // ------------------------------------------------------------- Pendants --
  p('ECL-PND-01', 'Éclat Pendant', 'Pendant', 195000, { material: YG, carat: 0, gram: 5.1, shape: 'Round', size: '42 cm', note: 'A miniature of the Éclat bangle worn on a fine chain.', photo: 'gold,pendant,necklace', featured: true }),
  p('ECL-PND-02', 'Éclat Pendant, Diamond', 'Pendant', 448000, { material: WG, carat: 0.42, gram: 5.4, shape: 'Round', size: '42 cm', note: 'The pendant motif set with a single brilliant-cut stone.', photo: 'diamond,pendant,necklace' }),
  p('TRL-PND-03', 'Trilogy Pendant', 'Pendant', 268000, { material: 'three-gold', carat: 0, gram: 6.3, shape: 'Round', size: '40 cm', note: 'Three interlaced rings suspended from a cable chain.', photo: 'three,gold,pendant' }),
  p('SIL-PND-04', 'Sillage Drop Pendant', 'Pendant', 612000, { material: RG, carat: 0.68, gram: 4.8, shape: 'Pear', size: '45 cm', note: 'A pear-cut stone that moves freely on its bail.', photo: 'pear,diamond,pendant', isNew: true }),
  p('LYN-PND-05', 'Lynx Pendant', 'Pendant', 1150000, { material: YG, carat: 0.9, gram: 11.2, shape: 'Marquise', size: '44 cm', note: 'The feline head in miniature, spotted with onyx.', photo: 'panther,gold,pendant' }),

  // --------------------------------------------------------------- Chains --
  p('AUR-CHN-01', 'Aurelia Chain, 45 cm', 'Chain', 148000, { material: YG, carat: 0, gram: 9.8, shape: 'Cable', size: '45 cm', note: 'A classic cable chain, hallmarked and hand-finished.', photo: 'gold,chain,necklace' }),
  p('AUR-CHN-02', 'Aurelia Chain, 60 cm', 'Chain', 192000, { material: YG, carat: 0, gram: 13.2, shape: 'Cable', size: '60 cm', note: 'The cable chain in a longer, sautoir length.', photo: 'gold,long,chain' }),
  p('RIV-CHN-03', 'Riveted Chain', 'Chain', 385000, { material: RG, carat: 0, gram: 21.6, shape: 'Curb', size: '50 cm', note: 'A flat curb chain punctuated by the rivet motif.', photo: 'curb,chain,rose,gold', isNew: true }),
  p('NOC-CHN-04', 'Nocturne Chain', 'Chain', 268000, { material: WG, carat: 0.22, gram: 18.4, shape: 'Box', size: '50 cm', note: 'A box chain in white gold with a pavé-set clasp.', photo: 'white,gold,chain' }),
  // ------------------------------------------------------------- Brooches --
  p('LYN-BRO-01', 'Lynx Brooch', 'Brooches', 2840000, { material: YG, carat: 3.6, gram: 24.6, shape: 'Mixed', note: 'A crouching feline in gold, onyx and pavé.', photo: 'panther,brooch,gold', featured: true, inventory: 2 }),
  p('CAS-BRO-02', 'Cascade Brooch', 'Brooches', 1240000, { material: PT, carat: 2.8, gram: 18.2, shape: 'Baguette', note: 'A spray of baguette stones fixed as a plume.', photo: 'diamond,brooch,platinum' }),
  p('AUR-BRO-03', 'Aurelia Brooch', 'Brooches', 386000, { material: YG, carat: 0.24, gram: 16.4, shape: 'Round', note: 'A hammered gold disc with an off-centre stone.', photo: 'gold,brooch' }),
  // ---------------------------------------------------------- Accessories --
  p('AUR-CFL-01', 'Aurelia Cufflinks', 'Accessories', 168000, { material: YG, carat: 0, gram: 14.2, shape: 'Round', note: 'Hammered gold discs on a swivel bar.', photo: 'gold,cufflinks', isNew: true }),
  p('NOC-CFL-02', 'Nocturne Cufflinks', 'Accessories', 214000, { material: WG, carat: 0.18, gram: 15.6, shape: 'Cushion', note: 'Onyx faces framed in white gold with a pave edge.', photo: 'onyx,cufflinks', featured: true }),
  p('RIV-TIE-01', 'Riveted Tie Bar', 'Accessories', 96000, { material: RG, carat: 0, gram: 8.4, shape: 'Bar', size: '55 mm', note: 'A slim bar closed on the collection rivet head.', photo: 'tie,bar,gold' }),
  p('AUR-MCL-01', 'Aurelia Money Clip', 'Accessories', 124000, { material: YG, carat: 0, gram: 18.9, shape: 'Bar', note: 'A hammered gold clip, sprung by hand.', photo: 'money,clip,gold', dealDiscount: 10 }),
  p('TRL-KEY-01', 'Trilogy Key Ring', 'Accessories', 88000, { material: 'three-gold', carat: 0, gram: 22.4, shape: 'Round', note: 'Three interlaced rings holding a polished fob.', photo: 'keyring,gold' }),
  p('LYN-BCH-01', 'Lynx Bag Charm', 'Accessories', 246000, { material: YG, carat: 0.32, gram: 26.1, shape: 'Mixed', note: 'The feline head cast as a charm for a bag or a chain.', photo: 'gold,charm,bag', isNew: true }),
];

const describe = item => {
  // Imported pieces name their stones directly, e.g. "diamonds and topaz".
  const stone = item.stone || 'brilliant-cut diamonds';
  const carats = item.carat
    ? ` Crafted in ${item.material} and set with ${item.carat.toFixed(2)} ct of ${stone}.`
    : ` Crafted in ${item.material}.`;
  return (item.note + carats).slice(0, 250);
};

/**
 * The catalogue with every derived field resolved: descriptions composed from
 * the material and stone weight, placeholder images pinned per product so a
 * reseed does not shuffle them, and the boolean flags implied by the category.
 */
export const PRODUCTS = CATALOGUE.map((item, index) => {
  // The category, not the title, is the reliable signal for which pieces need a
  // ring size.
  const isRing = item.category === 'Rings';
  const images =
    item.images || [0, 1, 2].map(n => `https://loremflickr.com/800/800/${item.photo}?lock=${index * 3 + n + 1}`);

  return {
    sku: item.sku,
    title: item.title,
    category: item.category,
    description: describe(item),
    cost: item.cost,
    dailyDiscount: item.dealDiscount || null,
    images,
    info: {
      origin: item.origin || 'France',
      weight_in_caret: item.carat || null,
      weight_in_ratti: null,
      weight_in_gram: item.gram,
      color: item.material,
      benefits: null,
      quality: item.quality || (item.carat ? 'Certified, colour F-G / clarity VS' : 'Hallmarked 750'),
      shape: item.shape,
      mantra: null,
      size: item.size || (isRing ? 'Ring size 52' : null)
    },
    flags: {
      is_ring: isRing,
      is_ring_size: isRing,
      is_lab_certificate: Boolean(item.carat),
      is_pooja: false,
      is_featured: Boolean(item.featured),
      is_new: Boolean(item.isNew),
      is_discount: Boolean(item.dealDiscount),
      is_daily_deal: Boolean(item.dealDiscount),
      is_quantity_fixed: Boolean(item.fixedQuantity),
      is_order_options: isRing,
      is_active: true
    },
    inventoryCount: item.inventory || 12
  };
});
