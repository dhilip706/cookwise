import pizza from "@/assets/recipe-pizza.jpg";
import bowl from "@/assets/recipe-bowl.jpg";
import dessert from "@/assets/recipe-dessert.jpg";
import salmon from "@/assets/recipe-salmon.jpg";
import pancakes from "@/assets/recipe-pancakes.jpg";
import ramen from "@/assets/recipe-ramen.jpg";

export type Recipe = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  image: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Dessert" | "Vegetarian";
  difficulty: "Easy" | "Medium" | "Hard";
  time: number; // minutes
  rating: number;
  reviews: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: { name: string; qty: string }[];
  steps: string[];
  tags: string[];
  trending?: boolean;
};

export const recipes: Recipe[] = [
  {
    id: "r1", slug: "saffron-butter-curry",
    title: "Saffron Butter Curry",
    tagline: "Velvety, fragrant, deeply spiced.",
    image: "/hero",
    category: "Dinner", difficulty: "Medium", time: 45,
    rating: 4.9, reviews: 1284, calories: 520, protein: 32, carbs: 28, fat: 30,
    ingredients: [
      { name: "Chicken thighs", qty: "600g" },
      { name: "Saffron threads", qty: "1 pinch" },
      { name: "Heavy cream", qty: "200ml" },
      { name: "Tomato puree", qty: "150g" },
      { name: "Garam masala", qty: "1 tbsp" },
      { name: "Garlic", qty: "4 cloves" },
      { name: "Ginger", qty: "1 tbsp" },
      { name: "Butter", qty: "50g" },
    ],
    steps: [
      "Marinate chicken in yogurt, ginger-garlic paste and garam masala for 30 min.",
      "Sear in butter until golden. Set aside.",
      "Simmer tomato puree with spices for 10 min.",
      "Add cream and saffron, stir gently.",
      "Return chicken to pan, simmer 15 min, finish with butter.",
    ],
    tags: ["spicy", "creamy", "indian"], trending: true,
  },
  {
    id: "r2", slug: "neapolitan-margherita",
    title: "Neapolitan Margherita",
    tagline: "Charred crust, molten mozzarella.",
    image: pizza, category: "Dinner", difficulty: "Hard", time: 90,
    rating: 4.8, reviews: 932, calories: 690, protein: 24, carbs: 78, fat: 28,
    ingredients: [
      { name: "00 Flour", qty: "500g" },
      { name: "San Marzano tomatoes", qty: "400g" },
      { name: "Fresh mozzarella", qty: "250g" },
      { name: "Basil leaves", qty: "12" },
      { name: "Olive oil", qty: "30ml" },
      { name: "Sea salt", qty: "to taste" },
    ],
    steps: [
      "Mix flour, water, salt and yeast. Knead 10 min.",
      "Cold-ferment dough 24 hours.",
      "Stretch into 30cm round, top with tomato and torn mozzarella.",
      "Bake on stone at 280°C for 6 minutes.",
      "Finish with basil and oil.",
    ],
    tags: ["italian", "vegetarian"], trending: true,
  },
  {
    id: "r3", slug: "harvest-buddha-bowl",
    title: "Harvest Buddha Bowl",
    tagline: "Bright, balanced, plant-forward.",
    image: bowl, category: "Vegetarian", difficulty: "Easy", time: 25,
    rating: 4.7, reviews: 612, calories: 410, protein: 14, carbs: 52, fat: 18,
    ingredients: [
      { name: "Quinoa", qty: "1 cup" },
      { name: "Avocado", qty: "1" },
      { name: "Pomegranate seeds", qty: "1/2 cup" },
      { name: "Roasted sweet potato", qty: "200g" },
      { name: "Tahini", qty: "2 tbsp" },
      { name: "Lemon", qty: "1" },
    ],
    steps: [
      "Cook quinoa in vegetable stock.",
      "Roast sweet potato with paprika at 200°C for 20 min.",
      "Whisk tahini with lemon, garlic and water.",
      "Assemble bowl, top with avocado and pomegranate.",
    ],
    tags: ["vegan", "healthy", "bowl"],
  },
  {
    id: "r4", slug: "molten-chocolate-cake",
    title: "Molten Chocolate Cake",
    tagline: "A liquid heart of dark chocolate.",
    image: dessert, category: "Dessert", difficulty: "Medium", time: 35,
    rating: 4.95, reviews: 2104, calories: 620, protein: 8, carbs: 58, fat: 38,
    ingredients: [
      { name: "Dark chocolate 70%", qty: "200g" },
      { name: "Butter", qty: "100g" },
      { name: "Eggs", qty: "4" },
      { name: "Sugar", qty: "80g" },
      { name: "Flour", qty: "60g" },
      { name: "Raspberries", qty: "for garnish" },
    ],
    steps: [
      "Melt chocolate with butter.",
      "Whisk eggs and sugar until pale.",
      "Fold chocolate into eggs, then flour.",
      "Bake at 200°C for 10 minutes — centers must stay liquid.",
      "Invert onto plate and serve immediately.",
    ],
    tags: ["chocolate", "indulgent"], trending: true,
  },
  {
    id: "r5", slug: "herb-butter-salmon",
    title: "Herb Butter Salmon",
    tagline: "Crisp skin, melting interior.",
    image: salmon, category: "Dinner", difficulty: "Easy", time: 20,
    rating: 4.85, reviews: 874, calories: 480, protein: 38, carbs: 6, fat: 32,
    ingredients: [
      { name: "Salmon fillet", qty: "2 x 200g" },
      { name: "Butter", qty: "60g" },
      { name: "Garlic", qty: "3 cloves" },
      { name: "Fresh dill", qty: "1 tbsp" },
      { name: "Lemon", qty: "1" },
      { name: "Asparagus", qty: "1 bunch" },
    ],
    steps: [
      "Pat salmon dry, season generously.",
      "Sear skin-side down in hot pan for 4 min.",
      "Flip, add butter, garlic, dill. Baste 2 min.",
      "Blanch asparagus, finish in pan butter.",
      "Plate with lemon wedges.",
    ],
    tags: ["pescatarian", "quick", "low-carb"],
  },
  {
    id: "r6", slug: "berry-pancake-stack",
    title: "Berry Pancake Stack",
    tagline: "Cloud-soft, maple-drenched.",
    image: pancakes, category: "Breakfast", difficulty: "Easy", time: 20,
    rating: 4.6, reviews: 1456, calories: 540, protein: 12, carbs: 78, fat: 18,
    ingredients: [
      { name: "Flour", qty: "200g" },
      { name: "Milk", qty: "250ml" },
      { name: "Eggs", qty: "2" },
      { name: "Maple syrup", qty: "to taste" },
      { name: "Mixed berries", qty: "200g" },
      { name: "Butter", qty: "40g" },
    ],
    steps: [
      "Whisk dry ingredients. Add milk and eggs.",
      "Rest batter 10 min.",
      "Cook small ladles on medium heat until bubbles form.",
      "Stack with berries and butter, drown in maple.",
    ],
    tags: ["breakfast", "sweet"],
  },
  {
    id: "r7", slug: "tonkotsu-ramen",
    title: "Tonkotsu Ramen",
    tagline: "Cloudy broth, hours of patience.",
    image: ramen, category: "Lunch", difficulty: "Hard", time: 180,
    rating: 4.92, reviews: 1098, calories: 720, protein: 38, carbs: 68, fat: 30,
    ingredients: [
      { name: "Pork bones", qty: "1.5kg" },
      { name: "Ramen noodles", qty: "200g" },
      { name: "Chashu pork", qty: "150g" },
      { name: "Soft-boiled egg", qty: "2" },
      { name: "Nori", qty: "2 sheets" },
      { name: "Scallions", qty: "1 bunch" },
    ],
    steps: [
      "Simmer pork bones for 8 hours until milky.",
      "Strain broth, season with tare.",
      "Boil noodles 90 seconds.",
      "Assemble in bowl, top with chashu, egg, nori and scallions.",
    ],
    tags: ["japanese", "comfort"], trending: true,
  },
];

import hero from "@/assets/hero-dish.jpg";
recipes[0].image = hero;

export const categories = [
  { name: "Breakfast", icon: "☕" },
  { name: "Lunch", icon: "🥗" },
  { name: "Dinner", icon: "🍝" },
  { name: "Dessert", icon: "🍰" },
  { name: "Vegetarian", icon: "🌿" },
];

export const getRecipeBySlug = (slug: string) => recipes.find(r => r.slug === slug);
