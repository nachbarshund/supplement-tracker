'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { LAST_ORDER, fmtOrder } from './last-orders'

// flavour-heaven.de CDN - all MORE Nutrition product images
// Served via /api/img proxy to avoid CORS/hotlink issues
const FH = 'https://flavour-heaven.de/cdn/shop/files/'
function img(file: string, w = 400) {
  return `/api/img?url=${encodeURIComponent(`${FH}${file}?width=${w}`)}`
}

const CATS = [
  { id: 'zerup', label: 'Zerup', sub: 'Zero Sirup · 65ml', brand: 'more', e: '🧃',
    hero: img('zerup-mango-lime-ai-product.jpg', 800),
    thumb: img('zerup-mango-lime-ai-product.jpg', 100),
    tu: 66, v: [
      { n: 'Mango Lime', c: 5, img: img('zerup-mango-lime-ai-product.jpg', 120) },
      { n: 'Peach Iced Tea', c: 4, img: img('zerup-zero-sirup-aiimg122.jpg', 120) },
      { n: 'Honey Melon', c: 4, img: img('zerup-honey-melon-ai-product.jpg', 120) },
      { n: 'Cola Orange', c: 4, img: img('zerup-cola-orange-ai-product.jpg', 120) },
      { n: 'Mojito', c: 2, img: '' },
      { n: 'Strawberry Daiquiri', c: 3, img: img('zerup-strawberry-daiquiri-ai-product.jpg', 120) },
      { n: 'Hugo', c: 2, img: img('zerup-hugo-ai-product.jpg', 120) },
      { n: 'Pina Colada', c: 2, img: img('zerup-pina-colada-ai-product.jpg', 120) },
      { n: 'Lemon Iced Tea', c: 2, img: img('zerup-zero-sirup-aiimg123.jpg', 120) },
      { n: 'Pink Boost', c: 2, img: img('zerup-pink-boost-ai-product.jpg', 120) },
      { n: 'White Boost', c: 2, img: img('zerup-white-boost-ai-product.jpg', 120) },
      { n: 'Birne', c: 2, img: img('zerup-zero-sirup-aiimg119.jpg', 120) },
      { n: 'Apple Cranberry', c: 2, img: '' },
      { n: 'Peach Hibiscus', c: 2, img: img('zerup-peach-holunder-iced-tea-ai-product.jpg', 120) },
      { n: 'Caipirinha', c: 2, img: img('zerup-caipirinha-ai-product.jpg', 120) },
      { n: 'Krauter-Limonade', c: 4, img: img('zerup-kraeuter-limonade-ai-product.jpg', 120) },
      { n: 'Birne Melisse', c: 2, img: img('zerup-birne-melisse-ai-product.jpg', 120) },
      { n: 'Blackcurrant Kiwi', c: 2, img: img('zerup-blackcurrant-kiwiberries-ai-product.jpg', 120) },
      { n: 'Pineapple', c: 4, img: img('zerup-pineapple-ai-product.jpg', 120) },
      { n: 'Cherry Cola', c: 1, img: img('zerup-cherry-cola-ai-product.jpg', 120) },
      { n: 'Cherry Pomegranate', c: 1, img: img('zerup-cherry-kissed-pomegranate-ai-product.jpg', 120) },
      { n: 'White Peach Sour', c: 1, img: img('zerup-white-peach-sour-ai-product.jpg', 120) },
      { n: 'Mandarin', c: 1, img: img('zerup-mandarin-ai-product.jpg', 120) },
      { n: 'Hitschies Pfirsich', c: 1, img: '' },
      { n: 'Infused Strawberry Mint', c: 2, img: img('zerup-zero-sirup-aiimg229.jpg', 120) },
      { n: 'Cactus Fruit', c: 2, img: img('zerup-zero-sirup-aiimg313.jpg', 120) },
      { n: 'Wild Berry', c: 3, img: '' },
      { n: 'Sex on the Beach', c: 2, img: '' },
      { n: 'Tropical Fruit Mix', c: 2, img: img('zerup-tropical-fruit-mix-ai-product.jpg', 120) },
      { n: 'Lemon Lime Soda', c: 1, img: '' },
      { n: 'Yuzu', c: 1, img: '' },
      { n: 'Capri Orange', c: 1, img: '' },
      { n: 'Multifruit', c: 1, img: '' },
      { n: 'Amaretto', c: 1, img: '' },
      { n: 'Pink Grapefruit', c: 1, img: '' },
      { n: 'Fruity Christmas Punch', c: 1, img: '' },
      { n: 'Plum Cinnamon', c: 1, img: '' },
    ]},
  { id: 'sauce', label: 'Light Gourmet Sauce', sub: 'Kalorienarm · 285ml', brand: 'more', e: '🫙',
    hero: img('light-gourmet-sauce-trueffel-mayo-ai-product.jpg', 800),
    thumb: img('light-gourmet-sauce-trueffel-mayo-ai-product.jpg', 100),
    tu: 19, v: [
      { n: 'Trüffel Mayo', c: 6, img: img('light-gourmet-sauce-trueffel-mayo-ai-product.jpg', 120) },
      { n: 'Teriyaki', c: 3, img: img('light-sauce-teriyaki-ai-product.jpg', 120) },
      { n: 'Balsamico Garlic', c: 3, img: img('light-sauce-balsamico-garlic-ai-product.jpg', 120) },
      { n: 'BBQ Teriyaki', c: 3, img: img('light-gourmet-sauce-aiimg194.jpg', 120) },
      { n: 'Light Mayo', c: 1, img: img('light-gourmet-sauce-aiimg193.jpg', 120) },
      { n: 'Creamy Honey Mustard', c: 1, img: img('light-sauce-creamy-honey-mustard-ai-product.jpg', 120) },
      { n: 'Creamy Mushroom', c: 1, img: img('light-sauce-creamy-mushroom-style-ai-product.jpg', 120) },
      { n: 'True Curry Ketchup', c: 3, img: '' },
      { n: 'Sweet & Sour', c: 1, img: '' },
      { n: 'BBQ', c: 1, img: '' },
    ]},
  { id: 'pic', label: 'Protein Iced Coffee', sub: 'High Protein · 500g', brand: 'more', e: '☕',
    hero: img('protein-iced-coffee-dark-chocolate-lover-ai-product.jpg', 800),
    thumb: img('protein-iced-coffee-dark-chocolate-lover-ai-product.jpg', 100),
    tu: 16, v: [
      { n: 'Dark Chocolate Lover', c: 4, img: img('protein-iced-coffee-dark-chocolate-lover-ai-product.jpg', 120) },
      { n: 'Brownie Marshmallow', c: 2, img: img('protein-iced-coffee-brownie-marshmallow-ai-product.jpg', 120) },
      { n: 'Cafe Frappe Style', c: 1, img: img('protein-iced-coffee-cafe-frappe-style-ai-product.jpg', 120) },
      { n: 'Dark Choco Cookie', c: 2, img: img('protein-iced-coffee-dark-cookie-crumble-ai-product.jpg', 120) },
      { n: 'Creme Brulee', c: 1, img: img('protein-iced-coffee-aiimg116.jpg', 120) },
      { n: 'Chocolate Amaretto', c: 2, img: '' },
      { n: 'Salted Caramel Brownie', c: 1, img: img('protein-iced-coffee-aiimg138.jpg', 120) },
      { n: 'Latte Macchiato', c: 1, img: img('protein-iced-coffee-latte-macchiato-ai-product.jpg', 120) },
      { n: 'Toffee Nut Crunch Latte', c: 1, img: '' },
      { n: 'Dark Chocolate Raspberry', c: 1, img: '' },
    ]},
  { id: 'protein', label: 'More Protein', sub: 'Milkshake Style · 600g', brand: 'more', e: '🥛',
    hero: img('more-protein-milkshake-aiimg159.jpg', 800),
    thumb: img('more-protein-milkshake-aiimg159.jpg', 100),
    tu: 20, v: [
      { n: 'Chocolate Brownie', c: 3, img: '' },
      { n: 'Cinnalicious', c: 2, img: '' },
      { n: 'Choco Coco', c: 1, img: '' },
      { n: 'Vanilla Ice Cream', c: 1, img: img('more-protein-milkshake-aiimg159.jpg', 120) },
      { n: 'Chocolate Crispy Cream', c: 2, img: '' },
      { n: 'Strawberry', c: 2, img: img('more-protein-milkshake-aiimg149.jpg', 120) },
      { n: 'Vanilla Chocolate Chip Cookie', c: 2, img: img('more-protein-milkshake-aiimg253.jpg', 120) },
      { n: 'Chocolate Drink', c: 2, img: img('more-protein-milkshake-aiimg148.jpg', 120) },
      { n: 'Caramel Cereal Crunch', c: 1, img: '' },
      { n: 'Milchreis-Zimt', c: 1, img: '' },
      { n: 'Hazelnut Nougat Praliné', c: 1, img: '' },
      { n: 'Kokosmakrone', c: 1, img: '' },
    ]},
  { id: 'chunky', label: 'Chunky Flavour', sub: 'Dessert Drops · 150g', brand: 'more', e: '🍨',
    hero: img('Chunky_Flavour_Milky_Cream_Cake_2026-04-15_11-21-28__62.jpg', 800),
    thumb: img('Chunky_Flavour_Milky_Cream_Cake_2026-04-15_11-21-28__62.jpg', 100),
    tu: 17, v: [
      { n: 'Milky Cream Cake', c: 1, img: img('Chunky_Flavour_Milky_Cream_Cake_2026-04-15_11-21-28__62.jpg', 120) },
      { n: 'Donauwelle', c: 1, img: img('chunky-flavour-donauwelle-ai-product.jpg', 120) },
      { n: 'Spaghetti Ice Cream', c: 1, img: img('chunky-flavour-aiimg137.jpg', 120) },
      { n: 'Ultra Dark Chocolate', c: 1, img: img('ultra-dark-chocolate-ai-product.jpg', 120) },
      { n: 'Milchreis Zimt', c: 1, img: img('generated-bcf4cb89-0b1b-4b90-9a50-69e5728edfe6.jpg', 120) },
      { n: 'Waldfrucht Panna Cotta', c: 1, img: img('waldfrucht-panna-cotta-ai-product.jpg', 120) },
      { n: 'Morezipan White Choco', c: 1, img: img('chunky-flavour-morezipan-white-chocolate-ai-product.jpg', 120) },
      { n: 'Dragonfruit Coconut', c: 1, img: img('chunky-flavour-aiimg117.jpg', 120) },
      { n: 'Stracciatella', c: 1, img: img('generated-584941f3-6b28-4d52-9b43-2ad30a9c4096.jpg', 120) },
      { n: 'Vanilla Chocolate Balls', c: 1, img: img('ai-product-image-4_14f42ed0-5f22-4688-b6eb-551bf4f28451.jpg', 120) },
      { n: 'Banana Perfection', c: 1, img: img('chunky-flavour-aiimg288.jpg', 120) },
      { n: 'Vanilla Chocolate Chip Cookie', c: 1, img: img('chunky-flavour-vanilla-chocolate-chip-cookie-ai-product.jpg', 120) },
      { n: 'Fudge Brownie', c: 2, img: '' },
      { n: 'Hazelnut Nougat Praliné', c: 1, img: '' },
      { n: 'Gebrannte Mandeln', c: 1, img: '' },
      { n: 'Vanillekipferl', c: 1, img: '' },
    ]},
  { id: 'satisbites', label: 'Protein Satisbites', sub: 'Protein Snack · 2×25g', brand: 'more', e: '🍫',
    hero: img('More_Protein_Satisbites_White_Chocolate_Strawberry_Cream_2026-06-04_21-41-46__12.jpg', 800),
    thumb: img('More_Protein_Satisbites_White_Chocolate_Strawberry_Cream_2026-06-04_21-41-46__12.jpg', 100),
    tu: 8, v: [
      { n: 'White Choco Strawberry', c: 1, img: img('More_Protein_Satisbites_White_Chocolate_Strawberry_Cream_2026-06-04_21-41-46__12.jpg', 120) },
      { n: 'White Choco Coffee', c: 2, img: img('More_Protein_Satisbites_White_Chocolate_Coffee_Lover_2026-04-14_08-42-38__58.jpg', 120) },
      { n: 'Dark Choco Hazelnut', c: 1, img: img('satisbites-dark-chocolate-hazelnut-pralin-ai-product.jpg', 120) },
      { n: 'Milk Choco Coconut', c: 1, img: img('satisbites-milk-chocolate-coconut-ai-product.jpg', 120) },
      { n: 'White Choco Blueberry', c: 1, img: img('satisbites-white-chocolate-blueberry-cheesecake-ai-product.jpg', 120) },
      { n: 'Pink Raspberry Cheesecake', c: 1, img: img('more-protein-satisbite-aiimg144.jpg', 120) },
      { n: 'Milk Choco Banana Walnut', c: 1, img: img('more-protein-satisbites-aiimg324.jpg', 120) },
    ]},
  { id: 'chips', label: 'Protein Tortilla Chips', sub: 'High Protein Snack', brand: 'more', e: '🌮',
    hero: img('Protein_Tortilla_Chips_Western_Style_2026-04-21_14-45-03__8.jpg', 800),
    thumb: img('Protein_Tortilla_Chips_Western_Style_2026-04-21_14-45-03__8.jpg', 100),
    tu: 3, v: [
      { n: 'Western Style', c: 1, img: img('Protein_Tortilla_Chips_Western_Style_2026-04-21_14-45-03__8.jpg', 120) },
      { n: 'Ketchup', c: 1, img: img('protein-tortilla-chips-aiimg199.jpg', 120) },
      { n: 'Bruschetta Rosemary', c: 1, img: img('Protein_Tortilla_Chips_Bruschetta_Rosemary_2026-07-01_22-10-52__201.jpg', 120) },
    ]},
  { id: 'clearprotein', label: 'More Clear Protein', sub: 'Juice Style · 600g', brand: 'more', e: '🫗',
    hero: img('clear-protein-iced-tea-style-peach-passionfruit-ai-product.jpg', 800),
    thumb: img('clear-protein-iced-tea-style-peach-passionfruit-ai-product.jpg', 100),
    tu: 6, v: [
      { n: 'Peach Passionfruit', c: 2, img: img('clear-protein-iced-tea-style-peach-passionfruit-ai-product.jpg', 120) },
      { n: 'Juice Mango', c: 1, img: img('generated-d588a9c7-033c-45f8-833b-31f74a1c08ff.jpg', 120) },
      { n: 'Pink Peach Lemonade', c: 1, img: img('clear-protein-lemonade-style-pink-peach-rings-ai-product.jpg', 120) },
      { n: 'Lemon Iced Tea', c: 1, img: '' },
      { n: 'Cherry Punch', c: 1, img: '' },
    ]},
  { id: 'fizi', label: 'More FIZI', sub: 'Sparkling · 330ml', brand: 'more', e: '🫧',
    hero: '',
    thumb: '',
    tu: 8, v: [
      { n: 'Mojito', c: 1, img: '' },
      { n: 'Orange', c: 2, img: '' },
      { n: 'White Peach', c: 1, img: '' },
      { n: 'Lemon Lime', c: 1, img: '' },
      { n: 'Mango', c: 1, img: '' },
      { n: 'Strawberry Vanilla', c: 1, img: '' },
      { n: 'Apfelstrudel', c: 1, img: '' },
    ]},
  { id: 'esn-stack', label: 'ESN Athlete Stack', sub: 'Men · 210 Kapseln', brand: 'esn', e: '💊',
    hero: '',
    thumb: '',
    tu: 6, v: [
      { n: '210 Kapseln', c: 6, img: '' },
    ]},
  { id: 'esn-ess', label: 'ESN Essentials', sub: 'Multivitamin · 180 Kapseln', brand: 'esn', e: '💊',
    hero: '',
    thumb: '',
    tu: 5, v: [
      { n: '180 Kapseln', c: 5, img: '' },
    ]},
  { id: 'esn-whey', label: 'ESN Designer Whey', sub: 'Protein Powder · 908g', brand: 'esn', e: '🥛',
    hero: '',
    thumb: '',
    tu: 4, v: [
      { n: 'Strawberry Cream 908g', c: 1, img: '' },
      { n: 'Peanutbutter Cup 908g', c: 1, img: '' },
      { n: 'Banana Milk 1000g', c: 2, img: '' },
    ]},
  { id: 'esn-sauce', label: 'ESN Fitness Sauce', sub: 'Premium Ultra · 285ml', brand: 'esn', e: '🫙',
    hero: '',
    thumb: '',
    tu: 3, v: [
      { n: 'BBQ', c: 1, img: '' },
      { n: 'Chipotle', c: 1, img: '' },
      { n: 'Grill Allrounder', c: 1, img: '' },
    ]},
  { id: 'esn-bar', label: 'ESN Designer Bar', sub: 'Protein Riegel · 45g', brand: 'esn', e: '🍫',
    hero: '',
    thumb: '',
    tu: 2, v: [
      { n: 'Tropical Vanilla', c: 1, img: '' },
      { n: 'Dark Choco Raspberry', c: 1, img: '' },
    ]},
  { id: 'milkyccino', label: 'More Protein Milkyccino', sub: 'Kaffee Style · 500g', brand: 'more', e: '☕',
    hero: img('more-protein-milkyccino-chocolate-crispy-cream-ai-product.jpg', 800),
    thumb: img('more-protein-milkyccino-chocolate-crispy-cream-ai-product.jpg', 100),
    tu: 2, v: [
      { n: 'Chocolate Crispy Cream', c: 1, img: img('more-protein-milkyccino-chocolate-crispy-cream-ai-product.jpg', 120) },
      { n: 'Apple Pie with Vanilla', c: 1, img: '' },
    ]},
  { id: 'backprotein', label: 'More Back Protein', sub: 'Backmischung · 600g', brand: 'more', e: '🧁',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: 'Sahne', c: 1, img: '' },
    ]},
  { id: 'peanutflips', label: 'More Protein Peanut Flips', sub: 'Protein Snack · 6×50g', brand: 'more', e: '🥜',
    hero: img('More_Protein_Peanut_Flips_Erdnuss_2026-06-07_22-08-39__135.jpg', 800),
    thumb: img('More_Protein_Peanut_Flips_Erdnuss_2026-06-07_22-08-39__135.jpg', 100),
    tu: 1, v: [
      { n: 'Erdnuss', c: 1, img: img('More_Protein_Peanut_Flips_Erdnuss_2026-06-07_22-08-39__135.jpg', 120) },
    ]},
  { id: 'collagen', label: 'MORE Collagen+', sub: 'Collagen · 300g', brand: 'more', e: '✨',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: 'Neutral', c: 1, img: '' },
    ]},
  { id: 'griess', label: 'More Protein Grießpudding', sub: 'Protein Dessert · 60g', brand: 'more', e: '🍮',
    hero: img('more-protein-griesspudding-aiimg263.jpg', 800),
    thumb: img('more-protein-griesspudding-aiimg263.jpg', 100),
    tu: 11, v: [
      { n: 'Original Taste', c: 11, img: img('more-protein-griesspudding-aiimg263.jpg', 120) },
    ]},
  { id: 'porridge', label: 'More Protein Porridge', sub: 'Frühstück · 62g', brand: 'more', e: '🥣',
    hero: img('more-protein-porridge-aiimg262.jpg', 800),
    thumb: img('more-protein-porridge-aiimg262.jpg', 100),
    tu: 5, v: [
      { n: 'Original Taste', c: 5, img: img('more-protein-porridge-aiimg262.jpg', 120) },
    ]},
  { id: 'creamy', label: 'More Rich & Creamy Protein', sub: 'Protein Powder · 500g', brand: 'more', e: '🥛',
    hero: '',
    thumb: '',
    tu: 2, v: [
      { n: 'Dark Chocolate', c: 1, img: '' },
      { n: 'Dark Chocolate Crisp', c: 1, img: '' },
    ]},
  { id: 'esn-ashwa', label: 'ESN Ashwa+', sub: 'Ashwagandha KSM-66 · 120 Kapseln', brand: 'esn', e: '💊',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: '120 Kapseln', c: 1, img: '' },
    ]},
  { id: 'esn-basic', label: 'ESN Basic Whey', sub: 'Protein Powder · 1000g', brand: 'esn', e: '🥛',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: 'Neutral 1000g', c: 1, img: '' },
    ]},
  { id: 'esn-flex', label: 'ESN Flexpresso', sub: 'Protein Kaffee · 908g', brand: 'esn', e: '☕',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: 'Dark Chocolate Mocha', c: 1, img: '' },
    ]},
  { id: 'esn-creamy', label: 'ESN Designer Protein Extra Creamy', sub: 'Protein Powder · 480g', brand: 'esn', e: '🥛',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: 'Dark Cookies & Cream', c: 1, img: '' },
    ]},
  { id: 'esn-drip', label: 'ESN Daily Drip Electrolyte Boost', sub: 'Elektrolyte · 14×13g', brand: 'esn', e: '💧',
    hero: '',
    thumb: '',
    tu: 1, v: [
      { n: 'Pink Grapefruit', c: 1, img: '' },
    ]},
]

import Logo from './logo'

type Cat = typeof CATS[0]
type Item = { cat: Cat; v: Cat['v'][0]; stars: number; note: string }
type Route = { v: 'home' } | { v: 'cat'; id: string } | { v: 'fav' } | { v: 'open' }

const C = {
  bg: '#e6eff1', card: '#ffffff', ink: '#10262d', mute: '#58707a', line: '#dbe6e8',
  teal: '#1f7a85', tealDark: '#0f3f48', amber: '#f0a52b', starOff: '#c3d2d6',
  esnBg: '#d6ebee', esnFg: '#155f69', moreBg: '#ece4f7', moreFg: '#5a3d91',
  openBg: '#fdeccf', openFg: '#7a4d05',
}
const BR: Record<string, { bg: string; fg: string; label: string; letter: string }> = {
  more: { bg: C.moreBg, fg: C.moreFg, label: 'MORE', letter: 'M' },
  esn:  { bg: C.esnBg,  fg: C.esnFg,  label: 'ESN',  letter: 'E' },
}
const DISPLAY = "'Bricolage Grotesque',Georgia,sans-serif"
const STAR = 'M12 3.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 17l-5.4 3 1.2-6L3.3 9.8l6.1-.7z'
const LS = 'supplement-ratings-v1'
const fmt = (n: number) => n.toFixed(1).replace('.', ',')
const TIERS = [
  { s: 5, t: 'Lieblinge' }, { s: 4, t: 'Sehr gut' }, { s: 3, t: 'Okay' }, { s: 2, t: 'Eher nicht' }, { s: 1, t: 'Nie wieder' },
]

function parseRoute(h: string): Route {
  const p = h.replace(/^#\/?/, '').split('/')
  if (p[0] === 'kategorie' && CATS.some(c => c.id === p[1])) return { v: 'cat', id: p[1] }
  if (p[0] === 'favoriten') return { v: 'fav' }
  if (p[0] === 'offen') return { v: 'open' }
  return { v: 'home' }
}

const CSS = `
*{box-sizing:border-box}
.app{display:flex;min-height:100vh;background:${C.bg};color:${C.ink};font-family:'Hanken Grotesk',system-ui,sans-serif}
.side{width:88px;flex-shrink:0;position:sticky;top:0;height:100vh;padding:28px 0;display:flex;flex-direction:column;align-items:center;gap:28px;background:#fff;border-radius:0 32px 32px 0}
.main{flex:1;min-width:0;padding:40px;display:flex;flex-direction:column;gap:20px;max-width:1400px}
.bnav{display:none}
.search{width:280px}
.h1{font-size:40px}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:16px}
.ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.prow{display:flex;align-items:center;gap:14px}
.pnote{margin-left:62px}
.catlink{transition:transform .15s ease}
.catlink:hover{transform:translateY(-2px)}
button{font-family:inherit}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid ${C.teal};outline-offset:2px}
@media (max-width:900px){
  .side{display:none}
  .main{padding:24px 16px 120px;gap:16px}
  .bnav{display:flex;position:fixed;left:16px;right:16px;bottom:16px;height:64px;border-radius:24px;background:#fff;box-shadow:0 8px 32px rgba(16,38,45,.14);justify-content:space-around;align-items:center;z-index:50}
  .search{width:100%}
  .stats{grid-template-columns:1fr 1fr}
  .stats>:first-child{grid-column:1/-1}
  .cgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .fgrid{grid-template-columns:1fr}
  .prow{flex-wrap:wrap;row-gap:10px}
  .prow-stars{flex-basis:100%;display:flex!important;justify-content:space-between}
  .prow-stars button{flex:1;justify-content:center;padding:8px 0!important;margin:0!important}
  .prow-stars svg{width:36px;height:36px}
  .pnote{margin-left:0}
  .h1{font-size:30px}
  .headrow{flex-direction:column;align-items:stretch!important;gap:16px}
}
@media (max-width:420px){.cgrid{grid-template-columns:1fr}}
`

function StarIcon({ on, s = 14 }: { on: boolean; s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={on ? C.amber : 'none'} stroke={on ? C.amber : C.starOff}
      strokeWidth={on ? 1.2 : 1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d={STAR} />
    </svg>
  )
}

function Stars({ v, s = 14, on, label, className }: { v: number; s?: number; on?: (x: number) => void; label: string; className?: string }) {
  if (!on) {
    return (
      <span style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }} aria-label={`${v} von 5 Sternen`}>
        {[1, 2, 3, 4, 5].map(x => <StarIcon key={x} on={x <= v} s={s} />)}
      </span>
    )
  }
  return (
    <span className={className} style={{ display: 'inline-flex', gap: 0, alignItems: 'center' }} role="group" aria-label={label}>
      {[1, 2, 3, 4, 5].map(x => (
        <button key={x} type="button" onClick={() => on(x === v ? 0 : x)} aria-label={`${x} von 5 Sternen`}
          style={{ border: 'none', background: 'none', padding: 4, margin: -2, cursor: 'pointer', display: 'flex' }}>
          <StarIcon on={x <= v} s={s} />
        </button>
      ))}
    </span>
  )
}

function Chip({ src, alt, brand, size = 48 }: { src?: string; alt: string; brand: string; size?: number }) {
  const [err, setErr] = useState(false)
  const b = BR[brand]
  const r = size * 0.32
  if (src && !err) {
    return (
      <div style={{ width: size, height: size, flexShrink: 0, borderRadius: r, overflow: 'hidden', background: C.bg }}>
        <img src={src} alt={alt} onError={() => setErr(true)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    )
  }
  return (
    <div aria-hidden="true" style={{ width: size, height: size, flexShrink: 0, borderRadius: r, background: b.bg, color: b.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.3, fontWeight: 700, letterSpacing: '0.04em' }}>{b.letter}</div>
  )
}

function Cover({ cat, h, radius = 0 }: { cat: Cat; h: number; radius?: number }) {
  const [err, setErr] = useState(false)
  const b = BR[cat.brand]
  if (cat.hero && !err) {
    return <img src={cat.hero} alt="" onError={() => setErr(true)} style={{ width: '100%', height: h, objectFit: 'cover', display: 'block', borderRadius: radius, background: C.bg }} />
  }
  return (
    <div aria-hidden="true" style={{ width: '100%', height: h, borderRadius: radius, background: b.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.min(56, h * 0.42) }}>{cat.e}</div>
  )
}

function Card({ children, pad = 28, style }: { children: React.ReactNode; pad?: number | string; style?: React.CSSProperties }) {
  return <section style={{ background: C.card, borderRadius: 28, padding: pad, ...style }}>{children}</section>
}

function CardHead({ title, meta }: { title: string; meta?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
      <h2 style={{ margin: 0, fontSize: 20, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em' }}>{title}</h2>
      {meta && <span style={{ fontSize: 14, color: C.mute }}>{meta}</span>}
    </div>
  )
}

const ico = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
const IcoGrid = () => <svg {...ico}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>
const IcoTrophy = () => <svg {...ico}><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4" /></svg>
const IcoOpen = () => <svg {...ico}><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 2.5" /></svg>
const IcoLock = () => <svg {...ico}><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M15 8l4 4-4 4M19 12H9" /></svg>
const IcoSearch = () => <svg {...ico} width={18} height={18}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>
const IcoBack = () => <svg {...ico} width={18} height={18}><path d="M15 6l-6 6 6 6" /></svg>

function NavBtn({ href, label, icon, active, badge }: { href: string; label: string; icon: React.ReactNode; active?: boolean; badge?: number }) {
  return (
    <a href={href} aria-label={label} aria-current={active ? 'page' : undefined} style={{ position: 'relative', width: 48, height: 48, borderRadius: 16, background: active ? C.ink : 'transparent', color: active ? '#fff' : C.mute, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
      {icon}
      {!!badge && <span style={{ position: 'absolute', top: 2, right: 0, minWidth: 18, height: 18, padding: '0 5px', borderRadius: 9, background: C.amber, color: C.ink, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{badge}</span>}
    </a>
  )
}

function Progress({ v, max, color = C.teal, h = 8 }: { v: number; max: number; color?: string; h?: number }) {
  return <div style={{ height: h, borderRadius: h / 2, background: C.bg, overflow: 'hidden' }}><div style={{ width: `${max ? (v / max) * 100 : 0}%`, height: h, borderRadius: h / 2, background: color }} /></div>
}

function RateInline({ onR, label }: { onR: (x: number) => void; label: string }) {
  const [open, setOpen] = useState(false)
  if (open) return <Stars v={0} s={20} on={x => { onR(x); setOpen(false) }} label={label} />
  return (
    <button type="button" onClick={() => setOpen(true)}
      style={{ height: 36, padding: '0 16px', border: 'none', borderRadius: 12, background: C.teal, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Bewerten</button>
  )
}

function ProdRow({ it, onR, onN, showCat, first }: { it: Item; onR: (ci: string, vn: string, x: number) => void; onN: (ci: string, vn: string, x: string) => void; showCat?: boolean; first?: boolean }) {
  const last = LAST_ORDER[it.cat.id]?.[it.v.n]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 0', borderTop: first ? 'none' : `1px solid ${C.line}` }}>
      <div className="prow">
        <Chip src={it.v.img} alt={it.v.n} brand={it.cat.brand} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flexGrow: 1, minWidth: 0 }}>
          <span style={{ fontSize: 15, fontWeight: 600 }}>{it.v.n}</span>
          <span style={{ fontSize: 13, color: C.mute }}>
            {showCat ? `${it.cat.label} · ` : ''}×{it.v.c}{last && <span style={{ fontSize: 12, opacity: 0.75 }}> · zuletzt {fmtOrder(last)}</span>}
          </span>
        </div>
        <Stars className="prow-stars" v={it.stars} s={18} on={x => onR(it.cat.id, it.v.n, x)} label={`${it.v.n} bewerten`} />
      </div>
      {it.stars > 0 && (
        <input className="pnote" aria-label={`Notiz zu ${it.v.n}`} placeholder="Notiz…" value={it.note} onChange={e => onN(it.cat.id, it.v.n, e.target.value)}
          style={{ background: C.bg, border: 'none', borderRadius: 10, color: C.ink, fontSize: 14, padding: '9px 12px' }} />
      )}
    </div>
  )
}

type Stat = { cat: Cat; items: Item[]; rated: Item[]; open: Item[]; avg: number; best?: Item }

function CatCard({ s }: { s: Stat }) {
  const { cat, items, rated, open, avg, best } = s
  const done = open.length === 0
  return (
    <a href={`#/kategorie/${cat.id}`} className="catlink" style={{ display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: 24, overflow: 'hidden', textDecoration: 'none', color: C.ink }}>
      <div style={{ position: 'relative' }}>
        <Cover cat={cat} h={120} />
        <span style={{ position: 'absolute', left: 12, top: 12, fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', padding: '4px 10px', borderRadius: 999, background: 'rgba(255,255,255,.92)', color: BR[cat.brand].fg }}>{BR[cat.brand].label}</span>
        <span style={{ position: 'absolute', right: 12, top: 12, fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: done ? '#d9f0e0' : C.openBg, color: done ? '#1c6b34' : C.openFg }}>
          {done ? '✓ fertig' : `${open.length} offen`}
        </span>
      </div>
      <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: 17, fontWeight: 600, fontFamily: DISPLAY, letterSpacing: '-0.01em', lineHeight: 1.2 }}>{cat.label}</span>
          <span style={{ fontSize: 13, color: C.mute }}>{cat.sub}</span>
        </div>
        <Progress v={rated.length} max={items.length} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: C.mute }}>
          <span>{rated.length} von {items.length} bewertet</span>
          {rated.length > 0 && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: C.ink, fontWeight: 700 }}><StarIcon on s={14} />{fmt(avg)}</span>}
        </div>
        {best && <div style={{ fontSize: 13, color: C.mute, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>🏆 <span style={{ color: C.ink, fontWeight: 600 }}>{best.v.n}</span></div>}
      </div>
    </a>
  )
}

function BackLink({ href, label }: { href: string; label: string }) {
  return <a href={href} style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: C.teal, textDecoration: 'none' }}><IcoBack />{label}</a>
}

export default function TrackerApp() {
  const [rats, sR] = useState<Record<string, Record<string, number>>>({})
  const [notes, sN] = useState<Record<string, Record<string, string>>>({})
  const [route, sRoute] = useState<Route>({ v: 'home' })
  const [cf, sCf] = useState<'all' | 'open' | 'done'>('all')
  const [sort, sSort] = useState<'orders' | 'avg' | 'open'>('orders')
  const [q, sQ] = useState('')
  const [sv, sSv] = useState('idle')
  const [fresh, sFresh] = useState<Record<string, boolean>>({})
  const freshT = useRef<Record<string, ReturnType<typeof setTimeout>>>({})
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const on = () => { sRoute(parseRoute(location.hash)); window.scrollTo(0, 0) }
    sRoute(parseRoute(location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    let local: { ratings?: any; notes?: any } = {}
    try { local = JSON.parse(localStorage.getItem(LS) || '{}') } catch {}
    const has = (o: any) => o && Object.values(o).some((c: any) => Object.keys(c || {}).length)
    fetch('/api/ratings').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() }).then(d => {
      const useLocal = !has(d.ratings) && has(local.ratings)
      const r = useLocal ? local.ratings : d.ratings || {}
      const n = useLocal ? local.notes || {} : d.notes || {}
      sR(r); sN(n)
      if (d.persistent === false) sSv('nopersist')
      if (useLocal) save(r, n)
    }).catch(() => { sR(local.ratings || {}); sN(local.notes || {}); sSv('error') })
  }, [])

  const save = useCallback((r: typeof rats, n: typeof notes) => {
    if (timer.current) clearTimeout(timer.current); sSv('saving')
    try { localStorage.setItem(LS, JSON.stringify({ ratings: r, notes: n })) } catch {}
    timer.current = setTimeout(async () => {
      try {
        const res = await fetch('/api/ratings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ratings: r, notes: n }) })
        if (!res.ok) throw new Error(String(res.status))
        const d = await res.json()
        sSv(d.persistent === false ? 'nopersist' : 'saved'); setTimeout(() => sSv(v => v === 'saved' ? 'idle' : v), 2000)
      } catch { sSv('error') }
    }, 800)
  }, [])

  const onR = (ci: string, vn: string, x: number) => {
    const nr = { ...rats, [ci]: { ...(rats[ci] || {}), [vn]: x } }; sR(nr); save(nr, notes)
    const k = ci + '|' + vn
    if (freshT.current[k]) clearTimeout(freshT.current[k])
    if (x > 0) {
      sFresh(f => ({ ...f, [k]: true }))
      freshT.current[k] = setTimeout(() => sFresh(f => { const c = { ...f }; delete c[k]; return c }), 2500)
    } else sFresh(f => { const c = { ...f }; delete c[k]; return c })
  }
  const onN = (ci: string, vn: string, x: string) => { const nn = { ...notes, [ci]: { ...(notes[ci] || {}), [vn]: x } }; sN(nn); save(rats, nn) }

  const all: Item[] = CATS.flatMap(cat => cat.v.map(v => ({ cat, v, stars: (rats[cat.id] || {})[v.n] || 0, note: (notes[cat.id] || {})[v.n] || '' })))
  const rated = all.filter(i => i.stars > 0)
  const open = all.filter(i => i.stars === 0)
  const avg = rated.length ? rated.reduce((s, i) => s + i.stars, 0) / rated.length : 0
  const byBest = (a: Item, b: Item) => b.stars - a.stars || b.v.c - a.v.c

  const stats: Stat[] = CATS.map(cat => {
    const items = all.filter(i => i.cat.id === cat.id)
    const r = items.filter(i => i.stars > 0)
    return { cat, items, rated: r, open: items.filter(i => i.stars === 0), avg: r.length ? r.reduce((s, i) => s + i.stars, 0) / r.length : 0, best: [...r].sort(byBest)[0] }
  })

  const ql = q.trim().toLowerCase()
  const results = ql ? all.filter(i => i.v.n.toLowerCase().includes(ql) || i.cat.label.toLowerCase().includes(ql)).sort(byBest) : []

  const gridStats = stats
    .filter(s => cf === 'all' || (cf === 'open' ? s.open.length > 0 : s.rated.length > 0))
    .sort((a, b) => sort === 'avg' ? (b.avg - a.avg) || b.cat.tu - a.cat.tu : sort === 'open' ? b.open.length - a.open.length || b.cat.tu - a.cat.tu : b.cat.tu - a.cat.tu)

  const pill = (active: boolean, label: string, on: () => void) => (
    <button key={label} type="button" onClick={on} aria-pressed={active}
      style={{ height: 36, padding: '0 16px', borderRadius: 999, border: `1px solid ${active ? C.ink : C.line}`, background: active ? C.ink : '#fff', color: active ? '#fff' : C.ink, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{label}</button>
  )

  const saveState = (
    <>
      {sv === 'saving' && <span style={{ marginLeft: 10, color: C.openFg }}>Speichert…</span>}
      {sv === 'saved' && <span style={{ marginLeft: 10, color: C.teal }}>✓ Gespeichert</span>}
      {sv === 'error' && <span style={{ marginLeft: 10, color: '#b3261e' }}>Server-Speichern fehlgeschlagen (nur in diesem Browser gesichert)</span>}
      {sv === 'nopersist' && <span style={{ marginLeft: 10, color: '#b3261e' }}>Kein dauerhafter Speicher konfiguriert (nur in diesem Browser gesichert)</span>}
    </>
  )

  const head = (eyebrow: string, title: string, withSearch = false) => (
    <div className="headrow" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 15, color: C.mute }}>{eyebrow}{saveState}</span>
        <h1 className="h1" style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{title}</h1>
      </div>
      {withSearch && (
        <label className="search" style={{ display: 'flex', alignItems: 'center', gap: 10, height: 48, padding: '0 16px', borderRadius: 14, background: '#fff', color: C.mute }}>
          <IcoSearch />
          <input type="search" aria-label="Produkt suchen" placeholder="Produkt suchen" value={q} onChange={e => sQ(e.target.value)}
            style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontSize: 15, color: C.ink }} />
        </label>
      )}
    </div>
  )

  const navKey = route.v === 'cat' ? 'home' : route.v
  const navItems = (
    <>
      <NavBtn href="#/" label="Kategorien" icon={<IcoGrid />} active={navKey === 'home'} />
      <NavBtn href="#/favoriten" label="Favoriten" icon={<IcoTrophy />} active={navKey === 'fav'} />
      <NavBtn href="#/offen" label="Offen" icon={<IcoOpen />} active={navKey === 'open'} badge={open.length} />
    </>
  )

  let page: React.ReactNode = null

  if (route.v === 'home') {
    page = (
      <>
        {head('Guten Tag, Christopher', 'Deine Kategorien', true)}
        {ql ? (
          <Card pad="20px 28px">
            <CardHead title="Suchergebnisse" meta={`${results.length} Treffer`} />
            {results.length === 0 && <p style={{ color: C.mute, fontSize: 15 }}>Keine Treffer.</p>}
            {results.map((it, i) => <ProdRow key={it.cat.id + it.v.n} it={it} onR={onR} onN={onN} showCat first={i === 0} />)}
          </Card>
        ) : (
          <>
            <div className="stats">
              <Card pad="20px 24px">
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 13, color: C.mute }}>Ø Bewertung</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 40, lineHeight: 1, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em' }}>{rated.length ? fmt(avg) : '–'}</span>
                      <StarIcon on s={24} />
                    </div>
                  </div>
                </div>
              </Card>
              <Card pad="20px 24px">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{ fontSize: 13, color: C.mute }}>Bewertet</span>
                  <span style={{ fontSize: 22, fontFamily: DISPLAY, fontWeight: 600 }}>{rated.length} <span style={{ color: C.mute, fontSize: 16 }}>/ {all.length}</span></span>
                  <Progress v={rated.length} max={all.length} />
                </div>
              </Card>
              <a href="#/offen" style={{ textDecoration: 'none', color: '#fff', background: `linear-gradient(135deg,${C.tealDark},${C.teal})`, borderRadius: 28, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'center' }}>
                <span style={{ fontSize: 13, color: '#a8d8de' }}>Noch offen</span>
                <span style={{ fontSize: 22, fontFamily: DISPLAY, fontWeight: 600 }}>{open.length} Produkte →</span>
              </a>
            </div>

            <div className="ctl" style={{ justifyContent: 'space-between' }}>
              <div className="ctl">
                {pill(cf === 'all', 'Alle', () => sCf('all'))}
                {pill(cf === 'open', 'Mit offenen', () => sCf('open'))}
                {pill(cf === 'done', 'Schon bewertet', () => sCf('done'))}
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: C.mute }}>
                Sortierung
                <select value={sort} onChange={e => sSort(e.target.value as typeof sort)}
                  style={{ height: 36, borderRadius: 10, border: `1px solid ${C.line}`, background: '#fff', color: C.ink, fontSize: 14, fontWeight: 600, padding: '0 10px', fontFamily: 'inherit' }}>
                  <option value="orders">Meist bestellt</option>
                  <option value="avg">Beste Ø</option>
                  <option value="open">Meiste offen</option>
                </select>
              </label>
            </div>

            {gridStats.length === 0 && <p style={{ margin: 0, color: C.mute, fontSize: 15 }}>Keine Kategorien in diesem Filter.</p>}
            <div className="cgrid">{gridStats.map(s => <CatCard key={s.cat.id} s={s} />)}</div>
          </>
        )}
      </>
    )
  }

  if (route.v === 'cat') {
    const s = stats.find(x => x.cat.id === route.id)!
    const cat = s.cat
    const showOpen = s.items.filter(i => i.stars === 0 || fresh[cat.id + '|' + i.v.n]).sort((a, b) => b.v.c - a.v.c)
    const tiers = TIERS.map(t => ({ ...t, list: s.items.filter(i => i.stars === t.s && !fresh[cat.id + '|' + i.v.n]).sort((a, b) => b.v.c - a.v.c) })).filter(t => t.list.length)
    page = (
      <>
        <BackLink href="#/" label="Alle Kategorien" />
        <Card pad={0} style={{ overflow: 'hidden', display: 'flex', flexWrap: 'wrap' }}>
          <div style={{ flex: '0 0 240px', minWidth: 200, maxWidth: '100%' }}><Cover cat={cat} h={200} /></div>
          <div style={{ flex: 1, minWidth: 260, padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', color: BR[cat.brand].fg }}>{BR[cat.brand].label} · {cat.sub.toUpperCase()}</span>
              <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em', fontSize: 34, lineHeight: 1.1 }}>{cat.label}</h1>
              <span style={{ fontSize: 13, color: C.mute }}>{saveState}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 40, lineHeight: 1, fontFamily: DISPLAY, fontWeight: 600 }}>{s.rated.length ? fmt(s.avg) : '–'}</span><StarIcon on s={26} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexGrow: 1, minWidth: 160 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{s.rated.length} von {s.items.length} bewertet</span>
                <Progress v={s.rated.length} max={s.items.length} />
              </div>
            </div>
          </div>
        </Card>

        {showOpen.length > 0 && (
          <Card pad="24px 28px">
            <CardHead title="Noch offen" meta={`${s.open.length} Sorten`} />
            {showOpen.map((it, i) => <ProdRow key={it.v.n} it={it} onR={onR} onN={onN} first={i === 0} />)}
          </Card>
        )}
        {tiers.map(t => (
          <Card key={t.s} pad="24px 28px">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Stars v={t.s} s={16} label="" />
                <h2 style={{ margin: 0, fontSize: 18, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em' }}>{t.t}</h2>
              </div>
              <span style={{ fontSize: 14, color: C.mute }}>{t.list.length}</span>
            </div>
            {t.list.map((it, i) => <ProdRow key={it.v.n} it={it} onR={onR} onN={onN} first={i === 0} />)}
          </Card>
        ))}
      </>
    )
  }

  if (route.v === 'fav') {
    const fav = stats.filter(s => s.rated.length > 0).sort((a, b) => b.avg - a.avg || b.rated.length - a.rated.length)
    page = (
      <>
        {head('Bewertete Kategorien', 'Deine Favoriten')}
        {fav.length === 0 && <p style={{ margin: 0, color: C.mute, fontSize: 15 }}>Noch keine Bewertungen.</p>}
        <div className="fgrid">
          {fav.map(s => {
            const top = [...s.rated].sort(byBest).slice(0, 3)
            return (
              <Card key={s.cat.id} pad="22px 24px">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 12 }}>
                    <Chip src={s.cat.thumb} alt="" brand={s.cat.brand} size={44} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1, minWidth: 0 }}>
                      <span style={{ fontSize: 17, fontWeight: 600, fontFamily: DISPLAY, letterSpacing: '-0.01em' }}>{s.cat.label}</span>
                      <span style={{ fontSize: 13, color: C.mute }}>{s.rated.length} von {s.items.length} bewertet</span>
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700, fontSize: 16 }}><StarIcon on s={16} />{fmt(s.avg)}</span>
                  </div>
                  {top.map((it, i) => (
                    <div key={it.v.n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: `1px solid ${C.line}` }}>
                      <div style={{ width: 26, height: 26, flexShrink: 0, borderRadius: '50%', background: i === 0 ? C.amber : C.esnBg, color: i === 0 ? C.ink : C.esnFg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{i + 1}</div>
                      <span style={{ fontSize: 15, fontWeight: 600, flexGrow: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.v.n}</span>
                      <Stars v={it.stars} s={13} label="" />
                    </div>
                  ))}
                  <a href={`#/kategorie/${s.cat.id}`} style={{ alignSelf: 'flex-start', marginTop: 6, fontSize: 14, fontWeight: 600, color: C.teal, textDecoration: 'none' }}>Kategorie öffnen →</a>
                </div>
              </Card>
            )
          })}
        </div>
      </>
    )
  }

  if (route.v === 'open') {
    const groups = stats.map(s => ({ s, list: s.items.filter(i => i.stars === 0 || fresh[i.cat.id + '|' + i.v.n]).sort((a, b) => b.v.c - a.v.c) })).filter(g => g.list.length).sort((a, b) => b.s.open.length - a.s.open.length)
    page = (
      <>
        {head(`${open.length} Produkte warten`, 'Noch nicht bewertet')}
        {groups.length === 0 && <p style={{ margin: 0, color: C.mute, fontSize: 15 }}>Alles bewertet.</p>}
        {groups.map(g => (
          <Card key={g.s.cat.id} pad="22px 28px">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <a href={`#/kategorie/${g.s.cat.id}`} style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: C.ink }}>
                <Chip src={g.s.cat.thumb} alt="" brand={g.s.cat.brand} size={36} />
                <h2 style={{ margin: 0, fontSize: 18, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em' }}>{g.s.cat.label}</h2>
              </a>
              <span style={{ fontSize: 14, color: C.mute }}>{g.s.open.length} offen</span>
            </div>
            {g.list.map((it, i) => <ProdRow key={it.v.n} it={it} onR={onR} onN={onN} first={i === 0} />)}
          </Card>
        ))}
      </>
    )
  }

  return (
    <div className="app">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <aside className="side">
        <Logo />
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }} aria-label="Navigation">{navItems}</nav>
        <div style={{ marginTop: 'auto' }}><NavBtn href="/login" label="Sperren" icon={<IcoLock />} /></div>
      </aside>
      <main className="main">{page}</main>
      <nav className="bnav" aria-label="Navigation">
        {navItems}
        <NavBtn href="/login" label="Sperren" icon={<IcoLock />} />
      </nav>
    </div>
  )
}
