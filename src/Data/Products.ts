import hody from '../assets/hero-pic.webp'
import bag from '../assets/blue-bag.webp'
import note from '../assets/notebook.webp'
import womanBag from '../assets/woman-bag.webp'
import pin from '../assets/ink-pen.webp'
import candle from '../assets/candle.webp'
import sneaker from '../assets/sneaker.webp'
import basic from '../assets/white-basic.webp'
import bottle from '../assets/bottle.webp'
import cup from '../assets/cup.webp'
import type { Product } from '../Types/Types'

export const products:Product[] = [
  {
    id:1,
    category: 'FULLDEV',
    collection: 'bagscarry',
    name: 'Atlas Everyday Backpack',
    price: 129.00,
    oldPrice: 159.00,
    img: bag,
    path: '/',
    desc:'Everyday carry built to last — backpacks, totes, and organizers in durable, considered materials.',
    description:'A clean, structured everyday carry pack with a padded 16" laptop sleeve, water-resistant coated canvas, and YKK hardware. Built to disappear into your routine and last for years.'  
},
  {
    id:2,
    category: 'FULLDEV',
    collection: 'bagscarry',
    name: 'Canvas Field Tote',
    price: 25.00,
    oldPrice: null,
    img: womanBag,
    path: '/',
    desc:'Everyday carry built to last — backpacks, totes, and organizers in durable, considered materials.',
    description:'A roomy 18oz waxed-canvas tote with a reinforced base, interior zip pocket, and leather-wrapped handles. Groceries, gym kit, or a laptop — it carries it all.'

  },
  {
    id:3,   
    category: 'FULLDEV',
    collection: 'deskhome',
    name: 'Mono Machined Pen',
    price: 24.00,
    oldPrice: null,
    img: pin,
    path: '/',
    desc:'Notebooks, tools, and small objects that make your workspace a calmer place to be.',
    description:'A precision-machined aluminum pen with a satisfying knurled grip and a smooth low-viscosity refill. Balanced weight, pocket clip, lifetime build.'
  },
  {
    id:4,
    category: 'FULLDEV',
    collection: 'deskhome',
    name: 'Ember Soy Candle',
    price: 28.00,
    oldPrice: null,
    img: candle,
    path: '/',
    desc:'Notebooks, tools, and small objects that make your workspace a calmer place to be.',
    description:'A hand-poured soy-coconut wax candle with notes of cedar, amber, and warm vanilla. 50-hour burn time in a reusable amber glass vessel.'
  },
  {
    id:5,
    category: 'FULLDEV',
    collection: 'deskhome',
    name: "Maker's Notebook",
    price: 18.00,
    oldPrice: null,
    img: note,
    path: '/',
    desc:'Notebooks, tools, and small objects that make your workspace a calmer place to be.',
    description:'A 192-page dot-grid notebook with 120gsm ink-proof paper, a lay-flat binding, and a soft-touch linen cover. Two ribbon markers and an elastic closure.'
  },
  {
    id:6,
    category: 'FULLDEV',
    collection: 'apparel',
    name: 'Drift Wool Runners',
    price: 98.00,
    oldPrice: null,
    img: sneaker,
    path: '/',
    desc:'Essential layers in heavyweight cotton and merino — designed for fit, built for the long run.',
    description:'Lightweight everyday sneakers in temperature-regulating merino wool, on a cushioned bio-based foam sole. Machine washable, no-socks comfortable.'

  },
  {
    id:7,   
    category: 'FULLDEV',
    collection: 'apparel',
    name: 'Lofted Fleece Hoodie',
    price: 88.00,
    oldPrice: 110.00,
    img: hody,
    path: '/',
    desc:'Essential layers in heavyweight cotton and merino — designed for fit, built for the long run.',
    description:'Brushed-back 400gsm French terry with a double-layer hood and ribbed cuffs. The kind of hoodie you reach for every day in colder months.'
  },
  {
    id:8,
    category: 'FULLDEV',
    collection: 'apparel',
    name: 'Essential Cotton Tee',
    price: 32.00,
    oldPrice: null,
    img: basic,
    path: '/',
    desc:'Essential layers in heavyweight cotton and merino — designed for fit, built for the long run.',
description:'A heavyweight 240gsm organic cotton tee with a structured collar that holds its shape wash after wash. Boxy-but-not-cropped fit.'
  },
  {
    id:9,
    category: 'FULLDEV',
    collection: 'drinkware',
    name: 'Daybreak Ceramic Mug',
    price: 22.00,
    oldPrice: null,
    img: cup,
    path: '/',
    desc:'Bottles, mugs, and tumblers that keep drinks at the right temperature and look good on your desk.',
    description:'A hefty 12oz stoneware mug with a comfortable thumb-rest handle and a reactive matte glaze. Microwave and dishwasher safe.'
  },
  {
    id:10,
    category: 'FULLDEV',
    collection: 'drinkware',
    name: 'Summit Insulated Bottle',
    price: 34.00,
    oldPrice: null,
    img: bottle,
    path: '/',
    desc:'Bottles, mugs, and tumblers that keep drinks at the right temperature and look good on your desk.',
    description:'Double-walled vacuum stainless steel that keeps drinks cold for 24 hours or hot for 12. Powder-coated, leakproof, and sized to fit a cup holder. 600ml.'
  }
]