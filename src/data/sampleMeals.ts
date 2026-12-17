import { Meal, DayPlan, WeeklyPlan, GroceryItem, UserPreferences } from '@/types/meal';

const sampleMeals: Meal[] = [
  // ============= BREAKFAST OPTIONS =============
  {
    id: '1',
    name: 'Akara with Ogi (Pap)',
    imageUrl: '/plates/akara.webp',
    calories: 380,
    macros: { protein: 14, carbs: 52, fat: 12, fiber: 6 },
    mealTime: 'breakfast',
    prepTime: 45,
    ingredients: [
      '2 cups black-eyed beans (ewa)',
      '2 fresh scotch bonnet peppers (ata rodo)',
      '1 large onion',
      '1 teaspoon salt',
      '2 cups vegetable oil for frying',
      '1 cup ogi powder (fermented corn)',
      '3 cups water for ogi',
      'Sugar to taste (optional)'
    ],
    instructions: [
      'STEP 1 - PREPARE THE BEANS: Pour the black-eyed beans into a large bowl. Add enough water to cover them completely. Let them soak for at least 6-8 hours or overnight. This makes removing the skin much easier.',
      'STEP 2 - REMOVE THE SKIN: After soaking, rub the beans vigorously between your palms. The skin will start coming off. Add more water and the loose skins will float to the top. Pour off the water with the skins. Repeat this process 4-5 times until most skins are removed.',
      'STEP 3 - BLEND THE BEANS: Put the peeled beans in a blender. Add the scotch bonnet peppers (remove seeds if you want less heat) and half the onion. Add just a little water - about 1/4 cup. Blend until you get a smooth, thick paste. It should be like a thick batter, not watery.',
      'STEP 4 - SEASON AND WHIP: Transfer the batter to a large bowl. Add salt and mix well. Now comes the important part - use a wooden spoon or your hand to whip the batter in one direction for about 5 minutes. This incorporates air and makes the akara fluffy. The batter should increase in volume and become lighter.',
      'STEP 5 - HEAT THE OIL: Pour vegetable oil into a deep frying pan - the oil should be about 3 inches deep. Heat over medium-high heat. Test if the oil is ready by dropping a tiny bit of batter - if it sizzles and floats immediately, the oil is ready.',
      'STEP 6 - FRY THE AKARA: Use a tablespoon to scoop batter and carefully drop it into the hot oil. Don\'t overcrowd the pan - fry about 4-5 balls at a time. Fry for 2-3 minutes on each side until golden brown all over. Remove with a slotted spoon and drain on paper towels.',
      'STEP 7 - PREPARE THE OGI: While frying, mix ogi powder with 1 cup cold water in a bowl until smooth (no lumps). Boil 2 cups of water in a pot. Slowly pour the ogi mixture into the boiling water while stirring continuously. Keep stirring until it thickens and becomes smooth. Add sugar if desired.',
      'STEP 8 - SERVE: Serve the hot akara balls alongside the warm ogi. The crispy outside and soft inside of akara pairs perfectly with the smooth, slightly sour ogi!'
    ],
    tags: ['traditional', 'protein-rich', 'vegetarian'],
  },
  {
    id: '2',
    name: 'Yam & Egg Sauce',
    imageUrl: '/plates/yam-egg-sauce.webp',
    calories: 450,
    macros: { protein: 18, carbs: 58, fat: 16, fiber: 4 },
    mealTime: 'breakfast',
    prepTime: 35,
    ingredients: [
      '1 medium white yam (about 500g)',
      '4 large eggs',
      '4 medium tomatoes',
      '2 medium onions',
      '2 scotch bonnet peppers',
      '4 tablespoons palm oil',
      '2 seasoning cubes (Maggi or Knorr)',
      '1 teaspoon salt',
      'Water for boiling'
    ],
    instructions: [
      'STEP 1 - PREPARE THE YAM: Peel the yam carefully using a knife (yam skin can irritate your hands, so you may want to rub some oil on your hands first or use gloves). Cut into round slices about 1 inch thick. Rinse thoroughly in clean water.',
      'STEP 2 - BOIL THE YAM: Put the yam slices in a pot and add water to cover them. Add a pinch of salt. Bring to a boil over high heat, then reduce to medium heat. Boil for 15-20 minutes until a fork goes through easily. Don\'t overcook or it will become mushy.',
      'STEP 3 - PREPARE INGREDIENTS FOR SAUCE: While yam is boiling, dice the tomatoes into small pieces. Slice the onions - dice half of one onion finely for the sauce, and slice the rest into rings for garnish. Chop the scotch bonnet peppers finely (remove seeds for less heat).',
      'STEP 4 - START THE SAUCE: Heat palm oil in a frying pan over medium heat. Add the diced onions and fry until they become soft and translucent, about 2 minutes.',
      'STEP 5 - ADD TOMATOES AND PEPPERS: Add the diced tomatoes and chopped peppers to the pan. Stir well and let it cook for 5-7 minutes until the tomatoes break down and the mixture becomes saucy. Stir occasionally.',
      'STEP 6 - SEASON THE SAUCE: Crumble in the seasoning cubes and add salt. Stir well and taste. Adjust seasoning if needed. Let it simmer for another 2 minutes.',
      'STEP 7 - ADD THE EGGS: Crack the eggs directly into the sauce. You can either scramble them by stirring immediately for a scrambled egg sauce, OR let them sit for 30 seconds before gently folding for larger egg pieces. Cook until eggs are fully set, about 3-4 minutes.',
      'STEP 8 - SERVE: Drain the boiled yam and arrange on a plate. Spoon the egg sauce generously over the yam. Garnish with onion rings. Serve hot and enjoy!'
    ],
    tags: ['hearty', 'protein-rich', 'traditional'],
  },
  {
    id: '3',
    name: 'Fried Plantain with Eggs (Dodo & Eggs)',
    imageUrl: '/plates/dodo-eggs.webp',
    calories: 410,
    macros: { protein: 16, carbs: 48, fat: 18, fiber: 4 },
    mealTime: 'breakfast',
    prepTime: 20,
    ingredients: [
      '3 ripe plantains (yellow with black spots)',
      '4 large eggs',
      '1 cup vegetable oil for frying',
      '1 medium onion',
      '2 medium tomatoes',
      '1 scotch bonnet pepper',
      '1/2 teaspoon salt',
      '1 seasoning cube'
    ],
    instructions: [
      'STEP 1 - SELECT RIPE PLANTAINS: For the best dodo, choose plantains that are yellow with black spots. They should yield slightly when pressed but not be mushy. Green plantains are too hard and won\'t be sweet.',
      'STEP 2 - PEEL AND SLICE: Cut off both ends of each plantain. Make a shallow cut along the length of the skin (don\'t cut into the flesh). Peel off the skin. Cut the plantain diagonally into slices about 1/2 inch thick. Diagonal cuts give you more surface area for crispiness!',
      'STEP 3 - HEAT OIL: Pour vegetable oil into a frying pan - about 1/2 inch deep. Heat over medium-high heat. Test the oil by dropping a small piece of plantain - if it sizzles immediately, the oil is ready.',
      'STEP 4 - FRY THE PLANTAINS: Carefully place plantain slices in the hot oil, making sure they don\'t overlap. Fry for 2-3 minutes on each side until golden brown. Don\'t flip too early - let them develop a nice crust first. Remove and place on paper towels to drain excess oil.',
      'STEP 5 - PREPARE EGG INGREDIENTS: While plantains are frying, dice the tomatoes and onion. Chop the scotch bonnet finely.',
      'STEP 6 - MAKE THE EGGS: In a separate pan, heat 2 tablespoons of oil. Add half the diced onions and fry for 1 minute. Add tomatoes and pepper, cook for 3 minutes until soft.',
      'STEP 7 - SCRAMBLE THE EGGS: Crack eggs into the tomato mixture. Add seasoning cube and salt. Stir continuously until eggs are cooked through but still moist, about 2-3 minutes.',
      'STEP 8 - SERVE: Arrange the golden fried plantains on a plate alongside the scrambled eggs. This combination is pure comfort food!'
    ],
    tags: ['quick', 'popular', 'comfort-food'],
  },

  // ============= LUNCH OPTIONS =============
  {
    id: '4',
    name: 'Jollof Rice with Grilled Chicken',
    imageUrl: '/plates/jollof.webp',
    calories: 620,
    macros: { protein: 42, carbs: 65, fat: 18, fiber: 4 },
    mealTime: 'lunch',
    prepTime: 75,
    ingredients: [
      '3 cups long grain parboiled rice',
      '1 whole chicken (cut into pieces) or 6 chicken pieces',
      '400g tin tomato paste',
      '6 fresh tomatoes',
      '3 red bell peppers (tatashe)',
      '3 scotch bonnet peppers',
      '3 medium onions',
      '1/2 cup vegetable oil',
      '1 teaspoon thyme',
      '1 teaspoon curry powder',
      '2 bay leaves',
      '3 seasoning cubes',
      '1 tablespoon salt',
      '4 cups chicken stock or water'
    ],
    instructions: [
      'STEP 1 - MARINATE THE CHICKEN: Wash chicken pieces thoroughly. In a large bowl, mix chicken with 1 diced onion, 1 seasoning cube, 1/2 teaspoon thyme, 1/2 teaspoon curry, and salt. Rub the seasoning into the chicken. Cover and refrigerate for at least 1 hour (or overnight for best results).',
      'STEP 2 - COOK THE CHICKEN: Put marinated chicken in a pot with 2 cups of water. Boil until cooked through, about 25-30 minutes. Remove chicken and save the stock - this is liquid gold for your jollof! You should have about 2-3 cups of stock.',
      'STEP 3 - GRILL THE CHICKEN: Preheat your oven to 200°C (400°F) or prepare a charcoal grill. Brush chicken pieces with a little oil. Grill or bake for 15-20 minutes, turning once, until the skin is charred and crispy. Set aside.',
      'STEP 4 - BLEND THE PEPPER MIX: Roughly chop the tomatoes, red bell peppers, and scotch bonnet. Blend until smooth. This is called the "pepper mix" and is the base of your jollof. Set aside.',
      'STEP 5 - WASH THE RICE: Put rice in a bowl and wash thoroughly under running water. Wash at least 3-4 times until the water runs clear. This removes excess starch and prevents sticky rice.',
      'STEP 6 - FRY THE TOMATO BASE: Heat vegetable oil in a large, heavy-bottomed pot over medium heat. Add sliced onions and fry until golden. Add tomato paste and fry for 5 minutes, stirring constantly to prevent burning. This step is crucial - frying the paste removes the raw taste.',
      'STEP 7 - ADD THE PEPPER MIX: Pour in the blended pepper mix. Stir well and let it cook on medium heat for 20-25 minutes. You\'ll know it\'s ready when the oil starts floating on top and the mixture has reduced. Stir occasionally to prevent burning.',
      'STEP 8 - SEASON THE BASE: Add remaining thyme, curry powder, bay leaves, seasoning cubes, and salt. Stir well and taste. Adjust seasoning as needed - it should be flavorful as this seasons the rice.',
      'STEP 9 - ADD RICE AND STOCK: Pour in the washed rice and stir to coat every grain with the tomato mixture. Add the reserved chicken stock and additional water if needed - liquid should be about 1 inch above the rice level.',
      'STEP 10 - COOK THE RICE: Bring to a boil, then reduce heat to the lowest setting. Cover the pot tightly with aluminum foil, then place the lid on top. This traps steam and creates the perfect cooking environment. Cook for 30-40 minutes without opening.',
      'STEP 11 - CHECK AND FLUFF: After 30 minutes, check if rice is cooked - grains should be separate and tender, not mushy. If still hard, sprinkle a little water, cover, and cook for 10 more minutes. Once done, fluff with a fork.',
      'STEP 12 - SERVE: Plate the jollof rice and top with grilled chicken pieces. Garnish with sliced onions or fried plantains. The slightly smoky, tomato-rich rice with crispy chicken is Nigerian party food at its finest!'
    ],
    tags: ['party-favorite', 'one-pot', 'protein-rich'],
  },
  {
    id: '5',
    name: 'Egusi Soup with Pounded Yam',
    imageUrl: '/plates/egusi.webp',
    calories: 680,
    macros: { protein: 38, carbs: 62, fat: 32, fiber: 8 },
    mealTime: 'lunch',
    prepTime: 60,
    ingredients: [
      '2 cups ground egusi (melon seeds)',
      '500g assorted meat (beef, tripe/shaki, cow skin/ponmo)',
      '1 cup stockfish (soaked overnight)',
      '1 cup dry fish',
      '1 cup palm oil',
      '3 cups spinach or bitter leaf (washed and chopped)',
      '3 tablespoons crayfish (ground)',
      '2 tablespoons locust beans (iru/dawadawa)',
      '2 medium onions',
      '3 scotch bonnet peppers (blended)',
      '3 seasoning cubes',
      '2 cups pounded yam flour (poundo)',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - PREPARE ASSORTED MEAT: Wash all the meat pieces thoroughly. Put in a large pot with 1 diced onion, 2 seasoning cubes, and salt. Add water to cover and boil on medium heat for 30-40 minutes until meat is tender. Stockfish takes longer, so add it first if using dried stockfish.',
      'STEP 2 - PREPARE THE EGUSI: While meat is cooking, put the ground egusi in a bowl. Add 1/4 cup of water and mix until it forms a thick paste. Some people fry it loose, but making a paste gives you bigger egusi lumps in your soup.',
      'STEP 3 - COOK THE DRY FISH: Clean and debone the dry fish. Add to the meat pot in the last 10 minutes of cooking. The fish should soften but not fall apart.',
      'STEP 4 - ADD PALM OIL TO STOCK: Once meat is cooked, you should have a rich stock. Add palm oil to the pot and let it heat up for 2 minutes. The oil should float on top.',
      'STEP 5 - ADD EGUSI PASTE: Using a spoon, scoop small portions of the egusi paste and drop into the pot. Don\'t stir immediately! Let it cook for 5 minutes so the egusi sets. Then gently turn the egusi lumps.',
      'STEP 6 - ADD BLENDED PEPPER: Pour in the blended scotch bonnet peppers. Add locust beans and ground crayfish. Stir gently, being careful not to break up the egusi lumps too much.',
      'STEP 7 - SIMMER THE SOUP: Let the soup simmer on low-medium heat for 15-20 minutes. The egusi should be fully cooked and the soup should have thickened. Add the remaining seasoning cube and adjust salt.',
      'STEP 8 - ADD VEGETABLES LAST: Add the chopped spinach or bitter leaf (if using bitter leaf, wash thoroughly to remove bitterness). Stir and cook for just 3-5 minutes - you want the vegetables to wilt but stay green. Don\'t overcook!',
      'STEP 9 - PREPARE POUNDED YAM: Boil 4 cups of water in a pot. Reduce heat to medium-low. Gradually pour in pounded yam flour while stirring vigorously with a wooden spoon. Keep stirring to prevent lumps. The pounded yam should be smooth and stretchy. Add more water if too thick.',
      'STEP 10 - SERVE: Wet your hands and mold the pounded yam into a smooth ball. Place in a bowl. Serve the egusi soup in a separate bowl alongside. Take a small piece of pounded yam, dip into the soup, and enjoy the rich, nutty flavors!'
    ],
    tags: ['traditional', 'hearty', 'protein-rich'],
  },
  {
    id: '6',
    name: 'Banga Soup with Starch',
    imageUrl: '/plates/banga-starch.webp',
    calories: 720,
    macros: { protein: 40, carbs: 58, fat: 38, fiber: 6 },
    mealTime: 'lunch',
    prepTime: 90,
    ingredients: [
      '1kg palm fruit (or 2 cans palm fruit concentrate)',
      '500g assorted meat (beef, goat meat)',
      '300g fresh fish or dry fish',
      '1 cup periwinkle (optional)',
      '2 tablespoons banga spice (oburunbebe stick, beletete)',
      '1/2 cup ground crayfish',
      '2 tablespoons scent leaves (dried or fresh)',
      '2 scotch bonnet peppers',
      '2 medium onions',
      '3 seasoning cubes',
      '2 cups starch (usi)',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - EXTRACT PALM FRUIT CREAM: If using fresh palm fruit, boil the fruits in water for 30 minutes until soft. Pound in a mortar or use a blender to extract the cream. Add warm water and squeeze through a sieve to get the thick palm cream. Repeat to get a second, lighter extraction. If using canned concentrate, dilute according to package instructions.',
      'STEP 2 - COOK THE MEAT: Season meat with onion, seasoning cube, and salt. Boil until tender, about 30-40 minutes. Keep the stock.',
      'STEP 3 - PREPARE THE FISH: If using fresh fish, clean and cut into pieces. If using dry fish, soak in warm water, clean, and debone.',
      'STEP 4 - BOIL PALM CREAM: Pour the thick palm fruit extraction into a pot. Bring to a boil over medium heat, stirring occasionally. Let it boil for about 20 minutes - the cream will start to thicken and change color slightly.',
      'STEP 5 - ADD LIGHTER EXTRACTION: Once the first extraction has thickened, add the second, lighter extraction. Continue cooking for another 15 minutes.',
      'STEP 6 - ADD BANGA SPICES: This is what makes banga soup special! Add the banga spice (oburunbebe stick) and any other traditional spices. These give the soup its distinctive aroma. Let it cook for 10 minutes.',
      'STEP 7 - ADD PROTEIN: Add the cooked meat with some stock, dry fish, and periwinkle if using. Add blended scotch bonnet and ground crayfish. Season with remaining seasoning cubes and salt.',
      'STEP 8 - SIMMER: Let everything cook together on low heat for 15-20 minutes. The soup should be rich, thick, and aromatic. Taste and adjust seasoning.',
      'STEP 9 - ADD SCENT LEAVES: Just before turning off the heat, add dried or fresh scent leaves. They add a wonderful aroma. Cook for 2 more minutes.',
      'STEP 10 - PREPARE STARCH: Mix starch powder with cold water to form a smooth paste. Boil water separately, then pour the boiling water into the starch while stirring vigorously. It should become a stretchy, translucent dough.',
      'STEP 11 - SERVE: This Delta State delicacy is best enjoyed by dipping pieces of starch into the rich, aromatic banga soup. The combination is absolutely divine!'
    ],
    tags: ['delta-delicacy', 'traditional', 'rich'],
  },
  {
    id: '7',
    name: 'Oha Soup with Fufu',
    imageUrl: '/plates/oha-fufu.webp',
    calories: 650,
    macros: { protein: 42, carbs: 52, fat: 30, fiber: 7 },
    mealTime: 'lunch',
    prepTime: 70,
    ingredients: [
      '2 cups fresh oha leaves (ora leaves)',
      '500g assorted meat (beef, goat, cow skin)',
      '200g stockfish',
      '1/2 cup dry fish',
      '1 cup cocoyam (ede) or cocoyam flour',
      '1/2 cup palm oil',
      '3 tablespoons crayfish',
      '2 tablespoons ogiri (locust bean paste)',
      '3 scotch bonnet peppers',
      '2 onions',
      '3 seasoning cubes',
      '2 cups cassava fufu flour',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - PREPARE COCOYAM THICKENER: Peel cocoyam and boil until soft (about 20 minutes). Pound in a mortar until completely smooth with no lumps. This is your thickener (unlike egusi, oha soup uses cocoyam). Alternatively, mix cocoyam flour with water to form a smooth paste.',
      'STEP 2 - COOK THE MEAT: Wash meat and stockfish. Put in a pot with diced onion, 2 seasoning cubes, and salt. Add water and boil for 40-45 minutes until very tender. The meat should be soft because oha soup is not cooked for long.',
      'STEP 3 - PREPARE OHA LEAVES: Fresh oha leaves are best for this soup. Wash the leaves and shred them very finely using your hands - do not use a knife as it darkens the leaves and affects the taste. Traditional cooks tear oha leaves by hand.',
      'STEP 4 - ADD PALM OIL: Add palm oil to the meat stock and let it heat for 2 minutes.',
      'STEP 5 - ADD THICKENER: Take small pieces of the pounded cocoyam and drop into the pot. Let it dissolve and thicken the soup for about 5-7 minutes. The soup should be thick but not too heavy.',
      'STEP 6 - SEASON: Add blended scotch bonnet, ground crayfish, and ogiri. Stir well. Add the remaining seasoning cube and adjust salt. Let it cook for 10 minutes.',
      'STEP 7 - ADD DRY FISH: Clean and add dry fish. Cook for 5 more minutes.',
      'STEP 8 - ADD OHA LEAVES LAST: Add the shredded oha leaves and stir gently. Cook for only 3-4 minutes - oha leaves should stay green and fresh-looking. Overcooking makes them lose their flavor and color.',
      'STEP 9 - PREPARE FUFU: Boil water in a pot. Add cassava fufu flour gradually while stirring with a wooden spatula. Stir vigorously until smooth and stretchy. Mold into balls.',
      'STEP 10 - SERVE: This Igbo delicacy has a unique taste from the oha leaves. Serve the fufu alongside the soup. Take a small piece of fufu, make a small indentation, scoop some soup with meat, and swallow. Heavenly!'
    ],
    tags: ['igbo-delicacy', 'traditional', 'nutritious'],
  },
  {
    id: '8',
    name: 'Edikaikong Soup with Garri',
    imageUrl: '/plates/edikaikong-garri.webp',
    calories: 590,
    macros: { protein: 38, carbs: 45, fat: 28, fiber: 12 },
    mealTime: 'lunch',
    prepTime: 65,
    ingredients: [
      '2 bunches water leaves (malabar spinach)',
      '1 bunch pumpkin leaves (ugu)',
      '500g assorted meat',
      '1 cup stockfish (soaked)',
      '1 cup dry fish',
      '1 cup periwinkle (optional)',
      '1/2 cup palm oil',
      '1/2 cup crayfish (ground)',
      '2 tablespoons ground pepper',
      '3 seasoning cubes',
      '1 cup garri (white or yellow)',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - PREPARE WATER LEAVES: Water leaves (the star of this soup) contain a lot of water, hence the name. Wash thoroughly and chop finely. Squeeze out excess water by pressing handfuls firmly. Set aside.',
      'STEP 2 - PREPARE UGU LEAVES: Wash the pumpkin leaves (ugu) and slice into thin strips. Don\'t squeeze ugu - it should retain its texture.',
      'STEP 3 - COOK ASSORTED MEAT: Season meat with onion, seasoning cubes, and salt. Boil until tender, about 40 minutes. Add stockfish halfway through. Don\'t use too much water - you want a concentrated stock.',
      'STEP 4 - PREPARE DRY FISH AND PERIWINKLE: Clean dry fish and debone. If using periwinkle, wash thoroughly and remove from shells if desired.',
      'STEP 5 - ADD PALM OIL: Add palm oil to the meat and stock. Let it simmer for 3 minutes.',
      'STEP 6 - ADD CRAYFISH AND PEPPER: Add ground crayfish and pepper. Stir and let cook for 5 minutes.',
      'STEP 7 - ADD WATER LEAVES FIRST: Add the squeezed water leaves to the pot. Stir well and cook for 5-7 minutes. The water leaves will reduce significantly.',
      'STEP 8 - ADD DRY FISH AND PERIWINKLE: Add the dry fish and periwinkle. Stir gently to combine.',
      'STEP 9 - ADD UGU LEAVES LAST: Add the sliced ugu leaves. Stir gently and cook for just 3-4 minutes. The ugu should be slightly wilted but still bright green.',
      'STEP 10 - FINAL SEASONING: Taste and adjust salt. The soup should be thick from the leaves, not watery. If too watery, cook a bit longer uncovered.',
      'STEP 11 - PREPARE GARRI: Boil water and let it cool slightly. Put garri in a bowl and add hot water gradually, stirring with a wooden spoon until you get a smooth, solid eba.',
      'STEP 12 - SERVE: This Cross River/Akwa Ibom delicacy is one of the most nutritious Nigerian soups. The combination of two vegetables makes it extra healthy. Serve with garri (eba) and enjoy the rich, vegetable-packed goodness!'
    ],
    tags: ['calabar-delicacy', 'nutritious', 'vegetable-rich'],
  },
  {
    id: '9',
    name: 'Tuwo Shinkafa with Miyan Kuka',
    imageUrl: '/plates/tuwo-miyan-kuka.webp',
    calories: 550,
    macros: { protein: 25, carbs: 78, fat: 14, fiber: 6 },
    mealTime: 'lunch',
    prepTime: 50,
    ingredients: [
      '2 cups short grain rice (shinkafa)',
      '3 tablespoons baobab leaf powder (kuka)',
      '300g beef or goat meat',
      '1/4 cup ground dawadawa (locust beans)',
      '2 tablespoons ground crayfish',
      '1 tablespoon ground pepper',
      '2 tablespoons palm oil',
      '1 medium onion',
      '2 seasoning cubes',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - PREPARE THE RICE: Wash the short grain rice thoroughly. This type of rice is starchier and helps create the smooth, swallowable texture needed for tuwo.',
      'STEP 2 - COOK THE RICE: Put rice in a pot with enough water (about 4 cups). Boil on high heat until the rice is very soft and starts breaking apart. This usually takes 25-30 minutes. The rice should be overcooked.',
      'STEP 3 - MASH THE RICE: While still hot, use a wooden pestle or sturdy spoon to pound/mash the rice in the pot. Add a little water if needed. Keep mashing until completely smooth with no rice grains visible. It should be stretchy like mashed potatoes.',
      'STEP 4 - SHAPE TUWO: Wet a bowl with water. Transfer the mashed rice into the wet bowl and shape into a smooth mound. Set aside and cover to keep warm.',
      'STEP 5 - COOK MEAT FOR SOUP: Season meat with onion, seasoning cube, and salt. Boil until tender, about 35 minutes. Reserve the stock.',
      'STEP 6 - PREPARE KUKA SOUP: Mix the baobab leaf powder (kuka) with 1 cup of cold water. Stir until smooth and no lumps remain.',
      'STEP 7 - COOK THE SOUP: Add the meat stock to a pot. Add palm oil, ground dawadawa, ground crayfish, and pepper. Bring to a simmer.',
      'STEP 8 - ADD KUKA: Gradually pour the kuka mixture into the simmering stock while stirring continuously. The soup will thicken and become slimy (this is the desired texture).',
      'STEP 9 - SEASON: Add the remaining seasoning cube and salt to taste. Let it simmer for 10 minutes. Add the cooked meat pieces.',
      'STEP 10 - SERVE: This Northern Nigerian staple is unique because of the slimy, draw texture of miyan kuka. Serve the tuwo shinkafa in a bowl with the soup poured around it. Take pieces of tuwo, dip in soup, and swallow!'
    ],
    tags: ['northern-delicacy', 'traditional', 'unique'],
  },
  {
    id: '10',
    name: 'Porridge Yam (Asaro)',
    imageUrl: '/plates/porridge-yam.webp',
    calories: 520,
    macros: { protein: 12, carbs: 72, fat: 20, fiber: 8 },
    mealTime: 'lunch',
    prepTime: 40,
    ingredients: [
      '1 medium yam (about 600g)',
      '1/2 cup palm oil',
      '4 medium tomatoes',
      '2 red bell peppers',
      '2 scotch bonnet peppers',
      '2 medium onions',
      '2 cups spinach or green vegetables (optional)',
      '1/4 cup crayfish',
      '2 seasoning cubes',
      'Salt to taste',
      'Dry fish or smoked fish (optional)'
    ],
    instructions: [
      'STEP 1 - PREPARE THE YAM: Peel the yam and cut into medium cubes, about 2 inches each. Don\'t make them too small or they\'ll become mushy. Rinse well.',
      'STEP 2 - BLEND THE PEPPER MIX: Roughly chop tomatoes, bell peppers, scotch bonnet, and 1 onion. Blend to a smooth paste. Set aside.',
      'STEP 3 - BOIL THE YAM PARTIALLY: Put yam cubes in a pot. Add just enough water to cover halfway (not completely). Add a pinch of salt. Boil for 10-12 minutes until yam is partially cooked but still firm. Don\'t drain!',
      'STEP 4 - ADD PALM OIL: Add palm oil directly to the pot with the yam and water. Stir gently to distribute.',
      'STEP 5 - ADD PEPPER BLEND: Pour the blended pepper mixture into the pot. Add sliced onion rings on top.',
      'STEP 6 - SEASON: Add crayfish, seasoning cubes, and salt. If using dry fish, add now. Stir gently, being careful not to break up the yam too much.',
      'STEP 7 - SIMMER: Cover and let cook on medium-low heat for 15-20 minutes. Some yam pieces will break down and thicken the porridge while others stay intact - this is perfect!',
      'STEP 8 - MASH PARTIALLY (OPTIONAL): For a creamier porridge, use your spoon to mash some yam pieces against the side of the pot. Leave some chunks for texture.',
      'STEP 9 - ADD VEGETABLES: If using spinach or vegetables, add in the last 3-4 minutes of cooking. Stir gently.',
      'STEP 10 - ADJUST CONSISTENCY: Yam porridge should be thick but spoonable. If too thick, add a little water. If too watery, cook uncovered for a few more minutes.',
      'STEP 11 - SERVE: Asaro is a complete one-pot meal! Serve hot in a bowl. The combination of soft yam, spicy pepper, and rich palm oil is comfort food at its best. Top with extra fish or protein if desired!'
    ],
    tags: ['comfort-food', 'one-pot', 'vegetarian-option'],
  },
  {
    id: '11',
    name: 'Beans & Plantain Porridge',
    imageUrl: '/plates/beans-plantain-porridge.webp',
    calories: 520,
    macros: { protein: 18, carbs: 72, fat: 14, fiber: 12 },
    mealTime: 'lunch',
    prepTime: 55,
    ingredients: [
      '2 cups honey beans (ewa oloyin) or black-eyed peas',
      '2 ripe plantains',
      '1/3 cup palm oil',
      '2 medium onions',
      '1/4 cup crayfish',
      '2 scotch bonnet peppers',
      '2 seasoning cubes',
      'Salt to taste',
      'Smoked fish (optional)'
    ],
    instructions: [
      'STEP 1 - PREPARE BEANS: Pick through beans to remove stones and bad beans. Wash thoroughly. Soak for 2 hours if possible (reduces cooking time).',
      'STEP 2 - COOK BEANS: Put beans in a pot with plenty of water (water should be 3 inches above beans). Boil on high heat until beans are almost soft, about 30-40 minutes. Don\'t add salt yet - it hardens beans!',
      'STEP 3 - PREPARE PLANTAIN: While beans are cooking, peel the ripe plantains. Cut into round slices about 1 inch thick.',
      'STEP 4 - ADD PLANTAIN TO BEANS: Once beans are almost soft, add the plantain slices. The plantain will add sweetness and thickness to the porridge.',
      'STEP 5 - ADD PALM OIL: Pour in the palm oil. It gives the dish its characteristic color and flavor.',
      'STEP 6 - ADD SEASONINGS: Dice 1 onion and add to pot. Add sliced scotch bonnet (whole for mild heat, chopped for more heat), crayfish, and seasoning cubes.',
      'STEP 7 - COOK TOGETHER: Let everything cook together on medium heat for 15-20 minutes. The plantain should be soft and some pieces will naturally mash into the beans.',
      'STEP 8 - MASH SLIGHTLY: Use your cooking spoon to mash some of the plantain and beans against the side of the pot. This creates a creamy consistency while leaving some texture.',
      'STEP 9 - SEASON WITH SALT: Now add salt to taste. Also add smoked fish if using. Cook for 5 more minutes.',
      'STEP 10 - CHECK CONSISTENCY: The porridge should be thick and creamy, not watery. If too thick, add a little hot water. If too thin, cook longer uncovered.',
      'STEP 11 - SERVE: This filling, nutritious one-pot meal is perfect for lunch. The sweetness of the plantain balances the earthiness of the beans beautifully!'
    ],
    tags: ['comfort-food', 'fiber-rich', 'one-pot'],
  },

  // ============= DINNER OPTIONS =============
  {
    id: '12',
    name: 'Pepper Soup with Catfish',
    imageUrl: '/plates/pepper-soup-catfish.webp',
    calories: 380,
    macros: { protein: 42, carbs: 12, fat: 18, fiber: 3 },
    mealTime: 'dinner',
    prepTime: 40,
    ingredients: [
      '1kg fresh catfish',
      '2 tablespoons pepper soup spice mix',
      '3 scotch bonnet peppers',
      '1 handful scent leaves (nchuanwu)',
      '2 medium onions',
      '2 seasoning cubes',
      '1 teaspoon salt',
      '1 teaspoon ehuru (calabash nutmeg) - optional',
      '6 cups water'
    ],
    instructions: [
      'STEP 1 - CLEAN THE CATFISH: This is the most important step! Rub the catfish with salt and lime/lemon to remove the slime. Rinse thoroughly. Cut into medium pieces, keeping some whole for presentation.',
      'STEP 2 - REMOVE CATFISH SMELL: To eliminate any muddy smell, you can briefly dip the fish pieces in hot water for 30 seconds, then rinse with cold water. This is optional but helps.',
      'STEP 3 - PREPARE INGREDIENTS: Dice 1 onion finely and slice the other into rings. Blend or roughly chop the scotch bonnet peppers. Wash and chop scent leaves.',
      'STEP 4 - BUILD THE SOUP BASE: Put 6 cups of water in a pot. Add the diced onion, pepper soup spice, and ground ehuru if using. Bring to a boil.',
      'STEP 5 - ADD SEASONINGS: Add seasoning cubes and salt. Let boil for 5 minutes so the spices infuse into the water. Taste - it should be well-seasoned.',
      'STEP 6 - ADD PEPPERS: Add the chopped scotch bonnet peppers. For less heat, add them whole (you can remove later). For spicy soup, chop and add. Boil for 3 minutes.',
      'STEP 7 - ADD THE FISH: Gently lower the catfish pieces into the boiling soup. Don\'t stir - the fish is delicate and will break. Let it cook undisturbed for 10-15 minutes.',
      'STEP 8 - ADD ONION RINGS: Add the sliced onion rings. These add sweetness and texture.',
      'STEP 9 - ADD SCENT LEAVES: In the last 2 minutes of cooking, add the chopped scent leaves. They release their wonderful aroma quickly. Don\'t overcook or they\'ll lose their flavor.',
      'STEP 10 - SERVE: Ladle into deep bowls, making sure each serving gets fish pieces and plenty of the fragrant, spicy broth. Pepper soup is perfect for cold evenings or when you\'re feeling under the weather. The spices help clear sinuses!'
    ],
    tags: ['light', 'spicy', 'low-carb'],
  },
  {
    id: '13',
    name: 'Ofada Rice with Ayamase Sauce',
    imageUrl: '/plates/ofada-ayamase.webp',
    calories: 580,
    macros: { protein: 32, carbs: 58, fat: 24, fiber: 5 },
    mealTime: 'dinner',
    prepTime: 70,
    ingredients: [
      '3 cups ofada rice (local brown rice)',
      '8-10 green bell peppers (tatashe elewe)',
      '5 green scotch bonnet peppers',
      '4 tablespoons locust beans (iru)',
      '500g assorted meat',
      '200g ponmo (cow skin)',
      '1 cup bleached palm oil',
      '3 medium onions',
      '3 seasoning cubes',
      '1 cup boiled eggs (optional)',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - WASH OFADA RICE: Ofada rice is local, unpolished rice with a distinctive smell and brown color. Wash it thoroughly at least 5 times. Some black particles are normal - they\'re just unhusked rice.',
      'STEP 2 - COOK THE RICE: Boil plenty of water. Add the washed rice and cook until tender but not mushy, about 30-35 minutes. Ofada rice takes longer than regular rice. Drain and set aside.',
      'STEP 3 - COOK ASSORTED MEAT: Season meat and ponmo with onion, seasoning cube, and salt. Boil until very tender, 40-50 minutes. Ponmo should be soft but still chewy.',
      'STEP 4 - BLEND GREEN PEPPERS: Roughly chop green bell peppers, green scotch bonnet, and 1 onion. Blend to a coarse paste - not too smooth, ayamase should have texture.',
      'STEP 5 - BLEACH THE PALM OIL: This step is essential for authentic ayamase! Heat palm oil in a pot over high heat until it becomes pale and almost colorless, about 5-7 minutes. Be careful - it will smoke. This process removes the palm oil taste.',
      'STEP 6 - FRY ONIONS: Add sliced onions to the bleached oil. Fry until dark brown, almost burnt. This adds depth of flavor to the sauce.',
      'STEP 7 - ADD PEPPER BLEND: Pour in the blended green pepper mixture. Stir well. Let it fry on medium-high heat for 20-25 minutes, stirring occasionally. The sauce should reduce and the oil should start to float.',
      'STEP 8 - ADD LOCUST BEANS: Add the locust beans (iru). This gives ayamase its distinctive fermented, savory taste. Stir and cook for 5 minutes.',
      'STEP 9 - ADD MEAT AND PONMO: Add the cooked assorted meat and ponmo to the sauce. Add some of the meat stock if the sauce is too thick. Add remaining seasoning cubes and salt to taste.',
      'STEP 10 - SIMMER: Let everything simmer together on low heat for 10-15 minutes. The flavors should meld together. Taste and adjust seasoning.',
      'STEP 11 - PREPARE EGGS (OPTIONAL): Hard-boil eggs, peel, and add to the sauce in the last 5 minutes. Some people fry the eggs first.',
      'STEP 12 - SERVE TRADITIONALLY: Wrap portions of ofada rice in banana leaves (uma) if available - this is the traditional presentation. Alternatively, serve on a plate. Spoon the ayamase sauce generously over the rice. The combination of the earthy rice and spicy, savory green sauce is unforgettable!'
    ],
    tags: ['traditional', 'flavorful', 'local-delicacy'],
  },
  {
    id: '14',
    name: 'Efo Riro with Amala',
    imageUrl: '/plates/efo-riro-amala.webp',
    calories: 590,
    macros: { protein: 35, carbs: 55, fat: 26, fiber: 9 },
    mealTime: 'dinner',
    prepTime: 55,
    ingredients: [
      '3 bunches spinach (efo tete) or kale',
      '500g assorted meat',
      '200g dry fish',
      '1/2 cup palm oil',
      '3 tablespoons locust beans (iru)',
      '3 tablespoons ground crayfish',
      '2 medium onions',
      '3-4 scotch bonnet and bell peppers (blended)',
      '3 seasoning cubes',
      '2 cups yam flour (elubo) or amala flour',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - PREPARE THE VEGETABLES: Wash spinach thoroughly in salt water to remove sand and insects. Chop roughly - not too fine. If using frozen spinach, thaw and squeeze out excess water.',
      'STEP 2 - COOK ASSORTED MEAT: Put meat in a pot with diced onion, 2 seasoning cubes, and salt. Add water and boil until very tender, 35-40 minutes.',
      'STEP 3 - PREPARE DRY FISH: Soak dry fish in warm water for 10 minutes. Clean, remove bones, and break into chunks.',
      'STEP 4 - BLEND PEPPERS: Blend scotch bonnet and bell peppers together. The bell peppers add color and reduce the heat level.',
      'STEP 5 - FRY PEPPER BLEND: Heat palm oil in a large pot. Add sliced onions and fry for 2 minutes. Pour in blended pepper and fry on medium heat for 15 minutes until oil floats on top.',
      'STEP 6 - ADD LOCUST BEANS: Add iru (locust beans) to the fried pepper. This adds an authentic, deep savory flavor. Fry together for 3 minutes.',
      'STEP 7 - ADD MEAT AND FISH: Add the cooked meat with stock and the dry fish. Add crayfish and remaining seasoning cube. Stir well.',
      'STEP 8 - SIMMER: Let the stew simmer for 10 minutes so flavors combine. Adjust salt to taste.',
      'STEP 9 - ADD VEGETABLES LAST: Add chopped spinach to the pot. Stir to combine with the stew. Cook for only 3-5 minutes - you want the spinach just wilted, not overcooked. It should stay bright green.',
      'STEP 10 - PREPARE AMALA: Boil 4 cups of water. Reduce heat to medium. Gradually add yam flour while stirring vigorously with a wooden turning stick (omorogun). Keep stirring until smooth and the amala pulls away from the pot. It should be dark brown and stretchy.',
      'STEP 11 - SERVE: Mold amala into smooth balls using wet hands or a wet bowl. Serve alongside the efo riro. This Yoruba classic is rich, nutritious, and absolutely delicious!'
    ],
    tags: ['yoruba-delicacy', 'nutritious', 'traditional'],
  },
  {
    id: '15',
    name: 'Gizdodo (Gizzard & Plantain)',
    imageUrl: '/plates/gizdodo.webp',
    calories: 420,
    macros: { protein: 28, carbs: 38, fat: 18, fiber: 4 },
    mealTime: 'dinner',
    prepTime: 45,
    ingredients: [
      '500g chicken gizzards',
      '4 ripe plantains',
      '4 medium tomatoes',
      '2 red bell peppers',
      '2 scotch bonnet peppers',
      '2 medium onions',
      '1/3 cup vegetable oil',
      '2 seasoning cubes',
      '1 teaspoon thyme',
      '1 teaspoon curry powder',
      'Salt to taste'
    ],
    instructions: [
      'STEP 1 - CLEAN GIZZARDS: Wash gizzards thoroughly. Remove any yellow lining or fat. Cut each gizzard into 2-3 pieces for even cooking.',
      'STEP 2 - BOIL GIZZARDS: Put gizzards in a pot with 1 diced onion, 1 seasoning cube, thyme, curry, and salt. Add just enough water to cover. Boil for 25-30 minutes until tender. Gizzards are done when you can easily pierce with a fork.',
      'STEP 3 - FRY GIZZARDS: Once cooked, drain the gizzards (save stock for sauce). Heat 3 tablespoons oil in a pan. Fry gizzards until golden brown and slightly crispy on the outside, about 8-10 minutes. Remove and set aside.',
      'STEP 4 - PREPARE PLANTAINS: Peel ripe plantains (they should be yellow with some black spots). Cut into 1-inch diagonal slices.',
      'STEP 5 - FRY PLANTAINS: In the same pan with remaining oil, fry plantain slices until golden brown on both sides, about 3-4 minutes per side. Remove and set aside. Don\'t overcrowd the pan.',
      'STEP 6 - PREPARE SAUCE BASE: Dice tomatoes, bell peppers, and scotch bonnet. Slice remaining onion into rings.',
      'STEP 7 - MAKE THE SAUCE: In the same pan, add a little more oil if needed. Add onion rings and sauté for 2 minutes. Add diced tomatoes and peppers. Cook for 8-10 minutes until soft and saucy.',
      'STEP 8 - SEASON SAUCE: Add remaining seasoning cube and salt. Add 2-3 tablespoons of the reserved gizzard stock if sauce is too thick.',
      'STEP 9 - COMBINE EVERYTHING: Add the fried gizzards to the sauce. Stir gently to coat. Then add the fried plantains. Fold carefully - you don\'t want to mash the plantains.',
      'STEP 10 - FINAL COOK: Let everything cook together for 3-4 minutes so flavors meld. Don\'t stir too much.',
      'STEP 11 - SERVE: Gizdodo is a popular Nigerian small chops dish, perfect as a main meal or party appetizer. The sweet plantain with savory, chewy gizzard in spicy sauce is absolutely addictive!'
    ],
    tags: ['party-favorite', 'small-chops', 'protein-rich'],
  },

  // ============= SNACK OPTIONS =============
  {
    id: '16',
    name: 'Suya (Grilled Spiced Meat)',
    imageUrl: '/plates/suya.webp',
    calories: 280,
    macros: { protein: 28, carbs: 8, fat: 16, fiber: 2 },
    mealTime: 'snack',
    prepTime: 35,
    ingredients: [
      '500g beef (preferably sirloin or flank)',
      '4 tablespoons yaji (suya spice)',
      '2 tablespoons groundnut oil',
      '1 large onion (sliced into rings)',
      '2 tomatoes (sliced)',
      '1/2 cabbage (shredded)',
      'Wooden skewers (soaked in water)'
    ],
    instructions: [
      'STEP 1 - SLICE THE MEAT: Cut beef into very thin, long strips about 1/4 inch thick. The thinner the better for authentic suya - it allows the spice to penetrate and cooks quickly.',
      'STEP 2 - PREPARE YAJI SPICE: If making from scratch, mix ground groundnuts (kuli kuli), ground ginger, garlic powder, paprika, cayenne pepper, onion powder, and seasoning cube. Store-bought yaji works perfectly too.',
      'STEP 3 - MARINATE THE MEAT: Put meat strips in a bowl. Add half the yaji spice and groundnut oil. Mix thoroughly so every piece is coated. Let marinate for at least 30 minutes (overnight in fridge is best).',
      'STEP 4 - SOAK SKEWERS: If using wooden skewers, soak them in water for 30 minutes. This prevents them from burning during grilling.',
      'STEP 5 - THREAD ONTO SKEWERS: Thread the meat strips onto skewers in a wavy pattern. Don\'t pack too tightly - allow some space for heat to circulate.',
      'STEP 6 - PREPARE GRILL: Heat your grill, charcoal, or oven broiler to high heat. For authentic smoky flavor, charcoal grill is best.',
      'STEP 7 - GRILL THE SUYA: Place skewers on the grill. Cook for 3-4 minutes per side. The meat should char slightly on the edges but stay juicy inside. Brush with more oil if meat looks dry.',
      'STEP 8 - APPLY SECOND COATING: About halfway through cooking, brush meat with oil and sprinkle generously with remaining yaji spice. This creates that crusty, spicy coating.',
      'STEP 9 - REST BRIEFLY: Remove from heat and let rest for 2 minutes. This allows juices to redistribute.',
      'STEP 10 - SERVE: Serve hot suya with sliced onion rings, tomato slices, and shredded cabbage on newspaper (traditional) or a plate. Sprinkle extra yaji on top if you like it spicy. Suya is Nigeria\'s most beloved street food!'
    ],
    tags: ['street-food', 'high-protein', 'keto-friendly'],
  },
  {
    id: '17',
    name: 'Moi Moi (Steamed Bean Pudding)',
    imageUrl: '/plates/moi-moi.webp',
    calories: 220,
    macros: { protein: 12, carbs: 24, fat: 8, fiber: 6 },
    mealTime: 'snack',
    prepTime: 75,
    ingredients: [
      '2 cups black-eyed beans',
      '1/3 cup palm oil',
      '2 medium onions',
      '3 scotch bonnet peppers',
      '3 tablespoons crayfish (ground)',
      '3 boiled eggs (cut into pieces)',
      '2 seasoning cubes',
      '1 teaspoon salt',
      'Moi moi leaves (uma) or aluminum foil'
    ],
    instructions: [
      'STEP 1 - SOAK AND PEEL BEANS: Pour beans into a large bowl and soak in water for 4-6 hours or overnight. After soaking, rub beans between your palms to remove the skin. Rinse multiple times until skins are removed.',
      'STEP 2 - BLEND THE BEANS: Put peeled beans in a blender. Add 1 onion (roughly chopped), scotch bonnet peppers, and about 1/2 cup water. Blend until completely smooth - this is crucial! The batter should be like a thick, smooth paste with no grainy bits.',
      'STEP 3 - CHECK CONSISTENCY: The batter should coat the back of a spoon but drop slowly. If too thick, add a little water. If too thin, it will be heavy after cooking.',
      'STEP 4 - SEASON THE BATTER: Transfer to a large bowl. Add palm oil, ground crayfish, crumbled seasoning cubes, and salt. Mix thoroughly.',
      'STEP 5 - WHIP THE BATTER: Using a wooden spoon or mixer, whip the batter in one direction for 3-4 minutes. This incorporates air and makes lighter moi moi.',
      'STEP 6 - TASTE AND ADJUST: Take a tiny taste (yes, raw!) to check seasoning. It should be well-seasoned as the flavor won\'t intensify much during cooking.',
      'STEP 7 - PREPARE CONTAINERS: If using leaves, wash and cut into circles. Make cone shapes and secure. If using foil, cut squares and shape into cups. You can also use small bowls or ramekins.',
      'STEP 8 - FILL CONTAINERS: Pour batter into containers, filling about 2/3 full (it expands). Add a piece of boiled egg into each one, pushing it slightly into the batter.',
      'STEP 9 - PREPARE STEAMER: Put a rack or bunch of leaves at the bottom of a large pot. Add water up to the rack level. Bring to a boil.',
      'STEP 10 - STEAM MOI MOI: Arrange filled containers in the pot, standing upright. Cover tightly with foil, then the pot lid. Steam on medium heat for 45-60 minutes. Check water level periodically - add more if needed.',
      'STEP 11 - CHECK DONENESS: Moi moi is done when a toothpick inserted comes out clean and the top is firm to touch. It will also pull away slightly from the container.',
      'STEP 12 - SERVE: Let cool for 5 minutes before unwrapping. Serve warm as a snack, side dish, or even breakfast. The soft, savory pudding is packed with protein!'
    ],
    tags: ['vegetarian', 'protein-rich', 'traditional'],
  },
  {
    id: '18',
    name: 'Chin Chin',
    imageUrl: '/plates/chin-chin.webp',
    calories: 180,
    macros: { protein: 4, carbs: 28, fat: 8, fiber: 1 },
    mealTime: 'snack',
    prepTime: 50,
    ingredients: [
      '4 cups all-purpose flour',
      '1/2 cup sugar',
      '1/4 cup butter (room temperature)',
      '2 large eggs',
      '1/2 cup evaporated milk',
      '1/2 teaspoon nutmeg',
      '1/2 teaspoon baking powder',
      '1/4 teaspoon salt',
      '3 cups vegetable oil for frying'
    ],
    instructions: [
      'STEP 1 - MIX DRY INGREDIENTS: In a large bowl, combine flour, sugar, nutmeg, baking powder, and salt. Mix well with a whisk or fork.',
      'STEP 2 - ADD BUTTER: Cut butter into small cubes. Add to the flour mixture. Use your fingers to rub the butter into the flour until it looks like coarse breadcrumbs.',
      'STEP 3 - ADD WET INGREDIENTS: In a small bowl, beat eggs and mix with evaporated milk. Make a well in the center of the flour mixture. Pour in the egg-milk mixture.',
      'STEP 4 - FORM DOUGH: Mix with a wooden spoon first, then use your hands to bring the dough together. Knead for 3-4 minutes until smooth. The dough should be firm but not too stiff. Add a tiny bit more milk if too dry.',
      'STEP 5 - REST THE DOUGH: Cover dough with a clean cloth or plastic wrap. Let it rest for 10 minutes. This makes it easier to roll.',
      'STEP 6 - ROLL OUT: Divide dough into portions for easier handling. On a floured surface, roll each portion to about 1/4 inch thickness. Not too thin or they\'ll burn quickly.',
      'STEP 7 - CUT INTO PIECES: Using a knife or pizza cutter, cut the dough into thin strips, then cut across to make small rectangles or squares. Traditional chin chin is quite small - about 1/2 inch pieces. You can also cut into longer strips for "chin chin sticks".',
      'STEP 8 - HEAT OIL: Pour oil into a deep frying pan or pot - about 2-3 inches deep. Heat over medium heat. Test with a small piece of dough - it should sizzle and float when oil is ready. Don\'t let oil smoke!',
      'STEP 9 - FRY IN BATCHES: Add chin chin pieces in batches - don\'t overcrowd. Fry while stirring gently until golden brown all over, about 3-5 minutes. They should be crunchy, not soft.',
      'STEP 10 - DRAIN: Remove with a slotted spoon and drain on paper towels. Continue with remaining dough.',
      'STEP 11 - COOL AND STORE: Let cool completely before storing. Chin chin stays crunchy for weeks in an airtight container. This Nigerian snack is perfect for parties, gifts, or everyday munching!'
    ],
    tags: ['snack', 'party-favorite', 'sweet'],
  },
  {
    id: '19',
    name: 'Puff Puff (Nigerian Donuts)',
    imageUrl: '/plates/puff-puff.webp',
    calories: 150,
    macros: { protein: 3, carbs: 22, fat: 6, fiber: 1 },
    mealTime: 'snack',
    prepTime: 45,
    ingredients: [
      '2 cups all-purpose flour',
      '1/2 cup sugar',
      '1 teaspoon instant yeast',
      '1/2 teaspoon nutmeg',
      '1/4 teaspoon salt',
      '1 cup warm water',
      '2 cups vegetable oil for frying'
    ],
    instructions: [
      'STEP 1 - ACTIVATE YEAST: In a small bowl, mix warm water (not hot - about body temperature) with 1 tablespoon of the sugar. Sprinkle yeast on top. Let sit for 5-10 minutes until it becomes frothy. If it doesn\'t foam, your yeast is dead - get fresh yeast.',
      'STEP 2 - MIX DRY INGREDIENTS: In a large bowl, combine flour, remaining sugar, nutmeg, and salt.',
      'STEP 3 - MAKE BATTER: Pour the activated yeast mixture into the dry ingredients. Mix well with a wooden spoon. The batter should be thick but not stiff - it should drop slowly from the spoon.',
      'STEP 4 - ADJUST CONSISTENCY: If too thick, add a little more warm water, one tablespoon at a time. If too thin, add a bit more flour. The perfect puff puff batter is key!',
      'STEP 5 - LET IT RISE: Cover the bowl with a clean cloth or plastic wrap. Place in a warm spot (near a stove or in sunlight). Let rise for 45 minutes to 1 hour until doubled in size. Don\'t skip this step - rising makes puff puff fluffy!',
      'STEP 6 - HEAT OIL: After rising, heat oil in a deep pot over medium heat. The oil should be about 3 inches deep. Test temperature by dropping a tiny bit of batter - it should sizzle and rise immediately.',
      'STEP 7 - SHAPE AND FRY: Here\'s the technique: Wet your hands. Scoop batter with your fingers, squeeze through your thumb and forefinger to form a ball, and drop into oil. OR use two wet spoons to scoop and drop. Work quickly!',
      'STEP 8 - FRY UNTIL GOLDEN: Fry 4-6 puff puffs at a time. They will flip themselves when one side is done, but help them along with a spoon. Fry for 2-3 minutes per side until deep golden brown all over.',
      'STEP 9 - DRAIN: Remove with a slotted spoon and drain on paper towels.',
      'STEP 10 - SERVE: Puff puff is best served warm! Eat plain or roll in powdered sugar. You can also drizzle with chocolate sauce or serve with a dipping sauce. This is Nigeria\'s most popular street snack!'
    ],
    tags: ['street-food', 'sweet', 'snack'],
  },
  {
    id: '20',
    name: 'Kilishi (Dried Spiced Meat)',
    imageUrl: '/plates/kilishi.webp',
    calories: 160,
    macros: { protein: 24, carbs: 6, fat: 5, fiber: 1 },
    mealTime: 'snack',
    prepTime: 180,
    ingredients: [
      '500g lean beef',
      '4 tablespoons groundnut paste (or peanut butter)',
      '2 tablespoons ground ginger',
      '1 tablespoon ground garlic',
      '2 tablespoons ground cayenne pepper',
      '1 tablespoon ground cloves',
      '2 seasoning cubes (crushed)',
      '1 teaspoon salt',
      '1/2 cup water'
    ],
    instructions: [
      'STEP 1 - SELECT AND SLICE MEAT: Choose very lean beef with minimal fat. Slice into very thin sheets, about 1/8 inch thick. This requires a sharp knife. The meat should be almost paper-thin.',
      'STEP 2 - DRY THE MEAT: Traditional method: Lay meat slices on a wire rack in direct sunlight for 3-4 hours. Modern method: Use your oven at the lowest setting (about 70°C/160°F) with the door slightly open for 2-3 hours. Meat should be dry but still pliable.',
      'STEP 3 - MAKE THE SPICE PASTE: While meat is drying, prepare the laushi (spice paste). Mix groundnut paste with ground ginger, garlic, cayenne pepper, cloves, crushed seasoning cubes, and salt. Add water gradually to make a thick, spreadable paste.',
      'STEP 4 - ROAST THE PASTE: Heat a dry pan over low heat. Add the spice paste and roast for 5-10 minutes, stirring constantly. This cooks out the raw taste and intensifies flavors. Let cool slightly.',
      'STEP 5 - COAT THE MEAT: Spread the spice paste generously on both sides of each dried meat slice. Make sure every piece is well coated. The paste should be visible on the meat.',
      'STEP 6 - DRY AGAIN: Place coated meat slices back on the rack. Dry again for 2-3 hours in sun or 1-2 hours in low oven. This sets the coating.',
      'STEP 7 - FINAL ROAST: For the last step, either grill over charcoal or broil in the oven for 2-3 minutes per side. Watch carefully - the groundnut coating can burn quickly! You want it slightly charred but not burnt.',
      'STEP 8 - COOL COMPLETELY: Let kilishi cool completely on a rack. It will become crispy as it cools.',
      'STEP 9 - STORE: Store in an airtight container at room temperature. Kilishi can last for weeks without refrigeration - it\'s a traditional preserved food!',
      'STEP 10 - SERVE: This Northern Nigerian delicacy is like Nigerian beef jerky but better! Eat as a snack, crumble over salads, or enjoy with drinks. The spicy, nutty, savory flavor is unique and addictive!'
    ],
    tags: ['northern-delicacy', 'high-protein', 'preserved'],
  }
];

// Shuffle array using Fisher-Yates algorithm
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Get actual day name from date
const getDayName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { weekday: 'long' });
};

export const generateWeeklyPlan = (preferences: UserPreferences): WeeklyPlan => {
  // Shuffle all meal categories to ensure variety
  const breakfastMeals = shuffleArray(sampleMeals.filter(m => m.mealTime === 'breakfast'));
  const lunchMeals = shuffleArray(sampleMeals.filter(m => m.mealTime === 'lunch'));
  const dinnerMeals = shuffleArray(sampleMeals.filter(m => m.mealTime === 'dinner'));
  const snackMeals = shuffleArray(sampleMeals.filter(m => m.mealTime === 'snack'));

  // Track used meal IDs to prevent any repetition
  const usedMealIds = new Set<string>();

  const getUniqueMeal = (meals: Meal[]): Meal => {
    for (const meal of meals) {
      if (!usedMealIds.has(meal.id)) {
        usedMealIds.add(meal.id);
        return meal;
      }
    }
    // If all meals used, reshuffle and pick first (shouldn't happen with enough meals)
    const reshuffled = shuffleArray(meals);
    usedMealIds.add(reshuffled[0].id);
    return reshuffled[0];
  };

  const days: DayPlan[] = Array.from({ length: 7 }, (_, index) => {
    const dayMeals: Meal[] = [];
    const mealsPerDay = preferences.mealsPerDay;
    
    // Get the actual date for this day
    const dayDate = new Date();
    dayDate.setDate(dayDate.getDate() + index);
    const actualDayName = getDayName(dayDate);
    
    // Add breakfast (unique)
    if (mealsPerDay >= 2) {
      dayMeals.push(getUniqueMeal(breakfastMeals));
    }
    
    // Add lunch (unique)
    dayMeals.push(getUniqueMeal(lunchMeals));
    
    // Add dinner (unique)
    dayMeals.push(getUniqueMeal(dinnerMeals));
    
    // Add snack if 4+ meals (unique)
    if (mealsPerDay >= 4) {
      dayMeals.push(getUniqueMeal(snackMeals));
    }
    
    const totalCalories = dayMeals.reduce((sum, meal) => sum + meal.calories, 0);
    const totalMacros = dayMeals.reduce(
      (acc, meal) => ({
        protein: acc.protein + meal.macros.protein,
        carbs: acc.carbs + meal.macros.carbs,
        fat: acc.fat + meal.macros.fat,
        fiber: acc.fiber + meal.macros.fiber,
      }),
      { protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
    
    return {
      date: dayDate.toISOString().split('T')[0],
      dayName: actualDayName,
      meals: dayMeals,
      totalCalories,
      totalMacros,
    };
  });
  
  const today = new Date();
  return {
    id: crypto.randomUUID(),
    name: `Week of ${today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`,
    createdAt: today.toISOString(),
    days,
    preferences,
  };
};

export const generateGroceryList = (plan: WeeklyPlan): GroceryItem[] => {
  const ingredientMap = new Map<string, { count: number; category: string }>();
  
  const categories: Record<string, string> = {
    'rice': 'Grains & Starches',
    'yam': 'Grains & Starches',
    'plantain': 'Grains & Starches',
    'beans': 'Grains & Starches',
    'flour': 'Grains & Starches',
    'amala': 'Grains & Starches',
    'garri': 'Grains & Starches',
    'fufu': 'Grains & Starches',
    'starch': 'Grains & Starches',
    'cocoyam': 'Grains & Starches',
    'chicken': 'Protein',
    'beef': 'Protein',
    'meat': 'Protein',
    'fish': 'Protein',
    'catfish': 'Protein',
    'stockfish': 'Protein',
    'egg': 'Protein',
    'ponmo': 'Protein',
    'crayfish': 'Protein',
    'gizzard': 'Protein',
    'periwinkle': 'Protein',
    'tomato': 'Fresh Produce',
    'onion': 'Fresh Produce',
    'pepper': 'Fresh Produce',
    'spinach': 'Fresh Produce',
    'cabbage': 'Fresh Produce',
    'scent leaves': 'Fresh Produce',
    'ugu': 'Fresh Produce',
    'oha': 'Fresh Produce',
    'water leaves': 'Fresh Produce',
    'bitter leaf': 'Fresh Produce',
    'palm oil': 'Oils & Condiments',
    'vegetable oil': 'Oils & Condiments',
    'groundnut': 'Oils & Condiments',
    'egusi': 'Seeds & Spices',
    'locust beans': 'Seeds & Spices',
    'yaji': 'Seeds & Spices',
    'thyme': 'Seeds & Spices',
    'curry': 'Seeds & Spices',
    'nutmeg': 'Seeds & Spices',
    'seasoning': 'Seeds & Spices',
    'dawadawa': 'Seeds & Spices',
    'ogiri': 'Seeds & Spices',
    'kuka': 'Seeds & Spices',
    'banga': 'Seeds & Spices',
  };
  
  plan.days.forEach(day => {
    day.meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const key = ingredient.toLowerCase();
        const existing = ingredientMap.get(key);
        
        let category = 'Other';
        for (const [keyword, cat] of Object.entries(categories)) {
          if (key.includes(keyword)) {
            category = cat;
            break;
          }
        }
        
        if (existing) {
          ingredientMap.set(key, { ...existing, count: existing.count + 1 });
        } else {
          ingredientMap.set(key, { count: 1, category });
        }
      });
    });
  });
  
  return Array.from(ingredientMap.entries()).map(([name, data]) => ({
    id: crypto.randomUUID(),
    name: name.charAt(0).toUpperCase() + name.slice(1),
    quantity: data.count > 1 ? `${data.count}x` : '1x',
    category: data.category,
    checked: false,
  }));
};

export { sampleMeals };
