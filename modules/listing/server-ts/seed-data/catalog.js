/**
 * Dummy development catalogue modelled on the jewellery taxonomy of a luxury
 * maison: fine jewellery, bridal and high jewellery.
 *
 * Collection and product names here are invented. They deliberately do not
 * reproduce any real brand's catalogue, so this data is safe to keep in a
 * development database and to show in demos. The one exception is listed
 * under "Imported pieces" at the end of the catalogue.
 *
 * Shared by the `listing` and `category` seeds so that both build the same
 * catalogue and every product lands in the right category.
 */

// The catalogue is a single flat tier: five categories, no sub-categories. The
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
  // ---------------------------------------------------------------- Rings --
  p('ECL-SOL-01', 'Éclat Solitaire Ring', 'Rings', 845000, { material: WG, carat: 1.02, gram: 4.1, shape: 'Brilliant', note: 'A single brilliant-cut stone raised on a four-claw setting.', photo: 'solitaire,diamond,ring', featured: true }),
  p('ECL-SOL-02', 'Éclat Solitaire Ring, Large Model', 'Rings', 1980000, { material: PT, carat: 2.05, gram: 5.3, shape: 'Brilliant', note: 'The Éclat setting scaled up for a two-carat centre stone.', photo: 'diamond,ring,platinum', featured: true }),
  p('VRT-SOL-03', 'Vertige Solitaire Ring', 'Rings', 720000, { material: RG, carat: 0.81, gram: 3.8, shape: 'Oval', note: 'An oval stone set east-west on a tapered rose gold band.', photo: 'oval,diamond,ring', isNew: true }),
  p('SIL-SOL-04', 'Sillage Solitaire Ring', 'Rings', 615000, { material: WG, carat: 0.72, gram: 3.4, shape: 'Pear', note: 'A pear-cut stone held in a six-claw basket.', photo: 'pear,diamond,ring' }),

  p('ETR-ETN-01', 'Éternelle Full Eternity Ring', 'Rings', 1240000, { material: PT, carat: 2.4, gram: 4.9, shape: 'Round', note: 'Brilliant-cut stones set edge to edge around the full circumference.', photo: 'eternity,ring,diamond', featured: true }),
  p('ETR-ETN-02', 'Éternelle Half Eternity Ring', 'Rings', 585000, { material: WG, carat: 1.1, gram: 3.6, shape: 'Round', note: 'Pavé across the top half, left plain beneath for comfort.', photo: 'eternity,ring,white,gold' }),
  p('CAS-ETN-03', 'Cascade Eternity Ring', 'Rings', 940000, { material: YG, carat: 1.75, gram: 4.4, shape: 'Baguette', note: 'Alternating baguette and brilliant stones in a channel setting.', photo: 'baguette,diamond,ring', dealDiscount: 12 }),
  p('NOC-ETN-04', 'Nocturne Eternity Ring', 'Rings', 465000, { material: WG, carat: 0.9, gram: 3.9, shape: 'Round', note: 'Black ceramic alternating with brilliant-cut stones.', photo: 'black,ceramic,ring' }),

  p('LYN-CKT-01', 'Lynx Cocktail Ring', 'Rings', 2450000, { material: YG, carat: 3.2, gram: 18.6, shape: 'Marquise', note: 'A feline head sculpted in gold with onyx spots and emerald eyes.', photo: 'panther,gold,ring', featured: true, inventory: 2 }),
  p('LYN-CKT-02', 'Lynx Cocktail Ring, Onyx', 'Rings', 1680000, { material: WG, carat: 1.9, gram: 15.2, shape: 'Cabochon', note: 'A domed onyx cabochon framed by a pavé collar.', photo: 'onyx,cocktail,ring' }),
  p('VRT-CKT-03', 'Vertige Cocktail Ring', 'Rings', 1320000, { material: RG, carat: 2.1, gram: 12.8, shape: 'Cushion', note: 'A cushion-cut morganite in a twisted rose gold mount.', photo: 'morganite,cocktail,ring', isNew: true }),
  p('AUR-CKT-04', 'Aurelia Cocktail Ring', 'Rings', 890000, { material: YG, carat: 1.4, gram: 14.1, shape: 'Oval', note: 'A hammered gold dome scattered with brilliant-cut stones.', photo: 'gold,cocktail,ring', dealDiscount: 8 }),

  p('SIG-SGN-01', 'Aurelia Signet Ring', 'Rings', 285000, { material: YG, carat: 0, gram: 12.4, shape: 'Oval', note: 'A plain oval face, ready to be engraved.', photo: 'signet,gold,ring' }),
  p('SIG-SGN-02', 'Nocturne Signet Ring', 'Rings', 340000, { material: WG, carat: 0.15, gram: 13.1, shape: 'Cushion', note: 'An onyx face inlaid flush with the white gold shoulders.', photo: 'onyx,signet,ring' }),
  p('SIG-SGN-03', 'Riveted Signet Ring', 'Rings', 395000, { material: RG, carat: 0, gram: 14.8, shape: 'Square', note: 'A square face crossed by the collection’s rivet motif.', photo: 'signet,rose,gold,ring' }),

  p('ECL-BND-01', 'Éclat Band, Small Model', 'Rings', 168000, { material: YG, carat: 0, gram: 6.4, shape: 'Round', note: 'The screw motif of the collection on a slim everyday band.', photo: 'gold,band,ring', isNew: true }),
  p('ECL-BND-02', 'Éclat Band, Diamond-Set', 'Rings', 412000, { material: RG, carat: 0.36, gram: 6.9, shape: 'Round', note: 'The screw heads replaced by four brilliant-cut stones.', photo: 'rose,gold,band,diamond' }),
  p('TRL-BND-03', 'Trilogy Band', 'Rings', 236000, { material: 'three-gold', carat: 0, gram: 8.2, shape: 'Round', note: 'Three interlaced bands in yellow, white and rose gold.', photo: 'three,gold,band,ring', featured: true }),
  p('TRL-BND-04', 'Trilogy Band, Pavé', 'Rings', 690000, { material: 'three-gold', carat: 0.94, gram: 8.7, shape: 'Round', note: 'Each of the three interlaced bands fully set with pavé.', photo: 'pave,diamond,band', dealDiscount: 10 }),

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

  // ------------------------------------------------------------ Necklaces --
  p('CAS-CHK-01', 'Cascade Choker', 'Necklaces', 2380000, { material: WG, carat: 4.6, gram: 32.4, shape: 'Round', size: '36 cm', note: 'A graduated line of brilliant-cut stones following the base of the neck.', photo: 'diamond,choker,necklace', featured: true, inventory: 3 }),
  p('AUR-CHK-02', 'Aurelia Choker', 'Necklaces', 985000, { material: YG, carat: 0, gram: 48.7, shape: 'Torque', size: '36 cm', note: 'A rigid hammered gold torque, open at the back.', photo: 'gold,choker,torque' }),
  p('NOC-CHK-03', 'Nocturne Choker', 'Necklaces', 1420000, { material: WG, carat: 2.1, gram: 29.8, shape: 'Round', size: '38 cm', note: 'Onyx links alternating with pavé-set bars.', photo: 'onyx,choker,necklace', dealDiscount: 15 }),
  p('CAS-STM-01', 'Cascade Necklace', 'Necklaces', 4850000, { material: PT, carat: 9.8, gram: 61.3, shape: 'Mixed', size: '40 cm', note: 'A bib of graduated brilliant and baguette stones.', photo: 'diamond,statement,necklace', featured: true, inventory: 1, fixedQuantity: true }),
  p('LYN-STM-02', 'Lynx Collar', 'Necklaces', 6240000, { material: YG, carat: 7.4, gram: 88.1, shape: 'Mixed', size: '38 cm', note: 'A sculpted feline collar with onyx spots and emerald eyes.', photo: 'panther,gold,collar,necklace', inventory: 1, fixedQuantity: true }),
  p('VRT-STM-03', 'Vertige Necklace', 'Necklaces', 2980000, { material: RG, carat: 5.2, gram: 54.6, shape: 'Marquise', size: '42 cm', note: 'Marquise stones fanned outward in an asymmetric spray.', photo: 'marquise,diamond,necklace' }),

  // ------------------------------------------------------------ Bracelets --
  p('ECL-BNG-01', 'Éclat Bracelet, Small Model', 'Bracelets', 615000, { material: YG, carat: 0, gram: 31.2, shape: 'Oval', size: '17 cm', note: 'The screw-motif bangle that closes with its own screwdriver.', photo: 'gold,bangle,bracelet', featured: true }),
  p('ECL-BNG-02', 'Éclat Bracelet, Rose Gold', 'Bracelets', 615000, { material: RG, carat: 0, gram: 31.2, shape: 'Oval', size: '17 cm', note: 'The screw-motif bangle in rose gold.', photo: 'rose,gold,bangle' }),
  p('ECL-BNG-03', 'Éclat Bracelet, Diamond-Set', 'Bracelets', 1840000, { material: WG, carat: 2.86, gram: 33.4, shape: 'Oval', size: '17 cm', note: 'The bangle fully paved between its screw heads.', photo: 'diamond,bangle,bracelet', featured: true }),
  p('AUR-BNG-04', 'Aurelia Bangle', 'Bracelets', 448000, { material: YG, carat: 0, gram: 28.9, shape: 'Round', size: '16 cm', note: 'A solid hammered bangle with a hidden clasp.', photo: 'gold,hammered,bangle' }),
  p('TRL-BNG-05', 'Trilogy Bangle', 'Bracelets', 720000, { material: 'three-gold', carat: 0, gram: 36.7, shape: 'Round', size: '17 cm', note: 'Three interlaced bands widened into a rigid bangle.', photo: 'three,gold,bangle', dealDiscount: 10 }),

  p('RIV-CUF-01', 'Riveted Cuff', 'Bracelets', 890000, { material: RG, carat: 0, gram: 42.3, shape: 'Open', size: '17 cm', note: 'An open cuff finished as a single oversized rivet.', photo: 'rose,gold,cuff,bracelet', featured: true }),
  p('RIV-CUF-02', 'Riveted Cuff, Diamond-Set', 'Bracelets', 2140000, { material: WG, carat: 3.1, gram: 44.8, shape: 'Open', size: '17 cm', note: 'The rivet cuff traced along its length with pavé.', photo: 'diamond,cuff,bracelet' }),
  p('LYN-CUF-03', 'Lynx Cuff', 'Bracelets', 3260000, { material: YG, carat: 4.2, gram: 68.4, shape: 'Open', size: '17 cm', note: 'A feline sculpted to wrap the wrist, onyx-spotted.', photo: 'panther,gold,cuff', inventory: 2 }),
  p('NOC-CUF-04', 'Nocturne Cuff', 'Bracelets', 685000, { material: WG, carat: 0.54, gram: 38.9, shape: 'Open', size: '16 cm', note: 'Black ceramic banded with white gold and pavé.', photo: 'black,ceramic,cuff', isNew: true }),

  p('AUR-CHB-01', 'Aurelia Chain Bracelet', 'Bracelets', 186000, { material: YG, carat: 0, gram: 11.4, shape: 'Cable', size: '18 cm', note: 'The cable chain sized for the wrist.', photo: 'gold,chain,bracelet' }),
  p('RIV-CHB-02', 'Riveted Chain Bracelet', 'Bracelets', 342000, { material: RG, carat: 0, gram: 19.8, shape: 'Curb', size: '19 cm', note: 'A flat curb bracelet punctuated by rivets.', photo: 'curb,chain,bracelet' }),
  p('CAS-CHB-03', 'Cascade Line Bracelet', 'Bracelets', 1480000, { material: WG, carat: 3.4, gram: 16.2, shape: 'Round', size: '18 cm', note: 'A continuous line of claw-set brilliant stones.', photo: 'tennis,diamond,bracelet', featured: true }),
  p('NOC-CHB-04', 'Nocturne Link Bracelet', 'Bracelets', 524000, { material: WG, carat: 0.88, gram: 24.6, shape: 'Link', size: '19 cm', note: 'Onyx links joined by pavé-set connectors.', photo: 'onyx,link,bracelet', dealDiscount: 14 }),

  p('SIL-CHM-01', 'Sillage Charm Bracelet', 'Bracelets', 268000, { material: YG, carat: 0.12, gram: 14.7, shape: 'Cable', size: '18 cm', note: 'A chain hung with three charms, ready to be added to.', photo: 'charm,gold,bracelet', isNew: true }),
  p('SIL-CHM-02', 'Sillage Charm Bracelet, Pavé', 'Bracelets', 495000, { material: RG, carat: 0.64, gram: 15.9, shape: 'Cable', size: '18 cm', note: 'The charm bracelet with each charm set in pavé.', photo: 'charm,diamond,bracelet' }),
  p('TRL-CHM-03', 'Trilogy Charm Bracelet', 'Bracelets', 386000, { material: 'three-gold', carat: 0, gram: 17.3, shape: 'Cable', size: '18 cm', note: 'Interlaced rings in three golds, hung as a charm.', photo: 'three,gold,charm,bracelet' }),

  // ------------------------------------------------------------- Earrings --
  p('CAS-STD-01', 'Cascade Studs, 0.50 ct', 'Earrings', 685000, { material: WG, carat: 0.5, gram: 2.1, shape: 'Brilliant', note: 'A matched pair of brilliant-cut stones in four-claw settings.', photo: 'diamond,stud,earrings', featured: true }),
  p('CAS-STD-02', 'Cascade Studs, 1.00 ct', 'Earrings', 1420000, { material: PT, carat: 1.0, gram: 2.4, shape: 'Brilliant', note: 'The stud setting scaled for a one-carat pair.', photo: 'diamond,stud,platinum,earrings' }),
  p('ECL-STD-03', 'Éclat Studs', 'Earrings', 178000, { material: YG, carat: 0, gram: 3.2, shape: 'Round', note: 'The screw motif reduced to a pair of gold studs.', photo: 'gold,stud,earrings' }),
  p('TRL-STD-04', 'Trilogy Studs', 'Earrings', 214000, { material: 'three-gold', carat: 0, gram: 3.8, shape: 'Round', note: 'Three interlaced rings, worn at the lobe.', photo: 'three,gold,stud,earrings', dealDiscount: 9 }),

  p('AUR-HOP-01', 'Aurelia Hoops, Small', 'Earrings', 165000, { material: YG, carat: 0, gram: 5.4, shape: 'Round', size: '15 mm', note: 'A hammered gold hoop with a concealed hinge.', photo: 'gold,hoop,earrings' }),
  p('AUR-HOP-02', 'Aurelia Hoops, Large', 'Earrings', 248000, { material: YG, carat: 0, gram: 8.9, shape: 'Round', size: '30 mm', note: 'The hammered hoop in its large model.', photo: 'large,gold,hoop,earrings', isNew: true }),
  p('CAS-HOP-03', 'Cascade Hoops', 'Earrings', 940000, { material: WG, carat: 1.86, gram: 6.7, shape: 'Round', size: '20 mm', note: 'A hoop set with brilliant stones on its outer face.', photo: 'diamond,hoop,earrings', featured: true }),
  p('RIV-HOP-04', 'Riveted Hoops', 'Earrings', 386000, { material: RG, carat: 0, gram: 7.8, shape: 'Round', size: '22 mm', note: 'A hoop that closes on the collection’s rivet head.', photo: 'rose,gold,hoop,earrings' }),

  p('SIL-DRP-01', 'Sillage Drop Earrings', 'Earrings', 1180000, { material: WG, carat: 1.42, gram: 6.2, shape: 'Pear', size: '38 mm', note: 'Pear-cut stones suspended to swing freely.', photo: 'drop,diamond,earrings', featured: true }),
  p('VRT-DRP-02', 'Vertige Drop Earrings', 'Earrings', 862000, { material: RG, carat: 0.96, gram: 7.4, shape: 'Marquise', size: '42 mm', note: 'Marquise stones fanned into an asymmetric drop.', photo: 'marquise,drop,earrings' }),
  p('LYN-DRP-03', 'Lynx Drop Earrings', 'Earrings', 1960000, { material: YG, carat: 2.1, gram: 12.8, shape: 'Mixed', size: '45 mm', note: 'Two feline heads holding a pavé-set drop.', photo: 'panther,gold,drop,earrings' }),
  p('NOC-DRP-04', 'Nocturne Drop Earrings', 'Earrings', 648000, { material: WG, carat: 0.74, gram: 9.1, shape: 'Cabochon', size: '40 mm', note: 'Onyx cabochons below a pavé-set cap.', photo: 'onyx,drop,earrings', dealDiscount: 11 }),

  p('RIV-CUF-E1', 'Riveted Ear Cuff', 'Earrings', 142000, { material: RG, carat: 0, gram: 3.1, shape: 'Open', note: 'A rivet-headed cuff worn on the upper ear, no piercing required.', photo: 'ear,cuff,gold', isNew: true }),
  p('CAS-CUF-E2', 'Cascade Ear Cuff', 'Earrings', 468000, { material: WG, carat: 0.62, gram: 3.4, shape: 'Open', note: 'A climbing line of brilliant stones tracing the ear.', photo: 'ear,cuff,diamond' }),
  p('AUR-CUF-E3', 'Aurelia Ear Cuff', 'Earrings', 118000, { material: YG, carat: 0, gram: 2.8, shape: 'Open', note: 'A plain hammered band for the upper ear.', photo: 'ear,cuff,hammered,gold' }),

  // ------------------------------------------------------------- Brooches --
  p('LYN-BRO-01', 'Lynx Brooch', 'Brooches', 2840000, { material: YG, carat: 3.6, gram: 24.6, shape: 'Mixed', note: 'A crouching feline in gold, onyx and pavé.', photo: 'panther,brooch,gold', featured: true, inventory: 2 }),
  p('CAS-BRO-02', 'Cascade Brooch', 'Brooches', 1240000, { material: PT, carat: 2.8, gram: 18.2, shape: 'Baguette', note: 'A spray of baguette stones fixed as a plume.', photo: 'diamond,brooch,platinum' }),
  p('AUR-BRO-03', 'Aurelia Brooch', 'Brooches', 386000, { material: YG, carat: 0.24, gram: 16.4, shape: 'Round', note: 'A hammered gold disc with an off-centre stone.', photo: 'gold,brooch' }),

  // ----------------------------------------- Bridal rings and bands (Rings) --
  p('BRD-ENG-01', 'Éternelle Engagement Ring, 0.70 ct', 'Rings', 685000, { material: PT, carat: 0.7, gram: 3.9, shape: 'Brilliant', note: 'A six-claw platinum setting on a knife-edge band.', photo: 'engagement,ring,solitaire', featured: true }),
  p('BRD-ENG-02', 'Éternelle Engagement Ring, 1.00 ct', 'Rings', 1180000, { material: PT, carat: 1.0, gram: 4.1, shape: 'Brilliant', note: 'The six-claw setting for a one-carat centre stone.', photo: 'engagement,ring,diamond', featured: true }),
  p('BRD-ENG-03', 'Éternelle Engagement Ring, 1.50 ct', 'Rings', 2240000, { material: PT, carat: 1.5, gram: 4.4, shape: 'Brilliant', note: 'The six-claw setting for a one-and-a-half carat stone.', photo: 'engagement,ring,large,diamond' }),
  p('BRD-ENG-04', 'Vertige Engagement Ring', 'Rings', 940000, { material: WG, carat: 0.9, gram: 3.7, shape: 'Oval', note: 'An oval stone on a tapered pavé-set band.', photo: 'oval,engagement,ring', isNew: true }),

  p('BRD-HAL-01', 'Sillage Halo Ring, 0.80 ct', 'Rings', 895000, { material: WG, carat: 1.14, gram: 4.2, shape: 'Brilliant', note: 'A brilliant centre stone circled by a pavé halo.', photo: 'halo,engagement,ring' }),
  p('BRD-HAL-02', 'Sillage Halo Ring, Cushion', 'Rings', 1340000, { material: PT, carat: 1.62, gram: 4.6, shape: 'Cushion', note: 'A cushion-cut centre stone within a double halo.', photo: 'cushion,halo,ring', featured: true }),
  p('BRD-HAL-03', 'Vertige Halo Ring', 'Rings', 760000, { material: RG, carat: 0.98, gram: 4.0, shape: 'Pear', note: 'A pear-cut stone haloed and set on a rose gold band.', photo: 'pear,halo,ring', dealDiscount: 12 }),

  p('BRD-THR-01', 'Trilogy Engagement Ring', 'Rings', 1480000, { material: PT, carat: 1.85, gram: 4.8, shape: 'Brilliant', note: 'Three brilliant stones, the centre raised above its companions.', photo: 'three,stone,engagement,ring', featured: true }),
  p('BRD-THR-02', 'Trilogy Ring, Baguette', 'Rings', 1120000, { material: WG, carat: 1.42, gram: 4.5, shape: 'Baguette', note: 'A brilliant centre stone flanked by tapered baguettes.', photo: 'baguette,three,stone,ring' }),
  p('BRD-THR-03', 'Trilogy Ring, Emerald Cut', 'Rings', 1960000, { material: PT, carat: 2.24, gram: 5.1, shape: 'Emerald', note: 'Three emerald-cut stones set in a continuous line.', photo: 'emerald,cut,ring' }),

  p('BRD-WBW-01', "Éternelle Band, 2 mm", 'Rings', 148000, { material: PT, carat: 0, gram: 3.4, shape: 'Round', note: 'A plain court-profile band, 2 mm wide.', photo: 'wedding,band,platinum' }),
  p('BRD-WBW-02', 'Éternelle Band, Pavé', 'Rings', 424000, { material: WG, carat: 0.48, gram: 3.6, shape: 'Round', note: 'A 2 mm band pavé-set across its upper half.', photo: 'pave,wedding,band', featured: true }),
  p('BRD-WBW-03', 'Éclat Wedding Band', 'Rings', 186000, { material: RG, carat: 0, gram: 4.1, shape: 'Round', note: 'The screw motif carried onto a wedding band.', photo: 'rose,gold,wedding,band' }),
  p('BRD-WBW-04', 'Trilogy Wedding Band', 'Rings', 212000, { material: 'three-gold', carat: 0, gram: 5.2, shape: 'Round', note: 'Three interlaced bands worn as one.', photo: 'three,gold,wedding,band', dealDiscount: 8 }),

  p('BRD-WBM-01', "Éternelle Band, 4 mm", 'Rings', 196000, { material: PT, carat: 0, gram: 7.8, shape: 'Round', note: 'A plain court-profile band, 4 mm wide.', photo: 'mens,wedding,band,platinum' }),
  p('BRD-WBM-02', "Éternelle Band, 6 mm", 'Rings', 264000, { material: PT, carat: 0, gram: 11.2, shape: 'Round', note: 'The court-profile band in its widest model.', photo: 'mens,wedding,ring,wide' }),
  p('BRD-WBM-03', 'Riveted Wedding Band', 'Rings', 288000, { material: YG, carat: 0, gram: 9.6, shape: 'Round', note: 'A brushed gold band crossed by the rivet motif.', photo: 'mens,gold,wedding,band', isNew: true }),
  p('BRD-WBM-04', 'Nocturne Wedding Band', 'Rings', 246000, { material: WG, carat: 0, gram: 10.4, shape: 'Round', note: 'White gold inlaid with a channel of black ceramic.', photo: 'black,mens,wedding,band' }),

  // ------------------------- High jewellery, filed under what each piece is --
  p('HJW-DIA-01', 'Cascade High Jewellery Necklace', 'Necklaces', 34800000, { stone: 'Diamond', material: PT, carat: 42.6, gram: 128.4, shape: 'Mixed', size: '42 cm', note: 'A one-of-a-kind bib of brilliant, baguette and marquise stones.', photo: 'high,jewellery,diamond,necklace', featured: true, inventory: 1, fixedQuantity: true }),
  p('HJW-DIA-02', 'Cascade High Jewellery Earrings', 'Earrings', 12400000, { stone: 'Diamond', material: PT, carat: 14.2, gram: 22.6, shape: 'Pear', size: '58 mm', note: 'Detachable pear-cut drops beneath a pavé cascade.', photo: 'high,jewellery,diamond,earrings', inventory: 1, fixedQuantity: true }),
  p('HJW-DIA-03', 'Cascade High Jewellery Ring', 'Rings', 8960000, { stone: 'Diamond', material: PT, carat: 6.8, gram: 12.1, shape: 'Emerald', note: 'A single emerald-cut stone of exceptional clarity.', photo: 'high,jewellery,diamond,ring', inventory: 1, fixedQuantity: true }),

  p('HJW-EMR-01', 'Sillage Emerald Necklace', 'Necklaces', 28600000, { stone: 'Emerald', material: PT, carat: 31.4, gram: 96.8, shape: 'Cabochon', size: '40 cm', note: 'Colombian emerald cabochons framed in diamond pavé.', photo: 'emerald,high,jewellery,necklace', featured: true, inventory: 1, fixedQuantity: true }),
  p('HJW-EMR-02', 'Sillage Emerald Ring', 'Rings', 9800000, { stone: 'Emerald', material: PT, carat: 8.4, gram: 14.2, shape: 'Emerald', note: 'An emerald-cut Colombian emerald between baguette shoulders.', photo: 'emerald,ring,high,jewellery', inventory: 1, fixedQuantity: true }),
  p('HJW-EMR-03', 'Sillage Emerald Earrings', 'Earrings', 11200000, { stone: 'Emerald', material: PT, carat: 12.6, gram: 19.8, shape: 'Pear', size: '52 mm', note: 'Pear-cut emeralds suspended from diamond scrolls.', photo: 'emerald,earrings,high,jewellery', inventory: 1, fixedQuantity: true }),

  p('HJW-RBY-01', 'Lynx Ruby Bracelet', 'Bracelets', 21400000, { stone: 'Ruby', material: PT, carat: 24.8, gram: 74.2, shape: 'Cushion', size: '17 cm', note: 'Burmese rubies set along a fully paved feline body.', photo: 'ruby,bracelet,high,jewellery', featured: true, inventory: 1, fixedQuantity: true }),
  p('HJW-RBY-02', 'Lynx Ruby Ring', 'Rings', 7640000, { stone: 'Ruby', material: PT, carat: 5.9, gram: 13.6, shape: 'Cushion', note: 'A cushion-cut Burmese ruby held by two pavé felines.', photo: 'ruby,ring,high,jewellery', inventory: 1, fixedQuantity: true }),

  p('HJW-SPH-01', 'Nocturne Sapphire Necklace', 'Necklaces', 26200000, { stone: 'Sapphire', material: WG, carat: 28.9, gram: 88.6, shape: 'Oval', size: '41 cm', note: 'Ceylon sapphires graduated along a diamond rivière.', photo: 'sapphire,necklace,high,jewellery', inventory: 1, fixedQuantity: true }),
  p('HJW-SPH-02', 'Nocturne Sapphire Ring', 'Rings', 6820000, { stone: 'Sapphire', material: WG, carat: 7.2, gram: 12.9, shape: 'Oval', note: 'An oval Ceylon sapphire within a double diamond halo.', photo: 'sapphire,ring,high,jewellery', inventory: 1, fixedQuantity: true }),

  // ---------------------------------------------------------- Accessories --
  p('AUR-CFL-01', 'Aurelia Cufflinks', 'Accessories', 168000, { material: YG, carat: 0, gram: 14.2, shape: 'Round', note: 'Hammered gold discs on a swivel bar.', photo: 'gold,cufflinks', isNew: true }),
  p('NOC-CFL-02', 'Nocturne Cufflinks', 'Accessories', 214000, { material: WG, carat: 0.18, gram: 15.6, shape: 'Cushion', note: 'Onyx faces framed in white gold with a pave edge.', photo: 'onyx,cufflinks', featured: true }),
  p('RIV-TIE-01', 'Riveted Tie Bar', 'Accessories', 96000, { material: RG, carat: 0, gram: 8.4, shape: 'Bar', size: '55 mm', note: 'A slim bar closed on the collection rivet head.', photo: 'tie,bar,gold' }),
  p('AUR-MCL-01', 'Aurelia Money Clip', 'Accessories', 124000, { material: YG, carat: 0, gram: 18.9, shape: 'Bar', note: 'A hammered gold clip, sprung by hand.', photo: 'money,clip,gold', dealDiscount: 10 }),
  p('TRL-KEY-01', 'Trilogy Key Ring', 'Accessories', 88000, { material: 'three-gold', carat: 0, gram: 22.4, shape: 'Round', note: 'Three interlaced rings holding a polished fob.', photo: 'keyring,gold' }),
  p('LYN-BCH-01', 'Lynx Bag Charm', 'Accessories', 246000, { material: YG, carat: 0.32, gram: 26.1, shape: 'Mixed', note: 'The feline head cast as a charm for a bag or a chain.', photo: 'gold,charm,bag', isNew: true }),

  // ------------------------------------------------------- Imported pieces --
  // Unlike the rest of the catalogue, this is a real product (Chow Sang Sang,
  // HKD 2,547, converted to INR at roughly 10.8). Its images are hot-linked
  // from the retailer's CDN, so keep it out of demos.
  p('92309R-24GG-00', '999 Gold Ring', 'Rings', 27500, { material: '999 gold', carat: 0, gram: null, shape: 'Round', origin: 'Hong Kong', quality: 'Hallmarked 999', note: 'Simple yet sophisticated, this vintage hemp gold ring from "Fingers Play" makes various styles pop when mixed and matched with other rings.', isNew: true, images: [
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_647d441e-44cc-4c4c-9cb7-a6e979e093e5_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_74011a96-c9d2-4337-9a8f-d00777455d06_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_bef67d4e-d956-4d60-a09d-8283b8649a74_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_5e072ab8-9ade-478b-8cb4-a6ce59b30d17_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_dbd65392-74b9-4111-87b7-c9c75a48e9be_700.jpg',
    'https://cdn.chowsangsang.com/hkeshop/images/p/r/92309r/EPCM92309GDR_d4f3f787-dae7-48e0-a7a8-7b5a9d76bfc5_700.jpg'
  ] })
];

const STONE = {
  Diamond: 'brilliant-cut diamonds',
  Emerald: 'Colombian emeralds',
  Ruby: 'Burmese rubies',
  Sapphire: 'Ceylon sapphires'
};

const describe = item => {
  const stone = STONE[item.stone] || 'brilliant-cut diamonds';
  const carats = item.carat
    ? ` Crafted in ${item.material} and set with ${item.carat.toFixed(2)} ct of ${stone}.`
    : ` Crafted in ${item.material}.`;
  return (item.note + carats).slice(0, 250);
};

/**
 * The catalogue with every derived field resolved: descriptions composed from
 * the material and stone weight, images pinned per product so a reseed does not
 * shuffle them, and the boolean flags implied by the category.
 */
export const PRODUCTS = CATALOGUE.map((item, index) => {
  // Bands are filed under Rings but are not named "Ring", and accessories like a
  // key ring are named "Ring" but are not worn on a finger. The category is the
  // reliable signal for which pieces need a ring size.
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
