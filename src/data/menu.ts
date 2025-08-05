import { MenuItem, WineItem } from '@/types'

export const foodMenu: MenuItem[] = [
  // Small Plates
  {
    id: '1',
    category: 'small-plates',
    name: 'Mushroom Fries',
    description: 'chili hoisin aioli',
    price: 95,
    dietary: ['v']
  },
  {
    id: '2',
    category: 'small-plates',
    name: 'Lamb Skewers',
    description: 'cumin, chili',
    price: 100
  },
  {
    id: '3',
    category: 'small-plates',
    name: 'Fried Potato Cake',
    description: 'hash brown, whipped bottarga, ikura',
    price: 95
  },
  {
    id: '4',
    category: 'small-plates',
    name: 'Chutoro Toast',
    description: 'shokupan, yuzu aioli, white soy dressing, bottarga',
    price: 250
  },
  {
    id: '5',
    category: 'small-plates',
    name: 'Hokkaido Scallops',
    description: 'mung bean noodle, ginger oil, xo sauce',
    price: 140
  },
  {
    id: '6',
    category: 'small-plates',
    name: 'Seabass Crudo',
    description: 'chilled tomato dashi consommé, kaffir, Thai basil, chilli oil, pickled green mango',
    price: 250
  },
  {
    id: '7',
    category: 'small-plates',
    name: 'Wagyu Tartare (80g)',
    description: 'truffle-ponzu aioli, yuzu pickled daikon, nori, spring onion, crispy shallot & garlic, sesame, potato chip',
    price: 465
  },

  // Big Plates
  {
    id: '8',
    category: 'big-plates',
    name: 'Grilled Barramundi (200g)',
    description: 'tamarind cashew dressing, burnt lime',
    price: 350
  },
  {
    id: '9',
    category: 'big-plates',
    name: 'Half Chicken "Ayam Taliwang"',
    description: 'local chicken, toum, garlic sambal',
    price: 385
  },
  {
    id: '10',
    category: 'big-plates',
    name: 'Pork Belly',
    description: 'fried Brussels sprouts, fish sauce & lime caramel, pepper blend',
    price: 325
  },
  {
    id: '11',
    category: 'big-plates',
    name: 'Lemongrass Short Rib (350g)',
    description: 'corn, scallion oil, nuoc cham jus',
    price: 575
  },
  {
    id: '12',
    category: 'big-plates',
    name: 'Steak Frites (250g)',
    description: 'TEYS Australian Black Angus MB4+ striploin, green salad, pepper sauce',
    price: 700
  },

  // Sweets
  {
    id: '13',
    category: 'sweets',
    name: 'Pandan Panna Cotta',
    description: 'dragon fruit, lemongrass, black rice-sesame & coconut crunch, star anise',
    price: 165
  },
  {
    id: '14',
    category: 'sweets',
    name: 'Sticky Toffee Pudding',
    description: 'bacon brittle, miso toffee, vanilla ice cream',
    price: 180
  },
  {
    id: '15',
    category: 'sweets',
    name: 'Watermelon Granita',
    description: 'coconut semifreddo, candied cashews',
    price: 165
  }
]

export const wineMenu: WineItem[] = [
  // By the Glass
  {
    id: 'w1',
    category: 'by-glass',
    name: 'Bubbles | Etichetta Nera, Valdo DOC Prosecco (IT)',
    region: 'Italy',
    grape: 'Glera',
    vintage: 'NV',
    price: 1100,
    glassPrice: 210
  },
  {
    id: 'w2',
    category: 'by-glass',
    name: 'Pet Nat | Pet\' Au Casque, Château Haut-Meyreau',
    region: 'France',
    grape: 'Merlot',
    vintage: '2023',
    price: 1300,
    glassPrice: 230
  },
  {
    id: 'w3',
    category: 'by-glass',
    name: 'White | Trastella, Villa Trasqua IGT Toscana (IT)',
    region: 'Italy',
    grape: 'Vermentino',
    vintage: '2023',
    price: 1200,
    glassPrice: 230
  },
  {
    id: 'w4',
    category: 'by-glass',
    name: 'Red | Uva Non Grata, Domaine Boutinot',
    region: 'France',
    grape: 'Gamay',
    vintage: '2023',
    price: 890,
    glassPrice: 190
  },

  // Bubbles
  {
    id: 'w5',
    category: 'bubbles',
    name: 'Cava Conde de Haro Brut, Muga Valle del Oja (ES)',
    region: 'Spain',
    grape: 'Viura, Chardonnay',
    vintage: '2019',
    price: 1800
  },

  // White
  {
    id: 'w6',
    category: 'white',
    name: 'Wild Sauvignon, Greywacke Marlborough (NZ)',
    region: 'New Zealand',
    grape: 'Sauvignon Blanc',
    vintage: '2022',
    price: 1800
  },
  {
    id: 'w7',
    category: 'white',
    name: 'Chardonnay, Gentle Folk Adelaide Hills (AU)',
    region: 'Australia',
    grape: 'Chardonnay',
    vintage: '2022',
    price: 2700
  },

  // Red
  {
    id: 'w8',
    category: 'red',
    name: 'Crozes Hermitage, Yann Chave AOC Crozes-Hermitage (FR)',
    region: 'France',
    grape: 'Syrah',
    vintage: '2021',
    price: 2700
  },
  {
    id: 'w9',
    category: 'red',
    name: 'Quinta 5, Casa Silva Colchagua Valley (CL)',
    region: 'Chile',
    grape: 'Cabernet Sauvignon, Carménère, Petit Verdot, Syrah',
    vintage: '2022',
    price: 2300
  }
]