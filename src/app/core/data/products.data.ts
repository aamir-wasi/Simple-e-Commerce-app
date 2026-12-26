import { Product } from '../../shared/models/product.model';

export const PRODUCTS: readonly Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description:
      'Comfortable over-ear wireless headphones with soft memory-foam cushions, clear balanced sound and up to 30 hours of playback on a single charge.',
    price: 89.99,
    imageUrl: 'assets/images/headphones.svg',
  },
  {
    id: 2,
    name: 'Smart Watch',
    description:
      'A lightweight smart watch that tracks steps, heart rate and sleep, with a bright display and a battery that lasts around a week.',
    price: 129.5,
    imageUrl: 'assets/images/watch.svg',
  },
  {
    id: 3,
    name: 'Everyday Backpack',
    description:
      'A water-resistant 20 litre backpack with a padded laptop sleeve, quick-access front pocket and breathable shoulder straps.',
    price: 54.0,
    imageUrl: 'assets/images/backpack.svg',
  },
  {
    id: 4,
    name: 'LED Desk Lamp',
    description:
      'An adjustable desk lamp with warm-to-cool light, stepless dimming and a slim profile that suits any workspace.',
    price: 34.95,
    imageUrl: 'assets/images/lamp.svg',
  },
  {
    id: 5,
    name: 'Ceramic Coffee Mug',
    description:
      'A 350 ml glazed ceramic mug with a comfortable handle. Dishwasher and microwave safe.',
    price: 14.25,
    imageUrl: 'assets/images/mug.svg',
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    description:
      'A compact mechanical keyboard with tactile switches, white backlighting and a detachable USB-C cable.',
    price: 74.9,
    imageUrl: 'assets/images/keyboard.svg',
  },
  {
    id: 7,
    name: 'Bluetooth Speaker',
    description:
      'A portable, splash-resistant speaker with rich sound, 12 hours of battery life and a built-in carry loop.',
    price: 45.0,
    imageUrl: 'assets/images/speaker.svg',
  },
  {
    id: 8,
    name: 'Insulated Water Bottle',
    description:
      'A 750 ml double-wall stainless steel bottle that keeps drinks cold for 24 hours or hot for 12.',
    price: 22.99,
    imageUrl: 'assets/images/bottle.svg',
  },
];
