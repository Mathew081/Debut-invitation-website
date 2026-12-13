export const invitation = {
  title: 'A Once Upon a December',
  tagline: "You're cordially invited to celebrate a beautiful milestone.",
  celebrant: {
    first: 'Miel Keszaih',
    middle:' T.',
    last: ' Espiritu',
    full: 'Miel Keszaih T. Espiritu',
    initial: 'M',
  },
  date: {
    iso: '2026-12-21',
    display: 'December 21, 2026',
    weekday: 'Monday',
    day: '21',
    monthYear: 'December 2026',
    time: '4:30 PM onwards',
  },
  earlyBirdNote: 'Early birds get a surprise! Be there on time and take home a little something from me.',
  venue: {
    name: 'Rancho Mula De Victoria (Grand Villa)',
    address: 'Osmeña St, Sto. Niño, Santo Tomas, Pampanga',
    mapsUrl: 'https://share.google/C7MNYH1OobyGGdUsl',
  },
  dressCode: {
    style: 'Semi-formal',
    preferred: [
      { name: 'Pink', hex: '#F3DADD' },
      { name: 'Baby blue', hex: '#DCEAF2' },
      { name: 'Beige', hex: '#D4C6AA' },
      { name: 'Light yellow', hex: '#F7EDB8' },
      { name: 'Light green', hex: '#DDE8DC' },
      { name: 'Other soft pastel colors', hex: '#E7DFF0' },
    ],
    avoid: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Red', hex: '#C0392B' },
      { name: 'Black', hex: '#2B2B2B' },
    ],
  },
  gifts: [
    {
      id: 'clothing',
      title: 'Clothing & Bags',
      items: [
        { name: 'Hoodie / Jacket', details: ['Blue', 'White', 'Cream'] },
        {
          name: 'Handbag',
          details: [
            'Neutral colors (preferably suitable for church)',
            'Black or dark blue shoulder bag (big enough for school)',
          ],
        },
      ],
    },
    {
      id: 'accessories',
      title: 'Accessories & Jewelry',
      items: [
        { name: 'Sleek watch' },
        { name: 'Hair accessories', details: ['Headbands', 'Hair clips'] },
        { name: 'Non-tarnishing jewelry', details: ['Necklace', 'Earrings', 'Bracelet'] },
      ],
    },
    {
      id: 'plushies',
      title: 'Plushies',
      items: [{ name: 'Long-bodied plushies' }, { name: 'Shark plushies' }],
    },
    {
      id: 'perfumes',
      title: 'Perfumes & Fragrances',
      note: 'Preferred scents in general: Fresh and clean scents, Fruity-floral scents',
      groups: [
        {
          title: 'Suggested specific perfumes',
          items: [
            { name: "Avon's Eve series (any)" },
            { name: 'Avon Far Away Classic' },
            { name: 'Florence Glossy & U' },
            { name: 'Florence Bombshell' },
            { name: 'Tenderoo Creamy Bloom' },
          ],
        },
      ],
    },
    {
      id: 'beauty',
      title: 'Makeup & Beauty Products',
      groups: [
        {
          title: 'Lip Products',
          items: [
            {
              name: 'Any Issy lippies',
              details: ['Nude pink', 'Neutral shades', 'Pink-peach', 'Muted pink', 'MLBB shades'],
            },
            { name: 'Absidy Cashmere Lipsticks', details: ['Cold Brew', 'Dusk', 'Pink Skies'] },
            {
              name: 'Any lipsticks in general',
              details: ['Preferably glossy or satin finishes (not lip tints)'],
            },
            { name: 'DETAIL Cult Classic Lip Liner', details: ['Coconut', 'Apricot'] },
          ],
        },
        {
          title: 'Face Products',
          items: [
            { name: 'Bronzer / Brontour' },
            { name: 'DETAIL Melting Touch', details: ['Husk'] },
            { name: 'Colourette First Base', details: ['Oslob'] },
          ],
        },
        {
          title: 'Skincare',
          items: [
            { name: 'Isntree Sun Serum' },
            { name: 'Isntree Hyaluronic Acid Aqua Gel Cream' },
            { name: 'PURITO Oat Calming Gel Cream' },
          ],
        },
        {
          title: 'Eye Products',
          items: [
            { name: 'Canmake Eyeliner', details: ['Brown shades'] },
            { name: 'Brown eyebrow mascara / gel' },
            { name: 'DETAIL Clay Pen', details: ['Carve', 'Shimmer: Ray or Beam'] },
          ],
        },
      ],
    },
    {
      id: 'food',
      title: 'Food & Snacks',
      items: [{ name: 'Marzipan cashew balls' }, { name: 'Any food snacks (mwehehe)' }],
    },
    {
      id: 'money',
      title: 'Monetary Gifts',
      items: [{ name: 'Cash gifts are also very much appreciated!' }],
    },
  ],
  closingMessage:
    'A little later than the date itself, but better late than never! I hope to see you on the 21st of December. Your presence alone would mean so much to me.',
}