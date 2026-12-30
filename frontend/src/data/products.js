// Free Unsplash photos. To use your own, put files in public/images and write '/images/name.jpg'.
const cdn = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=800&q=75`;
const dl = (id) => `https://unsplash.com/photos/${id}/download?force=true&w=800`;
export const heroImage = '/images/hero-wide.jpg';
export const collections = [
  'Everyday Audio',
  'Premium Sound',
  'Noise Cancelling',
  'Wireless Freedom',
];
const list = [
  ['Air', 'Lightweight', 15900, dl('wV_05P-t15Y')],
  ['Studio', 'Premium', 22900, dl('l9Z8SE377OU')],
  ['Silence', 'Noise-cancelling', 24900, dl('9CMeMJHRRn4')],
  ['Flex', 'Wireless', 19900, cdn('1613040809024-b4ef7ba99bc3')],
  ['Sunny', 'Everyday', 8900, cdn('1505740420928-5e560c06d30e')],
  ['Cream', 'Soft fit', 12500, cdn('1766338055584-5ffe426a7e57')],
  ['Noir', 'Noise-cancelling', 27900, cdn('1618366712010-f4ae9c647dcb')],
  ['Sand', 'Lightweight', 11900, cdn('1766338055425-e150dec44af8')],
  ['Aurum', 'Premium', 29900, cdn('1545127398-14699f92334b')],
  ['Desk', 'Work calls', 9900, cdn('1546435770-a3e426bf472b')],
  ['Cozy', 'Wireless', 10500, cdn('1758221055774-201d113b7a6e')],
  ['Table', 'Everyday', 7900, cdn('1641048930621-ab5d225ae5b0')],
  ['Cloud', 'Wireless', 16500, cdn('1765279360461-e6b8199b906c')],
  ['Mist', 'Noise-cancelling', 21500, cdn('1609081219090-a6d81d3085bf')],
  ['Mono', 'Studio', 18500, cdn('1585298723682-7115561c51b7')],
  ['Citrus', 'Bass boost', 9500, cdn('1786226462494-365670d5af37')],
  ['Steel', 'Premium', 23500, cdn('1583394838336-acd977736f90')],
  ['Retro', 'Wired', 6900, cdn('1484704849700-f032a568e944')],
];
const group = {
  Everyday: 0,
  'Soft fit': 0,
  Lightweight: 0,
  'Work calls': 0,
  Wired: 0,
  'Bass boost': 0,
  Premium: 1,
  Studio: 1,
  'Noise-cancelling': 2,
  Wireless: 3,
};
export const products = list.map(([n, tag, price, image], i) => ({
  id: i + 1,
  name: 'Sonora ' + n,
  tag,
  price,
  image,
  collection: collections[group[tag]],
}));
export const tk = (n) => 'Tk ' + n.toLocaleString();
