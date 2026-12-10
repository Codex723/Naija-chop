// Plate photos for the landing page. Each file is a 1100x1100 transparent WebP,
// cut to a perfect circle (plate edge to edge) so they can be rotated and
// revealed over one another. Replace the files in /public/plates to change them.

export interface Dish {
  id: string;
  name: string;
  kcal: number;
  mins: number;
  swatch: string;
  image: string;
}

export const DISHES: Dish[] = [
  { id: 'jollof', name: 'Jollof rice, chicken & dodo', kcal: 520, mins: 45, swatch: '#D4501C', image: '/plates/jollof.webp' },
  { id: 'egusi', name: 'Egusi soup & pounded yam', kcal: 610, mins: 60, swatch: '#4F8A3A', image: '/plates/egusi.webp' },
  { id: 'suya', name: 'Suya with onions & tomato', kcal: 430, mins: 25, swatch: '#7A2E16', image: '/plates/suya.webp' },
  { id: 'akara', name: 'Akara & pap', kcal: 380, mins: 30, swatch: '#E9C46A', image: '/plates/akara.webp' },
];

export const WEEK = [
  { day: 'Mon', name: 'Jollof rice, chicken & dodo', kcal: 520 },
  { day: 'Tue', name: 'Egusi soup & pounded yam', kcal: 610 },
  { day: 'Wed', name: 'Akara & pap', kcal: 380 },
  { day: 'Thu', name: 'Beans & fried plantain', kcal: 470 },
  { day: 'Fri', name: 'Ofada rice & ayamase', kcal: 560 },
  { day: 'Sat', name: 'Suya with onions & tomato', kcal: 430 },
  { day: 'Sun', name: 'Pepper soup & white rice', kcal: 450 },
];
