/** PhatCatz Sunday brunch — printed brunch menu (checked Dec 31, 2026). Served Sundays, 12:00–3:30 PM. */

export type BrunchItem = {
  num: number;
  name: string;
  price: number;
  description?: string;
};

export const BRUNCH_ITEMS: BrunchItem[] = [
  {
    num: 1,
    name: 'Regular Pork Breakfast',
    price: 17.99,
    description: 'Bacon (4), sausage (3), eggs, toast, grits, and home-fries.',
  },
  {
    num: 2,
    name: 'Turkey Breakfast',
    price: 19.99,
    description: 'Bacon (4), sausage (3), eggs, toast, grits, and home-fries.',
  },
  {
    num: 3,
    name: 'Haddock Breakfast',
    price: 22.99,
    description: 'Fried haddock, grits, home-fries, eggs, and toast.',
  },
  {
    num: 4,
    name: 'Catfish Breakfast',
    price: 24.99,
    description: 'Fried catfish (3), grits, home-fries, eggs, and toast.',
  },
  {
    num: 5,
    name: 'Perch Breakfast',
    price: 23.99,
    description: 'Fried perch (3), grits, home-fries, eggs, and toast.',
  },
  {
    num: 6,
    name: 'Porkchop Breakfast',
    price: 21.99,
    description: 'Fried pork chops (2), eggs, toast, grits, and home-fries.',
  },
  {
    num: 7,
    name: 'Cajun Shrimp Breakfast',
    price: 26.99,
    description:
      'Cajun shrimp (5), grits with special sauce, your choice of turkey or pork bacon and sausage, eggs, home-fries, and toast.',
  },
  {
    num: 8,
    name: 'Pancakes or Waffles',
    price: 17.0,
    description: 'Includes bacon or sausage (4). Turkey or pork must be specified. Eggs scrambled or over easy.',
  },
  { num: 9, name: 'Chicken and Waffles', price: 21.99 },
  { num: 10, name: 'Chicken and French Toast', price: 21.99 },
];

export const BRUNCH_SIDES = [
  { name: 'Waffles', price: 6.0 },
  { name: 'Pancakes (3)', price: 6.0 },
  { name: 'Grits', price: 3.0 },
  { name: 'Homefries', price: 4.75 },
  { name: 'Add cheese', price: 1.0 },
];

export const MIMOSAS = ['Pineapple', 'Orange', 'Mango', 'Strawberry', 'Passion Fruit', 'Peach'];

export const MIMOSA_PRICE = 4.0;
export const CROWN_MIMOSA = { name: 'Caramel Crown Apple Mimosa', price: 8.0 };

/** Also listed under "Brunch Sundays" on PhatCatz's online ordering menu. */
export const BRUNCH_ONLINE_ITEM = {
  name: 'Southern Fried 1/2 Chicken & Pancakes',
  price: 26.99,
  description: 'Four pieces of Southern fried chicken (breast, wing, leg, and thigh) with buttermilk pancakes.',
};
