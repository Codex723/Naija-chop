// Ingredient cut-outs that drift past on the landing page (transparent WebP in /public/ingredients).
// w/h are the natural pixel sizes, used to keep each image's aspect ratio.
export const INGREDIENTS = {
  leaves: { src: '/ingredients/leaves.webp', w: 420, h: 348 },
  ginger: { src: '/ingredients/ginger.webp', w: 420, h: 405 },
  leaf: { src: '/ingredients/leaf.webp', w: 420, h: 377 },
  pepper: { src: '/ingredients/pepper.webp', w: 315, h: 420 },
  garlic: { src: '/ingredients/garlic.webp', w: 420, h: 395 },
  tatashe: { src: '/ingredients/tatashe.webp', w: 416, h: 420 },
  onion: { src: '/ingredients/onion.webp', w: 341, h: 420 },
  tomato: { src: '/ingredients/tomato.webp', w: 419, h: 420 },
  plantain: { src: '/ingredients/plantain.webp', w: 173, h: 420 },
  peppers: { src: '/ingredients/peppers.webp', w: 420, h: 334 },
} as const;

export type IngredientId = keyof typeof INGREDIENTS;
