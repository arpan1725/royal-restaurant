export const dishes = [
  { name: 'Royal Dum Biryani', category: 'Biryani', price: '₹349', description: 'Fragrant basmati, slow-cooked spices, saffron and tender pieces.', image: 'photo-1563379091339-03246963d96c' },
  { name: 'Smoky Paneer Tikka', category: 'Starters', price: '₹279', description: 'Char-grilled paneer, house marinade and mint chutney.', image: 'photo-1567188040759-fb8a883dc6d8' },
  { name: 'Butter Chicken Royale', category: 'Main Course', price: '₹389', description: 'A velvety tomato-butter gravy with warming spices.', image: 'photo-1603894584373-5ac82b2ae398' },
  { name: 'Saffron Rasmalai', category: 'Desserts', price: '₹169', description: 'Soft cottage-cheese dumplings in chilled saffron milk.', image: 'photo-1578985545062-69928b1d9587' },
  { name: 'Tandoori Platter', category: 'Starters', price: '₹429', description: 'A chef-curated selection fresh from our clay oven.', image: 'photo-1544025162-d76694265947' },
  { name: 'Shahi Paneer', category: 'Main Course', price: '₹329', description: 'Paneer in a rich, delicately spiced cashew gravy.', image: 'photo-1631452180519-c014fe946bc7' },
  { name: 'Gulab Jamun', category: 'Desserts', price: '₹129', description: 'Warm, syrup-soaked classics finished with pistachio.', image: 'photo-1666190092159-1e3f7e8e3f2b' },
  { name: 'Royal Lassi', category: 'Beverages', price: '₹119', description: 'Creamy yoghurt drink with a hint of cardamom.', image: 'photo-1558857563-b371033873b8' },
];
export const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
