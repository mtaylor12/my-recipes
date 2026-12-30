/**
 * recipes.js — Add all your recipes here.
 *
 * Each recipe is an object in the RECIPES array.
 * Fields:
 *   id        — unique slug, used in the URL (no spaces, use hyphens)
 *   title     — recipe name
 *   tags      — array of tag strings (lowercase, use hyphens for spaces)
 *   time      — e.g. "30 mins", "1 hour"
 *   serves    — e.g. "4", "2–3"
 *   intro     — one or two sentences about the recipe (optional)
 *   ingredients — array of strings
 *   steps     — array of strings (each step is one item)
 *   notes     — optional extra tips string
 */

const RECIPES = [



  
    {
    id: "harty-har-stew",
    title: "Harty Har Stew",
    tags: ["meal"],
    time: "2 hours",
    serves: "2",
    intro: "Uses the gluten free Pioneer brown gravy, which does have beef bouillon.",
    ingredients: [
      "1 can of sliced potatoes",
      "1 can of sliced carrots",
      "1 can of peas",
      "30 calories of fresh chopped onions",
      "1/2 tsp of chicken bouillon",
      "1/2 package of Pioneer gluten free brown gravy"
    ],
    steps: [
      "Save the juice from the potatoes, and if needed, some of the carrot juice.",
      "Pour all of the can of peas (juice included) into the cooker.",
      "Put all of the potatoes and carrots into the cooker.",
      "Put 1/2 tsp of chicken bouillon.",
      "Cook for at least 1 hour on high or longer on low, and about 30 minutes before serving, mix the 1/2 package of gravy with the saved juice, mix well, and pour into cooker."
    ],
    notes: "255 each"
  },

   {
    id: "banana-ketchup",
    title: "Banana Ketchup",
    tags: ["condiment"],
    time: "1 hour",
    serves: "many",
    intro: "Homemade version of banana ketchup.",
    ingredients: [
      "3 bananas",
      "1.5+ peppers, preferably yellow, red, or orange",
      "1 1/2 tsp garlic powder",
      "2 tsp of salt",
      "1/4 tsp cayenne",
      "1/2 tsp onion powder",
      "1 tsp of paprika",
      "1 tsp of citric acid",
      "1 tsp annatto powder",
      "1/2 cup water (or more)",
      "1/2 cup of vinegar",
      "red food coloring if wanted"
    ],
    steps: [
      "Microwave 1/2 cup of water until hot, then add and mix in annatto powder",
      "Chop bananas and peppers",
      "Place all ingredients, except food coloring, in a sauce pan and bring to simmer 10-15 minutes until peppers are soft.",
      "Blend in blender once cooler until soft",
      "Add food coloring, if wanted, to desired redness."
    ],
    notes: "Around 16 calories per tbsp"
  },
  
{
	id: "mac-and-cheese-casserole",
	title: "Mac & Cheese Casserole",
	tags: ["high calorie", "meal"],
	time: "1.5 hours",
	serves: "2",
	intro: "Modified for lower calories.",
	ingredients: [
		"1 1/4 cup of gluten free macaroni ~ 1000 cal.",
		"8 slices of Velveeta cheese ~ 560 cal.",
		"2 tbsp butter ~ 100 cal.",
		"salt",
		"1 can corn ~ 310 cal "
	],
	steps: [
		"Cook macaroni to done but still very hard and chewey.",
		"Heat butter and add macaroni & cheese",
		"After several minutes add the corn and salt WELL.",
		"Put in casserole dish and bake at 400 for 20 minutes."
	],
	notes: "About 985 calories each."
	},
  
  {
	id: "original-mac-and-cheese-casserole",
	title: "Chris and Larry's Mac & Cheese Casserole",
	tags: ["high calorie", "meal"],
	time: "1.5 hours",
	serves: "2",
	intro: "Original high calorie version.",
	ingredients: [
		"1 cup of macaroni",
		"1 stick of butter",
		"1 can of cream corn",
		"1 can of whole kernel corn",
    "About a cup of Velveeta cheese"
	],
	steps: [
		"Put macaroni (uncooked!) and both corn cans in a dish and stir well",
		"Slice butter and put on top",
		"Slice cheese in about 1/4 inch thick slices, enough to cover the top",
		"Cover with foil and bake for 30 minutes at 350 degrees",
    "Uncover, stir and bake (uncovered) for 30 minutes or until pasta is done to desired consistency",
    "Stir well, cool 5 minutes and serve."
	],
	notes: "Calories are 1031 per person."
	},
  {
    id: "gluten-free-bread",
    title: "Gluten Free Bread",
    tags: ["bread"],
    time: "1.5 hours",
    serves: "many",
    intro: "Gluten free sliced bread.",
    ingredients: [
      "3 cups of gluten free flour",
      "1 tbsp instant yeast",
      "2 tbsp sugar",
      "1/2 cup instant milk powder",
      "2 tbsp instant potato flakes",
      "1 egg (put in warm/hot water before adding)",
      "1 3/4 cup of water (slightly warmer than room temp) - add a little more if dry",
      "1 tbsp butter, softened (2 becomes more moist, if wanted)",
      "1 1/2 tsp psyllium husk powder"
    ],
    steps: [
      "---REGULAR OVEN---",
      "Place bread in oven on warm for 25 minutes to double it's size",
      "After 25 minutes, switch to 350 degrees, and bake for 45-50 minutes",
      "---TOASTER OVEN---",
      "If using small oven, to double size at first, place on warm for 20 minutes",
      "If using small oven, 400 degrees for 45 minutes, 20 minutes of it on broil, 25 on bake",
      "CONTINUE BELOW",
      "Invert onto cooling rack and cool completely before slicing",
      "Best fresh or slice and place in freezer ziploc removing all air, put in toaster or microwave to eat."
    ],
    notes: "Around 1802 total, if 20 slices at 3/4 inch thick - about 90 cal. a slice"
  },

  {
    id: "gluten-free-chocolate-chip-cookies",
    title: "Gluten Free Chocolate Chip Cookies",
    tags: ["dessert"],
    time: "30 minutes",
    serves: "It makes about 15-16 cookies",
    intro: "Gluten free chocolate chip cookies.",
    ingredients: [
      "1 cup of flour",
      "1/4 tsp of salt",
      "2 tsp vanilla flavoring",
      "1 egg",
      "1 1/2 tbsp softened butter",
      "3/4 cup of brown sugar",
      "6 servings of chocolate chips, at 70 cal. each ~ 420 calories",
      "2 tbsp of milk powder (what 1/2 cup of milk would be) ~ 40 cal."
    ],
    steps: [
      "Mix dry ingredients first, then liquid ones.",
      "Do not add water unless needed - if needed, start with 2 tbsp cold water",
      "Should be soft and squishy, like thick pancake batter.",
      "Spoon onto parchment paper preferably or cookie sheet with 1.5 tbsp scoop.",
      "Do not add water unless necessary",
      "Bake in oven for 10-12 minutes at 350 degrees"
    ],
    notes: "Around 1536 total calories, or 768 if split for 2 people)"
  },

  {
    id: "oatmeal-raisin-pb-cookies",
    title: "Oatmeal Raisin PB Cookies",
    tags: ["dessert"],
    time: "30 minutes",
    serves: "around 18 cookies",
    intro: "Yummy oatmeal raisin cookies, gluten free!",
    ingredients: [
      "1/2 cup sugar",
      "1/2 cup peanut butter",
      "1 egg",
      "1/2 cup raisins",
      "1 cup gluten free oats"
    ],
    steps: [
      "Preheat oven to 350 degrees",
      "Bake for 10-12 minutes",
      "Spoon them on cookie sheet with 1.5 tablespoon scoop."
    ],
    notes: "These do not need to be flattened - total calories of mix around 1690, if 18 cookies 94 cal. each. ALSO - for fluffier and lower calorie cookies, change the 1/2 cup of peanut butter to 1/4 cup of peanut butter and 1/4 cup of applesauce. Total calories will be 1353, or 677 each."
  },

  {
    id: "peanut-butter-cookies",
    title: "Peanut Butter Cookies",
    tags: ["dessert"],
    time: "30 minutes",
    serves: "2 or more people",
    intro: "Gooey peanut butter cookies, 3 ingredients!",
    ingredients: [
      "1 cup of sugar",
      "1 cup of peanut butter",
      "2 eggs"
    ],
    steps: [
      "Preheat oven to 350 degrees",
      "For small oven add 5 minutes and also rotate tray in the middle of baking",
      "Spoon them on cookie sheet with 1.5 tablespoon scoop",
      "Cook 10 to 12 minutes, check with toothpick"
    ],
    notes: "Around 2300 total for full batch, 1150 for half batch, 96 calories per cookie"
  },
  {
    id: "peanut-butter-fluffy-cookies",
    title: "Peanut Butter Fluffy Cookies",
    tags: ["dessert"],
    time: "30 minutes",
    serves: "Two or more people",
    intro: "Peanut butter cookie with a fluffy cake like consistency.",
    ingredients: [
      "1 cup sugar",
      "1 cup peanut butter",
      "1 cup gluten free flour",
      "1/2 cup of water",
      "4 tsp baking powder",
      "1 tsp vanilla",
      "2 eggs"
    ],
    steps: [
 "Preheat oven to 350 degrees",
      "For small oven add 5 minutes and also rotate tray in the middle of baking",
      "Spoon them on cookie sheet with 1.5 tablespoon scoop",
      "Cook 10 to 12 minutes, check with toothpick"
    ],
    notes: "Approximately 2740 calories for whole batch"
  },
  { 
    id: "Mami's-Corn-Cake",
    title: "Mami's Corn Cake",
    tags: ["Meal"],
    time: "1.5 hours",
    serves: "Makes a 9x13 pan of cake",
    intro: "Delicious sweet and thick corn cake.",
    ingredients: [
      "1 cup of corn on the cob OR canned corn",
      "1 cream style corn can",
      "1 cup of Arina PAN",
      "1/2 cup of sugar",
      "1/2 a stick of butter or margarine",
      "3 eggs",
      "1 cup of milk"
      
    ],
    steps: [
      "Mix all ingredients in a blender until batter is like a pancake",
      "Spray the 9x13 pan with PAM and pour in the batter",
      "Bake at 350 degrees for about 1 hour 5 minutes, until a toothpick comes out clean",
      "It should have a little brown on top."
    ],
    notes: "Around 1900 calories for the whole cake, depends on specific ingredients."
  },

  {
    id: "pan-fried-tofu",
    title: "Pan Fried Tofu",
    tags: ["meal"],
    time: "1 hour",
    serves: "2",
    intro: "Tofu lightly fried.",
    ingredients: [
      "1 package of extra firm tofu",
      "2 tbsp of corn starch",
      "salt",
      "PAM spray",
      "2 tsp of salt",
      "Kraft Sweet and Sour sauce",
      "Great Value Sweet Chili sauce"
      
    ],
    steps: [
      "Open the tofu, and press it between plates for about 20-30 minutes",
      "Cut it horizontally, then cut into about 1 inch squares",
      "Put the corn starch into a very small bowl.",
      "Heat the skillet to a low-medium heat",
      "Once ready to start cooking, spray with PAM and a little salt right ont he pan",
      "Dip each piece into the corn starch, just two sides, and place on the pan",
      "Once all pieces are on the pan, let cook on Low-Medium for about 10 minutes",
      "Spray all the pieces, and then flip them over for another 10 minutes or so using thongs",
      "Once they have cooked, if time is available, flip them onto any side that is still white",
      "Usually takes about 20 minutes to finish cooking."
    ],
    notes: "Served with 225 calories of white rice, 470 per person (plus any sauce)"
  }

];


//  { 
//     id: "pan-fried-tofu",
//     title: "Pan Fried Tofu",
//     tags: ["meal"],
//     time: "1 hour",
//     serves: "2",
//     intro: "Tofu lightly fried.",
//     ingredients: [
//       "1 package of extra firm tofu",
//       "Kraft Sweet and Sour sauce",
//       "Great Value Sweet Chili sauce"
      
//     ],
//     steps: [
//       "Open the tofu, and press it between plates for about 20-30 minutes",
//       "Usually takes about 20 minutes to finish cooking."
//     ],
//     notes: "Served with 225 calories of white rice, 470 per person (plus any sauce)"
//   },
