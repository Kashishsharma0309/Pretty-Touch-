import { unsplash as u } from '../lib/photos.js';

/*
  PLACEHOLDER PIECES. Names, prices and codes are examples and the photos are free
  Unsplash stock. Replace them with real picks, or let Firebase supply the same fields.

  cutout: set only for photos on a plain background. With a transparent image, use
          { src, ready: true } and nothing is processed in the browser.
  storeUrl: the affiliate link. While it is null the page says the link is coming.
*/
const piece = (code, name, category, price, occasions, id, pos, note, extra = {}) => ({
  code, name, category, price, occasions, note,
  photo: { src: u(id), pos }, storeName: null, storeUrl: null, ...extra
});

export const products = [
  piece('5001', 'Pink stone halo ring', 'Jewellery', 1299, ['Date night', 'Gift'], '1603561596973-8166e9e089d1', '46% 50%',
    'One big pink stone with a halo of small ones, so it catches light from every side.',
    { cutout: { src: '/pieces/5001.webp', ready: true, w: 460, h: 488, pad: 0.125 } }),
  piece('5002', 'Pearl drop jhumkas', 'Jewellery', 449, ['Wedding', 'Festive'], '1714733831162-0a6e849141be', '50% 60%',
    'Oxidised domes with a gold band and a fringe of pearls. Light enough for a long function.'),
  piece('5003', 'Gold strappy heels', 'Heels', 1899, ['Party', 'Wedding'], '1789110519321-f598dd52c7fd', '50% 50%',
    'Three slim gold straps and a back zip, so there is no buckle to fight with.',
    { cutout: { src: '/pieces/5003.webp', ready: true, w: 900, h: 862, pad: 0.0469 } }),
  piece('5004', 'Gold claw clip', 'Hair', 199, ['Everyday', 'Office'], '1744177762258-c98418b7a4eb', '50% 92%',
    'A plain metal claw that makes a two-minute bun look planned.'),
  piece('5005', 'Blush chain bag', 'Bags', 1499, ['Date night', 'Party'], '1566150905458-1bf1fc113f0d', '52% 50%',
    'Phone, keys, lipstick, done. The chain tucks inside to make it a clutch.'),
  piece('5006', 'Pearl bracelet and studs', 'Jewellery', 599, ['Office', 'Gift'], '1704957205327-9fbd44d683b7', '50% 88%',
    'A matching pair that works with a shirt on Monday and a saree on Sunday.'),
  piece('5007', 'Tortoiseshell claw clip', 'Hair', 249, ['Everyday'], '1635423759863-4ce5e848b8b5', '50% 50%',
    'Deep curved teeth that hold thick hair without slipping.',
    { cutout: { src: '/pieces/5007.webp', ready: true, w: 753, h: 644, pad: 0.0696 } }),
  piece('5008', 'Embroidered festive juttis', 'Shoes', 999, ['Festive', 'Wedding'], '1777980653176-849502631cf6', '55% 50%',
    'Red with gold thread work. The flat pair to change into when the dancing starts.'),
  piece('5009', 'Blush ankle-strap heels', 'Heels', 1699, ['Date night', 'Wedding'], '1543693353-d019fc56cc88', '50% 30%',
    'A soft nude that goes with nearly every colour in your cupboard.'),
  piece('5010', 'Bright pink satin heels', 'Heels', 2199, ['Party'], '1734626317149-043eefacb703', '60% 72%',
    'A loud pink with a sculpted heel. Wear it with something quiet.'),
  piece('5011', 'Rose crystal drops', 'Jewellery', 799, ['Date night', 'Party'], '1629224316810-9d8805b95e76', '50% 50%',
    'Rose gold drops with smoky stones that move when you do.',
    { cutout: { src: '/pieces/5011.webp', ready: true, w: 594, h: 450, pad: 0.0916 } }),
  piece('5012', 'Round red top-handle bag', 'Bags', 1799, ['Party', 'Festive'], '1637069422643-9b6d41d51dd9', '72% 50%',
    'A perfect circle in lipstick red. Small outside, roomier than it looks.',
    { cutout: { src: '/pieces/5012.webp', ready: true, w: 462, h: 573, pad: 0.1243 } }),
  piece('5013', 'Half-rim sunglasses', 'Extras', 699, ['Everyday', 'Vacation'], '1584036553516-bf83210aa16c', '50% 52%',
    'A strong brow line and fading lenses. Flattering on most faces.',
    { cutout: { src: '/pieces/5013.webp', ready: true, w: 796, h: 546, pad: 0.0653 } }),
  piece('5014', 'Black pointed flats', 'Shoes', 1199, ['Office', 'Everyday'], '1712512343634-f64161d3daa6', '50% 62%',
    'The sharp toe of a heel with the comfort of a flat.',
    { cutout: { src: '/pieces/5014.webp', ready: true, w: 728, h: 668, pad: 0.0723 } }),
  piece('5015', 'Gold teardrop earrings', 'Jewellery', 549, ['Office', 'Gift'], '1705326453273-1c35d7dad309', '50% 38%',
    'A smooth gold drop with a sparkle inside that only shows up close.'),
  piece('5016', 'Gold bow slingbacks', 'Heels', 2499, ['Wedding', 'Festive'], '1784821926157-ba6162adcf2b', '50% 50%',
    'Mirror gold with a crystal bow, and a low heel you can last all evening in.'),
  piece('5017', 'Cross-strap evening heels', 'Heels', 1999, ['Party', 'Date night'], '1789110519528-7b20c28b64d4', '50% 50%',
    'Black straps over blush, which makes the ankle look longer.'),
  piece('5018', 'Pearl hair slides', 'Hair', 299, ['Wedding', 'Everyday'], '1578220154766-1c39bcecc1dc', '50% 12%',
    'Slide in two on one side and stop there. That is the whole hairstyle.'),
  piece('5019', 'Crystal butterfly brooch', 'Jewellery', 649, ['Gift', 'Festive'], '1693212793367-60001caf3b5e', '58% 50%',
    'Pin it on a saree pleat, a blazer or the strap of a plain bag.'),
  piece('5020', 'Stacked gold bangles', 'Jewellery', 899, ['Wedding', 'Festive'], '1758995116383-f51775896add', '50% 50%',
    'Wear the full stack for a wedding, or two of them with jeans.'),
  piece('5021', 'Peacock temple jhumkas', 'Jewellery', 749, ['Wedding', 'Festive'], '1651160670627-2896ddf7822f', '50% 52%',
    'Tall peacock studs with a small bell below. No necklace needed.'),
  piece('5022', 'Blush turn-lock bag', 'Bags', 1899, ['Office', 'Date night'], '1683921590274-a83862cb11c3', '52% 45%',
    'Neat enough for work, pretty enough for after.'),
  piece('5023', 'Scrunchie and comb set', 'Hair', 349, ['Everyday', 'Gift'], '1774301844178-c9ce96b76d92', '48% 50%',
    'Soft scrunchies, a shell clip and a carved wooden comb.'),
  piece('5024', 'Silver pointed flats', 'Shoes', 1299, ['Party', 'Office'], '1604136172384-b2e9c43271ec', '46% 42%',
    'Small enough to carry in your bag for the walk home.'),
  piece('5025', 'Blue heart drops', 'Jewellery', 399, ['Everyday', 'Gift'], '1630019925419-5fc53b4a52cf', '50% 68%',
    'Little blue hearts on gold hooks. An easy present.'),
  piece('5026', 'Round tortoiseshell sunglasses', 'Extras', 799, ['Vacation', 'Everyday'], '1587310311582-aa7610e90826', '50% 50%',
    'A soft round shape with a warm brown frame.')
];
