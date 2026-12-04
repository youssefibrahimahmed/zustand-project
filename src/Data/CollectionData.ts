import hody from '../assets/hero-pic.webp'
import bag from '../assets/blue-bag.webp'
import note from '../assets/notebook.webp'
import bottle from '../assets/bottle.webp'

export const CollectionData = [
  {
    collection:'apparel',
    name: 'Apparel',
    img: hody,
    path: '/apparel',
    desc:'Essential layers in heavyweight cotton and merino — designed for fit, built for the long run.'
  },
  {
    collection:'bagscarry',
    name: 'Bags & Carry',
    img: bag,
    path: '/bagscarry',
    desc:'Everyday carry built to last — backpacks, totes, and organizers in durable, considered materials.'
  },
  {
    collection:'deskhome',
    name: 'Desk & Home',
    img: note,
    path: '/deskhome',
    desc:'Notebooks, tools, and small objects that make your workspace a calmer place to be.'
  },
  {
    collection:'drinkware',
    name: 'Drinkware',
    img: bottle,
    path: '/drinkware',
    desc:'Bottles, mugs, and tumblers that keep drinks at the right temperature and look good on your desk.'
  }
]