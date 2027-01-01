(function () {
  "use strict";

  var SUPABASE_URL = "https://siorwyiacgxapqmqzaod.supabase.co";
  var SUPABASE_KEY = "sb_publishable_gaOfnznJ6Jiw5cW78QdZeA_HCkZuSJe";
  var COACH_ID = "d3bfb655-0b7f-4115-b085-326150d9c888";
  var MEALS = ["breakfast", "lunch", "dinner", "snack"];
  var MEAL_LABELS = {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    snack: "Snacks"
  };

  var FOODS = [
    { name: "Chicken breast, grilled", serving: "4 oz", cal: 187, p: 35, c: 0, f: 4, fiber: 0 },
    { name: "Chicken thigh, skinless", serving: "4 oz", cal: 236, p: 28, c: 0, f: 13, fiber: 0 },
    { name: "Turkey breast, roasted", serving: "4 oz", cal: 153, p: 34, c: 0, f: 1, fiber: 0 },
    { name: "Ground turkey, 93% lean", serving: "4 oz", cal: 170, p: 22, c: 0, f: 9, fiber: 0 },
    { name: "Lean ground beef, 93%", serving: "4 oz", cal: 170, p: 24, c: 0, f: 8, fiber: 0 },
    { name: "Sirloin steak, lean", serving: "4 oz", cal: 206, p: 31, c: 0, f: 8, fiber: 0 },
    { name: "Pork tenderloin", serving: "4 oz", cal: 163, p: 29, c: 0, f: 4, fiber: 0 },
    { name: "Salmon, baked", serving: "4 oz", cal: 233, p: 25, c: 0, f: 14, fiber: 0 },
    { name: "Cod, baked", serving: "4 oz", cal: 119, p: 26, c: 0, f: 1, fiber: 0 },
    { name: "Tilapia, baked", serving: "4 oz", cal: 145, p: 30, c: 0, f: 3, fiber: 0 },
    { name: "Shrimp, cooked", serving: "4 oz", cal: 112, p: 24, c: 0, f: 1, fiber: 0 },
    { name: "Tuna, canned in water", serving: "1 can (5 oz)", cal: 191, p: 42, c: 0, f: 1, fiber: 0 },
    { name: "Deli turkey", serving: "3 oz", cal: 90, p: 18, c: 2, f: 1, fiber: 0 },
    { name: "Deli chicken", serving: "3 oz", cal: 80, p: 16, c: 2, f: 1, fiber: 0 },
    { name: "Egg, large", serving: "1 egg", cal: 72, p: 6, c: 0.4, f: 5, fiber: 0 },
    { name: "Egg whites", serving: "1/2 cup", cal: 63, p: 13, c: 1, f: 0, fiber: 0 },
    { name: "Greek yogurt, nonfat", serving: "1 cup", cal: 133, p: 23, c: 9, f: 0.7, fiber: 0 },
    { name: "Greek yogurt, 2%", serving: "1 cup", cal: 170, p: 20, c: 8, f: 5, fiber: 0 },
    { name: "Cottage cheese, low-fat", serving: "1 cup", cal: 163, p: 28, c: 6, f: 2, fiber: 0 },
    { name: "Cottage cheese, 2%", serving: "1 cup", cal: 183, p: 24, c: 8, f: 5, fiber: 0 },
    { name: "Whey protein shake", serving: "1 scoop with water", cal: 120, p: 24, c: 3, f: 1.5, fiber: 0 },
    { name: "Fairlife / ultra-filtered milk", serving: "1 cup", cal: 120, p: 13, c: 6, f: 4.5, fiber: 0 },
    { name: "Milk, 2%", serving: "1 cup", cal: 122, p: 8, c: 12, f: 5, fiber: 0 },
    { name: "Unsweetened almond milk", serving: "1 cup", cal: 30, p: 1, c: 1, f: 2.5, fiber: 0 },
    { name: "String cheese, part-skim", serving: "1 stick", cal: 80, p: 7, c: 1, f: 5, fiber: 0 },
    { name: "Mozzarella, part-skim", serving: "1 oz", cal: 72, p: 7, c: 1, f: 4.5, fiber: 0 },
    { name: "Cheddar cheese", serving: "1 oz", cal: 114, p: 7, c: 0.4, f: 9, fiber: 0 },
    { name: "Tofu, firm", serving: "4 oz", cal: 88, p: 10, c: 2, f: 5, fiber: 1 },
    { name: "Tempeh", serving: "3 oz", cal: 160, p: 15, c: 9, f: 9, fiber: 0 },
    { name: "Black beans, cooked", serving: "1/2 cup", cal: 114, p: 8, c: 20, f: 0.5, fiber: 8 },
    { name: "Chickpeas, cooked", serving: "1/2 cup", cal: 134, p: 7, c: 22, f: 2, fiber: 6 },
    { name: "Lentils, cooked", serving: "1/2 cup", cal: 115, p: 9, c: 20, f: 0.4, fiber: 8 },
    { name: "Edamame, shelled", serving: "1/2 cup", cal: 95, p: 8, c: 8, f: 4, fiber: 4 },
    { name: "Protein bar, typical", serving: "1 bar", cal: 200, p: 20, c: 22, f: 7, fiber: 8 },
    { name: "Oats, dry", serving: "1/2 cup", cal: 150, p: 5, c: 27, f: 3, fiber: 4 },
    { name: "Oatmeal, cooked", serving: "1 cup", cal: 166, p: 6, c: 28, f: 4, fiber: 4 },
    { name: "Brown rice, cooked", serving: "1 cup", cal: 216, p: 5, c: 45, f: 2, fiber: 4 },
    { name: "White rice, cooked", serving: "1 cup", cal: 205, p: 4, c: 45, f: 0.4, fiber: 1 },
    { name: "Quinoa, cooked", serving: "1 cup", cal: 222, p: 8, c: 39, f: 4, fiber: 5 },
    { name: "Sweet potato, baked", serving: "1 medium", cal: 103, p: 2, c: 24, f: 0, fiber: 4 },
    { name: "Potato, baked", serving: "1 medium", cal: 161, p: 4, c: 37, f: 0, fiber: 4 },
    { name: "Whole wheat bread", serving: "1 slice", cal: 81, p: 4, c: 14, f: 1, fiber: 2 },
    { name: "Whole wheat tortilla", serving: "1 medium", cal: 130, p: 4, c: 22, f: 3, fiber: 3 },
    { name: "Pasta, cooked", serving: "1 cup", cal: 221, p: 8, c: 43, f: 1, fiber: 3 },
    { name: "Rice cakes", serving: "2 cakes", cal: 70, p: 1, c: 15, f: 0.5, fiber: 0.5 },
    { name: "Banana", serving: "1 medium", cal: 105, p: 1, c: 27, f: 0.4, fiber: 3 },
    { name: "Apple", serving: "1 medium", cal: 95, p: 0.5, c: 25, f: 0.3, fiber: 4 },
    { name: "Orange", serving: "1 medium", cal: 62, p: 1, c: 15, f: 0.2, fiber: 3 },
    { name: "Blueberries", serving: "1 cup", cal: 84, p: 1, c: 21, f: 0.5, fiber: 4 },
    { name: "Strawberries", serving: "1 cup", cal: 49, p: 1, c: 12, f: 0.5, fiber: 3 },
    { name: "Raspberries", serving: "1 cup", cal: 64, p: 1, c: 15, f: 0.8, fiber: 8 },
    { name: "Grapes", serving: "1 cup", cal: 104, p: 1, c: 27, f: 0.2, fiber: 1 },
    { name: "Mango", serving: "1 cup", cal: 99, p: 1, c: 25, f: 0.6, fiber: 3 },
    { name: "Pineapple", serving: "1 cup", cal: 82, p: 1, c: 22, f: 0.2, fiber: 2 },
    { name: "Avocado", serving: "1/2 fruit", cal: 120, p: 1.5, c: 6, f: 11, fiber: 5 },
    { name: "Almonds", serving: "1 oz", cal: 164, p: 6, c: 6, f: 14, fiber: 4 },
    { name: "Walnuts", serving: "1 oz", cal: 185, p: 4, c: 4, f: 18, fiber: 2 },
    { name: "Peanut butter", serving: "2 tbsp", cal: 191, p: 7, c: 7, f: 16, fiber: 2 },
    { name: "Almond butter", serving: "2 tbsp", cal: 196, p: 7, c: 6, f: 18, fiber: 3 },
    { name: "Olive oil", serving: "1 tbsp", cal: 119, p: 0, c: 0, f: 14, fiber: 0 },
    { name: "Chia seeds", serving: "1 tbsp", cal: 58, p: 2, c: 5, f: 4, fiber: 4 },
    { name: "Ground flaxseed", serving: "1 tbsp", cal: 37, p: 1, c: 2, f: 3, fiber: 2 },
    { name: "Pumpkin seeds", serving: "1 oz", cal: 158, p: 9, c: 4, f: 14, fiber: 2 },
    { name: "Hummus", serving: "2 tbsp", cal: 70, p: 2, c: 6, f: 5, fiber: 2 },
    { name: "Broccoli, cooked", serving: "1 cup", cal: 55, p: 4, c: 11, f: 0.6, fiber: 5 },
    { name: "Spinach, raw", serving: "2 cups", cal: 14, p: 2, c: 2, f: 0, fiber: 1 },
    { name: "Mixed greens", serving: "2 cups", cal: 10, p: 1, c: 2, f: 0, fiber: 1 },
    { name: "Green beans", serving: "1 cup", cal: 31, p: 2, c: 7, f: 0, fiber: 3 },
    { name: "Asparagus", serving: "1 cup", cal: 27, p: 3, c: 5, f: 0, fiber: 3 },
    { name: "Bell pepper", serving: "1 cup", cal: 30, p: 1, c: 7, f: 0, fiber: 2 },
    { name: "Cucumber", serving: "1 cup", cal: 16, p: 1, c: 4, f: 0, fiber: 1 },
    { name: "Tomato", serving: "1 medium", cal: 22, p: 1, c: 5, f: 0, fiber: 1 },
    { name: "Carrots", serving: "1 cup", cal: 52, p: 1, c: 12, f: 0, fiber: 4 },
    { name: "Zucchini", serving: "1 cup", cal: 20, p: 1, c: 4, f: 0, fiber: 1 },
    { name: "Cauliflower", serving: "1 cup", cal: 27, p: 2, c: 5, f: 0, fiber: 2 },
    { name: "Brussels sprouts", serving: "1 cup", cal: 56, p: 4, c: 11, f: 0.8, fiber: 4 },
    { name: "Kale, raw", serving: "1 cup", cal: 7, p: 1, c: 1, f: 0, fiber: 1 },
    // Expanded food library nutrition sources, checked December 29, 2026.
    // USDA FoodData Central: https://fdc.nal.usda.gov/food-details/<FDC ID>/nutrients (SR Legacy, FNDDS survey, and branded label data).
    // CFA = Chick-fil-A: https://www.chick-fil-a.com/nutrition-allergens
    // Five Guys: https://www.fiveguys.com/wp-content/uploads/2026/09/Five-Guys-US-Nutrition-Allergen-Guide-English-September-2026.pdf
    //   Burgers, lettuce wraps, and hot dogs are summed from official components, without extra toppings.
    // Chipotle: https://www.chipotle.com/content/dam/chipotle/menu/nutrition/US-Nutrition-Facts-Paper-Menu-3-2025.pdf
    // Starbucks: https://www.starbucks.com/menu/product/407/hot (and Cold Brew product pages 2121255 and 2121859).
    // Restaurant nutrition menus published through Nutritionix:
    //   https://www.nutritionix.com/starbucks/menu/premium
    //   https://www.nutritionix.com/taco-bell/menu/premium (linked by https://www.tacobell.com/nutrition/info)
    //   https://www.nutritionix.com/zaxbys/menu/premium
    //   https://www.nutritionix.com/mcdonalds/menu/premium
    //   https://www.nutritionix.com/wendys/menu/premium
    //   https://www.nutritionix.com/dunkin/menu/premium
    // IHOP: https://www.ihop.com/en/nutrition/calculator
    // Panda Express: https://www.pandaexpress.com/nutritioninformation
    // Benihana: https://www.benihana.com/wp-content/uploads/2025/02/c114d5a3-benihana-food-nutritional-info-1.2025_d.pdf
    // Subway: https://media.subway.com/dam/urn:aaid:aem:f20a4541-8c88-496b-940d-4aa8318cae26/original/as/us-nutrition-en.pdf
    // Panera: https://www.panerabread.com/content/dam/panerabread/documents/c10-26-nutrition-guide.pdf
    // Chobani: https://www.chobani.com/products/creamers/dairy/vanilla
    // Coca-Cola: https://www.coca-cola.com/us/en/brands/coca-cola/products/original/original-taste
    // Calculated values: calories rounded to whole numbers, grams to 0.1 g. Published values under 1 g are recorded as 0 g.
    // Breakfast
    { name: "Egg, hard-boiled", serving: "1 large egg", cal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0, cat: "Breakfast" }, // USDA 173424 (50 g)
    { name: "Eggs, hard-boiled", serving: "2 large eggs", cal: 155, p: 12.6, c: 1.1, f: 10.6, fiber: 0, cat: "Breakfast" }, // USDA 173424 (100 g)
    { name: "Eggs, whole", serving: "2 large eggs", cal: 143, p: 12.6, c: 0.7, f: 9.5, fiber: 0, cat: "Breakfast" }, // USDA 171287 (100 g)
    { name: "Eggs, whole", serving: "3 large eggs", cal: 215, p: 18.9, c: 1.1, f: 14.3, fiber: 0, cat: "Breakfast" }, // USDA 171287 (150 g)
    { name: "Egg whites, 3 large", serving: "3 large egg whites", cal: 51, p: 10.8, c: 0.7, f: 0.2, fiber: 0, cat: "Breakfast" }, // USDA 172183 (99 g)
    { name: "Scrambled eggs with butter", serving: "2 large eggs", cal: 200, p: 12.8, c: 1, f: 16.1, fiber: 0, cat: "Breakfast" }, // USDA 2707201 (110 g)
    { name: "Scrambled eggs with oil", serving: "2 large eggs", cal: 211, p: 12.8, c: 1, f: 17.4, fiber: 0, cat: "Breakfast" }, // USDA 2707200 (110 g)
    { name: "Scrambled eggs, 3 with butter", serving: "3 large eggs", cal: 300, p: 19.1, c: 1.5, f: 24.1, fiber: 0, cat: "Breakfast" }, // USDA 2707201 (165 g)
    { name: "Buttermilk pancake", serving: "1 medium (4 inch), no syrup", cal: 86, p: 2.6, c: 10.9, f: 3.5, fiber: null, cat: "Breakfast" }, // USDA 175047 (38 g)
    { name: "Buttermilk pancakes", serving: "3 medium (4 inch), no syrup", cal: 259, p: 7.8, c: 32.7, f: 10.6, fiber: null, cat: "Breakfast" }, // USDA 175047 (114 g)
    { name: "Kodiak Buttermilk Protein Pancakes", serving: "1/2 cup dry mix (63 g), made with water", cal: 220, p: 15, c: 37, f: 2.5, fiber: 5, cat: "Breakfast" }, // USDA branded 2626753: BUTTERMILK POWER CAKES FLAPJACK & WAFFLE MIX, BUTTERMILK
    { name: "IHOP Original Buttermilk Pancakes", serving: "3 pancakes (short stack), with butter", cal: 459, p: 12.8, c: 61.1, f: 18.3, fiber: 2.8, cat: "Breakfast" }, // IHOP nutrition calculator: (3) Original Buttermilk Pancakes
    { name: "Maple syrup", serving: "1 Tbsp", cal: 52, p: 0, c: 13.4, f: 0, fiber: 0, cat: "Breakfast" }, // USDA 169661 (20 g)
    { name: "Maple syrup", serving: "1/4 cup", cal: 208, p: 0, c: 53.6, f: 0, fiber: 0, cat: "Breakfast" }, // USDA 169661 (80 g)
    { name: "Pancake syrup", serving: "1 Tbsp", cal: 47, p: 0, c: 12.3, f: 0, fiber: 0, cat: "Breakfast" }, // USDA 169578 (20 g)
    { name: "Pancake syrup", serving: "1/4 cup", cal: 187, p: 0, c: 49.2, f: 0, fiber: 0, cat: "Breakfast" }, // USDA 169578 (80 g)
    { name: "Sugar-free syrup", serving: "1 Tbsp", cal: 8, p: 0.1, c: 1.8, f: 0, fiber: 0.1, cat: "Breakfast" }, // USDA 169878 (15 g)
    { name: "Sugar-free syrup", serving: "1/4 cup", cal: 31, p: 0.5, c: 7.2, f: 0, fiber: 0.4, cat: "Breakfast" }, // USDA 169878 (60 g)
    { name: "Grits, cooked with water", serving: "1 cup", cal: 182, p: 4.4, c: 38, f: 1.2, fiber: 2.1, cat: "Breakfast" }, // USDA 171655 (257 g)
    { name: "Biscuit, homemade", serving: "1 medium (45 g)", cal: 158, p: 3.2, c: 20.2, f: 7.2, fiber: 0.6, cat: "Breakfast" }, // USDA 2707804 (45 g)
    { name: "Honey", serving: "1 Tbsp", cal: 64, p: 0.1, c: 17.3, f: 0, fiber: 0, cat: "Breakfast" }, // USDA 169640 (21 g)
    { name: "Turkey bacon", serving: "2 slices", cal: 60, p: 4.8, c: 0.7, f: 4.2, fiber: 0, cat: "Breakfast" }, // USDA 171639 (16.2 g)
    { name: "Bacon, cooked", serving: "2 medium slices", cal: 75, p: 5.4, c: 0.3, f: 5.6, fiber: 0, cat: "Breakfast" }, // USDA 2705889 (16 g)
    // Proteins
    { name: "Sirloin steak", serving: "6 oz cooked", cal: 311, p: 52, c: 0, f: 9.8, fiber: 0, cat: "Proteins" }, // USDA 168634 (170.1 g)
    { name: "Sirloin steak", serving: "8 oz cooked", cal: 415, p: 69.4, c: 0, f: 13.1, fiber: 0, cat: "Proteins" }, // USDA 168634 (226.8 g)
    { name: "Ribeye steak", serving: "4 oz cooked", cal: 282, p: 31, c: 0, f: 16.7, fiber: 0, cat: "Proteins" }, // USDA 169557 (113.4 g)
    { name: "Ribeye steak", serving: "6 oz cooked", cal: 424, p: 46.4, c: 0, f: 25, fiber: 0, cat: "Proteins" }, // USDA 169557 (170.1 g)
    { name: "Ribeye steak", serving: "8 oz cooked", cal: 565, p: 61.9, c: 0, f: 33.3, fiber: 0, cat: "Proteins" }, // USDA 169557 (226.8 g)
    { name: "Filet mignon", serving: "4 oz cooked", cal: 239, p: 34.6, c: 0, f: 10.1, fiber: 0, cat: "Proteins" }, // USDA 170237 (113.4 g)
    { name: "Filet mignon", serving: "6 oz cooked", cal: 359, p: 51.9, c: 0, f: 15.2, fiber: 0, cat: "Proteins" }, // USDA 170237 (170.1 g)
    { name: "Filet mignon", serving: "8 oz cooked", cal: 479, p: 69.2, c: 0, f: 20.2, fiber: 0, cat: "Proteins" }, // USDA 170237 (226.8 g)
    { name: "Flank steak", serving: "4 oz cooked", cal: 218, p: 31.4, c: 0, f: 9.3, fiber: 0, cat: "Proteins" }, // USDA 168733 (113.4 g)
    { name: "Flank steak", serving: "6 oz cooked", cal: 327, p: 47.1, c: 0, f: 14, fiber: 0, cat: "Proteins" }, // USDA 168733 (170.1 g)
    { name: "Flank steak", serving: "8 oz cooked", cal: 435, p: 62.8, c: 0, f: 18.7, fiber: 0, cat: "Proteins" }, // USDA 168733 (226.8 g)
    { name: "NY strip steak", serving: "4 oz cooked", cal: 253, p: 32.4, c: 0, f: 12.7, fiber: 0, cat: "Proteins" }, // USDA 170239 (113.4 g)
    { name: "NY strip steak", serving: "6 oz cooked", cal: 379, p: 48.6, c: 0, f: 19.1, fiber: 0, cat: "Proteins" }, // USDA 170239 (170.1 g)
    { name: "NY strip steak", serving: "8 oz cooked", cal: 506, p: 64.9, c: 0, f: 25.4, fiber: 0, cat: "Proteins" }, // USDA 170239 (226.8 g)
    { name: "Shrimp, fried and breaded", serving: "4 oz", cal: 274, p: 24.3, c: 13, f: 13.9, fiber: 0.5, cat: "Proteins" }, // USDA 171970 (113.4 g)
    { name: "Ground beef, 95% lean", serving: "4 oz cooked", cal: 197, p: 29.8, c: 0, f: 7.7, fiber: 0, cat: "Proteins" }, // USDA 171791 (113.4 g)
    { name: "Scallops, steamed", serving: "4 oz cooked", cal: 126, p: 23.2, c: 6.1, f: 1, fiber: 0, cat: "Proteins" }, // USDA 167742 (113.4 g)
    { name: "Sardines, canned in oil", serving: "1 can drained (92 g)", cal: 191, p: 22.6, c: 0, f: 10.5, fiber: 0, cat: "Proteins" }, // USDA 175139 (92 g)
    { name: "Rotisserie chicken breast, skinless", serving: "4 oz", cal: 163, p: 31.8, c: 0, f: 4, fiber: 0, cat: "Proteins" }, // USDA 2705964 (113.4 g)
    { name: "Catfish, baked", serving: "1 fillet (90 g)", cal: 170, p: 17, c: 0, f: 10.7, fiber: 0, cat: "Proteins" }, // USDA 2706235 (90 g)
    { name: "Deli ham, lean", serving: "2 oz", cal: 61, p: 9.5, c: 0.4, f: 2.3, fiber: 0, cat: "Proteins" }, // USDA 173863 (56.7 g)
    // Dairy & Eggs
    { name: "Mozzarella, shredded part-skim", serving: "1/4 cup", cal: 65, p: 5.1, c: 1.7, f: 4.2, fiber: 0, cat: "Dairy & Eggs" }, // USDA 170900 (21.5 g)
    { name: "Fresh mozzarella", serving: "1 oz (28 g)", cal: 70, p: 5, c: 0, f: 5, fiber: 0, cat: "Dairy & Eggs" }, // USDA branded 2616770: FRESH MOZZARELLA CHEESE
    { name: "Mozzarella, fat-free", serving: "1 oz", cal: 40, p: 9, c: 1, f: 0, fiber: 0.5, cat: "Dairy & Eggs" }, // USDA 169051 (28.35 g)
    { name: "Cheddar, shredded", serving: "1/4 cup", cal: 114, p: 6.5, c: 1, f: 9.4, fiber: 0, cat: "Dairy & Eggs" }, // USDA 173414 (28.25 g)
    { name: "Cheddar slice", serving: "1 slice (3/4 oz)", cal: 86, p: 5.1, c: 0.4, f: 7.1, fiber: 0, cat: "Dairy & Eggs" }, // USDA 170899 (21 g)
    { name: "Cheddar, reduced-fat", serving: "1 oz", cal: 90, p: 7.8, c: 0.8, f: 5.8, fiber: 0, cat: "Dairy & Eggs" }, // USDA 171292 (28.35 g)
    { name: "Cheddar, fat-free", serving: "1 oz", cal: 45, p: 9.1, c: 2, f: 0, fiber: 0, cat: "Dairy & Eggs" }, // USDA 171295 (28.35 g)
    { name: "Milk, skim", serving: "1 cup", cal: 83, p: 8.3, c: 12.2, f: 0.2, fiber: 0, cat: "Dairy & Eggs" }, // USDA 171269 (245 g)
    { name: "Sour cream", serving: "2 Tbsp", cal: 48, p: 0.6, c: 1.1, f: 4.7, fiber: 0, cat: "Dairy & Eggs" }, // USDA 171257 (24 g)
    // Carbs & Grains
    { name: "Baked potato with butter", serving: "1 medium, 1 tsp butter", cal: 195, p: 4.4, c: 36.7, f: 4, fiber: 3.8, cat: "Carbs & Grains" }, // USDA 170093 (173 g) + USDA 173410 (4.7 g)
    { name: "Baked potato with sour cream", serving: "1 medium, 2 Tbsp sour cream", cal: 208, p: 4.9, c: 37.8, f: 4.9, fiber: 3.8, cat: "Carbs & Grains" }, // USDA 170093 (173 g) + USDA 171257 (24 g)
    { name: "Baked potato, loaded", serving: "1 medium, 1 tsp butter, 2 Tbsp sour cream, 1/4 cup cheddar, 2 slices bacon", cal: 431, p: 16.8, c: 39, f: 23.7, fiber: 3.8, cat: "Carbs & Grains" }, // USDA 170093 (173 g) + USDA 173410 (4.7 g) + USDA 171257 (24 g) + USDA 173414 (28.25 g) + USDA 2705889 (16 g)
    { name: "Cornbread", serving: "1 piece (60 g)", cal: 198, p: 4, c: 32.7, f: 5.7, fiber: 1.4, cat: "Carbs & Grains" }, // USDA 2707810 (60 g)
    { name: "Corn on the cob", serving: "1 medium ear", cal: 99, p: 3.5, c: 21.6, f: 1.5, fiber: 2.5, cat: "Carbs & Grains" }, // USDA 169999 (103 g)
    { name: "English muffin", serving: "1 whole", cal: 134, p: 4.4, c: 26.2, f: 1, fiber: 1.5, cat: "Carbs & Grains" }, // USDA 172828 (57 g)
    { name: "Bagel, plain", serving: "1/2 medium bagel", cal: 139, p: 5.6, c: 27.5, f: 0.7, fiber: 0.8, cat: "Carbs & Grains" }, // USDA 174899 (52.5 g)
    { name: "Tortilla chips, plain", serving: "1 oz", cal: 141, p: 1.9, c: 19.1, f: 6.3, fiber: 1.3, cat: "Carbs & Grains" }, // USDA 173143 (28.35 g)
    // Fruits
    { name: "Peach", serving: "1 medium", cal: 59, p: 1.4, c: 14.3, f: 0.4, fiber: 2.3, cat: "Fruits" }, // USDA 169928 (150 g)
    { name: "Watermelon", serving: "1 cup diced", cal: 46, p: 0.9, c: 11.5, f: 0.2, fiber: 0.6, cat: "Fruits" }, // USDA 167765 (152 g)
    { name: "Kiwi", serving: "1 fruit", cal: 42, p: 0.8, c: 10.1, f: 0.4, fiber: 2.1, cat: "Fruits" }, // USDA 168153 (69 g)
    // Restaurants / Chick-fil-A
    { name: "Chick-fil-A: Fruit cup", serving: "1 medium", cal: 70, p: 1, c: 16, f: 0, fiber: 2, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10210: Medium Fruit Cup
    // Veggies & Salad
    { name: "Lettuce, romaine", serving: "2 cups shredded", cal: 16, p: 1.2, c: 3.1, f: 0.3, fiber: 2, cat: "Veggies & Salad" }, // USDA 169247 (94 g)
    { name: "Lettuce, iceberg", serving: "2 cups chopped", cal: 16, p: 1, c: 3.4, f: 0.2, fiber: 1.4, cat: "Veggies & Salad" }, // USDA 169248 (114 g)
    { name: "Kale, cooked, no added oil", serving: "1 cup", cal: 42, p: 3.5, c: 6.3, f: 1.4, fiber: 4.7, cat: "Veggies & Salad" }, // USDA 169238 (118 g)
    { name: "Collard greens, cooked", serving: "1 cup", cal: 63, p: 5.1, c: 10.7, f: 1.4, fiber: 7.6, cat: "Veggies & Salad" }, // USDA 170407 (190 g)
    { name: "Cabbage, raw", serving: "1 cup shredded", cal: 18, p: 0.9, c: 4.1, f: 0.1, fiber: 1.8, cat: "Veggies & Salad" }, // USDA 169975 (70 g)
    { name: "Mushrooms, raw", serving: "1 cup sliced", cal: 15, p: 2.2, c: 2.3, f: 0.2, fiber: 0.7, cat: "Veggies & Salad" }, // USDA 169251 (70 g)
    { name: "Onions, raw", serving: "1/2 cup chopped", cal: 32, p: 0.9, c: 7.5, f: 0.1, fiber: 1.4, cat: "Veggies & Salad" }, // USDA 170000 (80 g)
    { name: "Celery", serving: "2 medium stalks", cal: 11, p: 0.6, c: 2.4, f: 0.1, fiber: 1.3, cat: "Veggies & Salad" }, // USDA 169988 (80 g)
    { name: "Salsa", serving: "1/4 cup", cal: 22, p: 0.9, c: 4.3, f: 0.1, fiber: 1.2, cat: "Veggies & Salad" }, // USDA 2709738 (64 g)
    // Fats, Oils & Dressings
    { name: "Olive oil", serving: "1 tsp", cal: 40, p: 0, c: 0, f: 4.5, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA 171413 (4.5 g)
    { name: "Balsamic vinaigrette (Newman's Own)", serving: "2 Tbsp", cal: 90, p: 0, c: 3, f: 9, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA branded 2631945: BALSAMIC VINAIGRETTE
    { name: "Italian dressing", serving: "2 Tbsp", cal: 71, p: 0.1, c: 3.6, f: 6.2, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA 171019 (29.4 g)
    { name: "Light vinaigrette (Chick-fil-A)", serving: "1 packet (57 g)", cal: 80, p: 0, c: 10, f: 4, fiber: 0, cat: "Fats/Oils/Dressings" }, // CFA 10582: Light Balsamic Vinaigrette Dressing
    { name: "Ranch dressing", serving: "2 Tbsp", cal: 129, p: 0.4, c: 1.8, f: 13.4, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA 173592 (30 g)
    { name: "Ranch dressing, light", serving: "2 Tbsp", cal: 59, p: 0.4, c: 6.4, f: 3.7, fiber: 0.3, cat: "Fats/Oils/Dressings" }, // USDA 173593 (30 g)
    { name: "Red wine vinegar", serving: "1 Tbsp", cal: 3, p: 0, c: 0, f: 0, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA 172240 (14.9 g)
    { name: "Balsamic vinegar", serving: "1 Tbsp", cal: 14, p: 0.1, c: 2.7, f: 0, fiber: null, cat: "Fats/Oils/Dressings" }, // USDA 172241 (16 g)
    { name: "Oil and vinegar dressing", serving: "1 Tbsp", cal: 72, p: 0, c: 0.4, f: 8, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA 171417 (16 g)
    { name: "Avocado oil", serving: "1 tsp", cal: 40, p: 0, c: 0, f: 4.5, fiber: 0, cat: "Fats/Oils/Dressings" }, // USDA 173573 (4.5 g)
    // Snacks
    { name: "Popcorn, air-popped", serving: "3 cups", cal: 93, p: 3.1, c: 18.7, f: 1.1, fiber: 3.5, cat: "Snacks" }, // USDA 167959 (24 g)
    { name: "Cashews", serving: "1 oz", cal: 163, p: 4.3, c: 9.3, f: 13.2, fiber: 0.9, cat: "Snacks" }, // USDA 2707493 (28.35 g)
    { name: "Pecans", serving: "1 oz", cal: 213, p: 2.8, c: 3.6, f: 20.8, fiber: 1.6, cat: "Snacks" }, // USDA 2707521 (28.35 g)
    { name: "Pecans, small portion", serving: "1/2 oz", cal: 106, p: 1.4, c: 1.8, f: 10.4, fiber: 0.8, cat: "Snacks" }, // USDA 2707521 (14.17 g)
    { name: "Dark chocolate, 70-85%", serving: "1 oz", cal: 170, p: 2.2, c: 13, f: 12.1, fiber: 3.1, cat: "Snacks" }, // USDA 170273 (28.35 g)
    { name: "Pretzels", serving: "1 oz", cal: 109, p: 2.8, c: 22.8, f: 0.8, fiber: 1, cat: "Snacks" }, // USDA 2708249 (28.35 g)
    { name: "Beef jerky", serving: "1 oz", cal: 116, p: 9.4, c: 3.1, f: 7.3, fiber: 0.5, cat: "Snacks" }, // USDA 2705860 (28.35 g)
    // Drinks
    { name: "Coffee, black", serving: "8 fl oz", cal: 2, p: 0.3, c: 0, f: 0, fiber: 0, cat: "Drinks" }, // USDA 171890 (237 g)
    { name: "Coffee with regular creamer", serving: "8 fl oz coffee, 2 Tbsp creamer", cal: 43, p: 0.6, c: 3.4, f: 3, fiber: 0, cat: "Drinks" }, // USDA 171890 (237 g) + USDA 2705600 (30 g)
    { name: "Coffee with Chobani vanilla creamer", serving: "8 fl oz coffee, 1 Tbsp creamer", cal: 37, p: 0.3, c: 5, f: 1.5, fiber: 0, cat: "Drinks" }, // USDA 171890 (237 g) + Chobani official Vanilla Dairy Coffee Creamer, 1 Tbsp
    { name: "Coffee with 2% milk", serving: "8 fl oz coffee, 2 fl oz milk", cal: 33, p: 2.3, c: 2.9, f: 1.3, fiber: 0, cat: "Drinks" }, // USDA 171890 (237 g) + USDA 171267 (61 g)
    { name: "Dunkin: Iced coffee with cream and sugar", serving: "1 medium", cal: 190, p: 2, c: 27, f: 9, fiber: 0, cat: "Drinks" }, // dunkinnix: Iced Coffee with Cream and Sugar, Medium
    { name: "Sweet tea", serving: "16 fl oz, no ice", cal: 159, p: 0, c: 39.4, f: 0.1, fiber: 0, cat: "Drinks" }, // USDA 2710515 (496 g)
    { name: "Sweet tea", serving: "32 fl oz, no ice", cal: 317, p: 0, c: 78.8, f: 0.2, fiber: 0, cat: "Drinks" }, // USDA 2710515 (992 g)
    { name: "Unsweet tea", serving: "16 fl oz", cal: 5, p: 0, c: 1.4, f: 0, fiber: 0, cat: "Drinks" }, // USDA 173227 (473.6 g)
    { name: "Coke", serving: "12 fl oz can", cal: 144, p: 0, c: 39, f: 0, fiber: 0, cat: "Drinks" }, // Coca-Cola official: 20 fl oz = 240 cal, 65 g carbs; scaled to 12 fl oz (39 g sugar listed for a 12 oz can)
    { name: "Diet Coke", serving: "12 fl oz", cal: 0, p: 0, c: 0, f: 0, fiber: 0, cat: "Drinks" }, // Chipotle: Diet Coke
    { name: "Coke Zero", serving: "12 fl oz", cal: 0, p: 0, c: 0, f: 0, fiber: 0, cat: "Drinks" }, // Chipotle: Coca-Cola Zero
    { name: "Water", serving: "8 fl oz", cal: 0, p: 0, c: 0, f: 0, fiber: 0, cat: "Drinks" }, // USDA 2710708 (240 g)
    { name: "Orange juice", serving: "8 fl oz", cal: 117, p: 1.9, c: 25.3, f: 0.8, fiber: 0.7, cat: "Drinks" }, // USDA 2709186 (248 g)
    // Restaurants / Chick-fil-A
    { name: "Chick-fil-A: Grilled nuggets", serving: "8 ct", cal: 130, p: 25, c: 1, f: 3, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10324: 8 ct Grilled Nuggets
    { name: "Chick-fil-A: Grilled nuggets", serving: "12 ct", cal: 200, p: 38, c: 2, f: 4.5, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10325: 12 ct Grilled Nuggets
    { name: "Chick-fil-A: Nuggets", serving: "8 ct", cal: 250, p: 27, c: 11, f: 11, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10318: 8 ct Chick-fil-A® Nuggets
    { name: "Chick-fil-A: Nuggets", serving: "12 ct", cal: 380, p: 40, c: 16, f: 17, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10320: 12 ct Chick-fil-A® Nuggets
    { name: "Chick-fil-A: Chicken sandwich", serving: "1 item", cal: 420, p: 29, c: 41, f: 16, fiber: 1, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 39841: Chick-fil-A® Chicken Sandwich
    { name: "Chick-fil-A: Grilled chicken sandwich", serving: "1 item", cal: 390, p: 28, c: 45, f: 11, fiber: 3, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10305: Grilled Chicken Sandwich
    { name: "Chick-fil-A: Spicy chicken sandwich", serving: "1 item", cal: 450, p: 28, c: 44, f: 18, fiber: 1, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10296: Spicy Chicken Sandwich
    { name: "Chick-fil-A: Cool Wrap", serving: "1 item", cal: 660, p: 43, c: 32, f: 45, fiber: 14, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10335: Chick-fil-A Cool Wrap®
    { name: "Chick-fil-A: Market salad with grilled filet", serving: "1 salad, dressing not included", cal: 550, p: 28, c: 42, f: 31, fiber: 5, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10509: Market Salad w/ Grilled Filet
    { name: "Chick-fil-A: Cobb salad with grilled filet", serving: "1 salad, dressing not included", cal: 600, p: 35, c: 16, f: 44, fiber: 5, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10473: Cobb Salad w/ Grilled Filet
    { name: "Chick-fil-A: Waffle fries", serving: "small", cal: 320, p: 4, c: 35, f: 19, fiber: 4, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10338: Small Chick-fil-A Waffle Potato Fries®
    { name: "Chick-fil-A: Waffle fries", serving: "medium", cal: 420, p: 5, c: 45, f: 24, fiber: 5, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10223: Medium Chick-fil-A Waffle Potato Fries®
    { name: "Chick-fil-A: Sauce", serving: "1 packet (28 g)", cal: 140, p: 0, c: 6, f: 13, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10571: Chick-fil-A® Sauce
    { name: "Chick-fil-A: Polynesian sauce", serving: "1 packet (28 g)", cal: 110, p: 0, c: 14, f: 6, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10574: Polynesian Sauce
    { name: "Chick-fil-A: Honey mustard sauce", serving: "1 packet (28 g)", cal: 50, p: 0, c: 11, f: 0, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10573: Honey Mustard Sauce
    { name: "Chick-fil-A: BBQ sauce", serving: "1 packet (28 g)", cal: 45, p: 0, c: 11, f: 0, fiber: 0, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10570: Barbeque Sauce
    { name: "Chick-fil-A: Egg White Grill", serving: "1 item", cal: 300, p: 27, c: 29, f: 8, fiber: 1, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10150: Egg White Grill
    { name: "Chick-fil-A: Hash browns", serving: "1 small", cal: 270, p: 3, c: 23, f: 18, fiber: 3, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 10198: Small Hash Browns
    { name: "Chick-fil-A: Chicken biscuit", serving: "1 item", cal: 460, p: 19, c: 45, f: 23, fiber: 2, cat: "Restaurants", sub: "Chick-fil-A" }, // CFA 39847: Chick-fil-A® Chicken Biscuit
    // Restaurants / Five Guys
    { name: "Five Guys: Hamburger", serving: "1 burger, no toppings", cal: 844, p: 39, c: 35, f: 42, fiber: 1, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x2 + Five Guys Hamburger Bun x1
    { name: "Five Guys: Little hamburger", serving: "1 burger, no toppings", cal: 542, p: 23, c: 35, f: 25, fiber: 1, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x1 + Five Guys Hamburger Bun x1
    { name: "Five Guys: Cheeseburger", serving: "1 burger with 2 slices cheese", cal: 984, p: 45, c: 37, f: 54, fiber: 1, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x2 + Five Guys Hamburger Bun x1 + Five Guys Cheese (1 slice) (Supplier S) x2
    { name: "Five Guys: Little cheeseburger", serving: "1 burger with 1 slice cheese", cal: 612, p: 26, c: 36, f: 31, fiber: 1, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x1 + Five Guys Hamburger Bun x1 + Five Guys Cheese (1 slice) (Supplier S) x1
    { name: "Five Guys: Bacon cheeseburger", serving: "1 burger with 2 slices cheese and 2 pieces bacon", cal: 1054, p: 50, c: 37, f: 60, fiber: 1, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x2 + Five Guys Hamburger Bun x1 + Five Guys Cheese (1 slice) (Supplier S) x2 + Five Guys Bacon (2 pieces) (Supplier S) x1
    { name: "Five Guys: Hamburger, lettuce wrap", serving: "1 burger, no bun", cal: 607, p: 32, c: 1, f: 34, fiber: 0, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x2 + Five Guys Lettuce x1
    { name: "Five Guys: Cheeseburger, lettuce wrap", serving: "1 burger, no bun", cal: 747, p: 38, c: 3, f: 46, fiber: 0, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x2 + Five Guys Cheese (1 slice) (Supplier S) x2 + Five Guys Lettuce x1
    { name: "Five Guys: Little hamburger, lettuce wrap", serving: "1 burger, no bun", cal: 305, p: 16, c: 1, f: 17, fiber: 0, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hamburger Patty x1 + Five Guys Lettuce x1
    { name: "Five Guys: Fries", serving: "little", cal: 526, p: 8, c: 72, f: 23, fiber: 8, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Little Five Guys Style x1
    { name: "Five Guys: Fries", serving: "regular", cal: 953, p: 15, c: 131, f: 41, fiber: 15, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Regular Five Guys Style x1
    { name: "Five Guys: Cajun fries", serving: "little", cal: 540, p: 8, c: 75, f: 28, fiber: 8, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Little Cajun Style x1
    { name: "Five Guys: Cajun fries", serving: "regular", cal: 967, p: 15, c: 134, f: 41, fiber: 15, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Regular Cajun Style x1
    { name: "Five Guys: Hot dog", serving: "1 hot dog on bun, no toppings", cal: 500, p: 17, c: 34, f: 33, fiber: 1, cat: "Restaurants", sub: "Five Guys" }, // Five Guys Hot Dog (Supplier H) x1 + Five Guys Hot Dog Buns x1
    // Restaurants / Mexican
    { name: "Mexican: Guacamole (estimate)", serving: "1/4 cup (65 g)", cal: 101, p: 1.3, c: 5.5, f: 9.2, fiber: 4.2, cat: "Restaurants", sub: "Mexican" }, // USDA 2709307 (65 g)
    { name: "Mexican: Queso (estimate)", serving: "2 Tbsp", cal: 43, p: 0.9, c: 3.3, f: 2.9, fiber: 0.2, cat: "Restaurants", sub: "Mexican" }, // USDA 174068 (30 g)
    { name: "Mexican: Chips and salsa (estimate)", serving: "1 oz chips, 1/4 cup salsa", cal: 163, p: 2.8, c: 23.4, f: 6.4, fiber: 2.5, cat: "Restaurants", sub: "Mexican" }, // USDA 173143 (28.35 g) + USDA 2709738 (64 g)
    { name: "Mexican: Chips and salsa, basket (estimate)", serving: "3 oz chips, 1/2 cup salsa", cal: 466, p: 7.5, c: 65.9, f: 19.2, fiber: 6.3, cat: "Restaurants", sub: "Mexican" }, // USDA 173143 (85.05 g) + USDA 2709738 (128 g)
    { name: "Mexican: Chicken fajitas (estimate)", serving: "2 fajitas with tortillas", cal: 391, p: 21.5, c: 34.2, f: 18.6, fiber: 2.9, cat: "Restaurants", sub: "Mexican" }, // USDA 2708604 (190 g)
    { name: "Mexican: Steak fajitas (estimate)", serving: "2 beef fajitas with tortillas", cal: 439, p: 23, c: 34.2, f: 23.2, fiber: 2.9, cat: "Restaurants", sub: "Mexican" }, // USDA 2708605 (190 g)
    { name: "Mexican: Chicken burrito bowl (estimate)", serving: "4 oz chicken, 1/2 cup rice, 1/2 cup black beans, peppers, salsa, lettuce; no cheese", cal: 447, p: 46.9, c: 51.9, f: 5.1, fiber: 10.5, cat: "Restaurants", sub: "Mexican" }, // USDA 171477 (113.4 g) + USDA 168878 (79 g) + USDA 173735 (86 g) + USDA 170428 (50 g) + USDA 2709738 (64 g) + USDA 169247 (47 g)
    { name: "Mexican: Chicken burrito (estimate)", serving: "1 large, with rice, beans, and cheese", cal: 690, p: 36.6, c: 85.8, f: 21.3, fiber: 6.6, cat: "Restaurants", sub: "Mexican" }, // USDA 2708546 (330 g)
    { name: "Mexican: Beef taco with cheese (estimate)", serving: "1 regular taco", cal: 261, p: 16.3, c: 16.1, f: 14.6, fiber: 2.2, cat: "Restaurants", sub: "Mexican" }, // USDA 2708515 (105 g)
    { name: "Mexican: Chicken taco with cheese (estimate)", serving: "1 regular taco", cal: 222, p: 17, c: 16.1, f: 10.1, fiber: 2.2, cat: "Restaurants", sub: "Mexican" }, // USDA 2708519 (105 g)
    { name: "Mexican: Cheese quesadilla (estimate)", serving: "1 quesadilla (8-10 inch)", cal: 714, p: 30.8, c: 46.8, f: 44.8, fiber: 3.3, cat: "Restaurants", sub: "Mexican" }, // USDA 169035 (194 g)
    { name: "Mexican: Spanish rice (estimate)", serving: "1/2 cup", cal: 107, p: 1.9, c: 18.1, f: 3.1, fiber: 0.7, cat: "Restaurants", sub: "Mexican" }, // USDA 167665 (58 g)
    { name: "Mexican: Refried beans (estimate)", serving: "1/2 cup", cal: 115, p: 5.1, c: 12.4, f: 5, fiber: 5.9, cat: "Restaurants", sub: "Mexican" }, // USDA 167666 (74 g)
    { name: "Mexican: Black beans, restaurant (estimate)", serving: "1/2 cup", cal: 260, p: 10.4, c: 27.8, f: 12.3, fiber: 10.1, cat: "Restaurants", sub: "Mexican" }, // USDA 2707365 (130 g)
    { name: "Mexican: Chicken enchiladas (estimate)", serving: "2 enchiladas", cal: 534, p: 30, c: 43.8, f: 27.1, fiber: 6.9, cat: "Restaurants", sub: "Mexican" }, // USDA 2708568 (300 g)
    { name: "Mexican: Cheese enchiladas (estimate)", serving: "2 enchiladas", cal: 748, p: 30.7, c: 42.2, f: 50.7, fiber: 5.2, cat: "Restaurants", sub: "Mexican" }, // USDA 169855 (274 g)
    { name: "Mexican: Chicken taco salad, no shell (estimate)", serving: "1 medium salad", cal: 534, p: 25.1, c: 52.2, f: 25.7, fiber: 9, cat: "Restaurants", sub: "Mexican" }, // USDA 2708509 (320 g)
    { name: "Mexican: Chicken taco salad, with shell (estimate)", serving: "1 medium salad plus 1 large flour tortilla shell (71 g)", cal: 897, p: 31.3, c: 89.9, f: 46.3, fiber: 11.7, cat: "Restaurants", sub: "Mexican" }, // USDA 2708509 (320 g) + USDA 2707827 (71 g)
    // Restaurants / Chipotle
    { name: "Chipotle: Chicken", serving: "4 oz", cal: 90, p: 15, c: 0, f: 3, fiber: 0, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Chicken
    { name: "Chipotle: Steak", serving: "4 oz", cal: 70, p: 10, c: 0, f: 3, fiber: 0, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Steak
    { name: "Chipotle: White rice", serving: "4 oz", cal: 100, p: 2, c: 20, f: 2, fiber: 0, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Cilantro-Lime White Rice
    { name: "Chipotle: Brown rice", serving: "4 oz", cal: 110, p: 2, c: 18, f: 3, fiber: 1, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Cilantro-Lime Brown Rice
    { name: "Chipotle: Black beans", serving: "4 oz", cal: 100, p: 6, c: 16, f: 1, fiber: 5, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Black Beans
    { name: "Chipotle: Fajita veggies", serving: "2 oz", cal: 20, p: 1, c: 5, f: 0, fiber: 1, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Fajita Vegetables
    { name: "Chipotle: Fresh tomato salsa", serving: "4 oz", cal: 15, p: 0, c: 1, f: 0, fiber: 0, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Fresh Tomato Salsa
    { name: "Chipotle: Cheese", serving: "1 oz", cal: 110, p: 6, c: 1, f: 8, fiber: 0, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Cheese
    { name: "Chipotle: Sour cream", serving: "2 oz", cal: 60, p: 1, c: 1, f: 5, fiber: 0, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Sour Cream
    { name: "Chipotle: Guacamole", serving: "4 oz", cal: 230, p: 2, c: 8, f: 22, fiber: 6, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Guacamole (topping/side)
    { name: "Chipotle: Flour tortilla", serving: "1 burrito tortilla", cal: 320, p: 8, c: 50, f: 9, fiber: 3, cat: "Restaurants", sub: "Chipotle" }, // Chipotle: Flour Tortilla (burrito)
    // Restaurants / Starbucks
    { name: "Starbucks: Caffè Latte with 2% milk", serving: "Grande (16 fl oz)", cal: 190, p: 13, c: 19, f: 7, fiber: 0, cat: "Restaurants", sub: "Starbucks" }, // Starbucks: Caffè Latte, Grande
    { name: "Starbucks: Caffè Latte with nonfat milk", serving: "Grande (16 fl oz)", cal: 130, p: 13, c: 20, f: 0, fiber: 0, cat: "Restaurants", sub: "Starbucks" }, // sbuxnix: Caffe Latte with Nonfat Milk, Grande
    { name: "Starbucks: Caffè Latte with almond milk", serving: "Grande (16 fl oz)", cal: 100, p: 3, c: 9, f: 6, fiber: 2, cat: "Restaurants", sub: "Starbucks" }, // sbuxnix: Caffe Latte with Almond Milk, Grande
    { name: "Starbucks: Cold brew", serving: "Grande (16 fl oz)", cal: 5, p: 0, c: 0, f: 0, fiber: 0, cat: "Restaurants", sub: "Starbucks" }, // Starbucks: Cold Brew, Grande
    { name: "Starbucks: Vanilla Sweet Cream Cold Brew", serving: "Grande (16 fl oz)", cal: 110, p: 1, c: 14, f: 5, fiber: 0, cat: "Restaurants", sub: "Starbucks" }, // Starbucks: Vanilla Sweet Cream Cold Brew, Grande
    // Restaurants / Taco Bell
    { name: "Taco Bell: Crunchy Taco", serving: "1 item", cal: 170, p: 7, c: 13, f: 9, fiber: 3, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Crunchy Taco
    { name: "Taco Bell: Soft Taco, beef", serving: "1 item", cal: 180, p: 9, c: 18, f: 8, fiber: 3, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Soft Taco - Beef
    { name: "Taco Bell: Soft Taco, chicken", serving: "1 item", cal: 160, p: 12, c: 16, f: 5, fiber: 1, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Soft Taco - Chicken
    { name: "Taco Bell: Burrito Supreme, beef", serving: "1 item", cal: 390, p: 16, c: 52, f: 14, fiber: 8, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Burrito Supreme® - Beef
    { name: "Taco Bell: Crunchwrap Supreme", serving: "1 item", cal: 530, p: 15, c: 74, f: 20, fiber: 6, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Crunchwrap Supreme®
    { name: "Taco Bell: Chalupa Supreme, beef", serving: "1 item", cal: 350, p: 12, c: 32, f: 20, fiber: 4, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Chalupa Supreme® - Beef
    { name: "Taco Bell: Cheesy Gordita Crunch", serving: "1 item", cal: 480, p: 20, c: 44, f: 26, fiber: 6, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Cheesy Gordita Crunch
    { name: "Taco Bell: Mexican Pizza", serving: "1 item", cal: 530, p: 19, c: 51, f: 27, fiber: 8, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Mexican Pizza
    { name: "Taco Bell: Chicken Quesadilla", serving: "1 item", cal: 490, p: 26, c: 44, f: 23, fiber: 4, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Quesadilla - Chicken
    { name: "Taco Bell: Nachos BellGrande, beef", serving: "1 item", cal: 730, p: 17, c: 81, f: 38, fiber: 13, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Nachos BellGrande® - Beef
    { name: "Taco Bell: Cantina Chicken Bowl", serving: "1 item", cal: 580, p: 26, c: 55, f: 29, fiber: 11, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Cantina Chicken Bowl
    { name: "Taco Bell: Cantina Chicken Burrito", serving: "1 item", cal: 530, p: 24, c: 44, f: 28, fiber: 5, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Cantina Chicken Burrito
    { name: "Taco Bell: Cantina Chicken Crispy Taco", serving: "1 item", cal: 270, p: 15, c: 19, f: 15, fiber: 4, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Cantina Chicken Crispy Taco
    { name: "Taco Bell: Cantina Chicken Soft Taco", serving: "1 item", cal: 210, p: 12, c: 19, f: 10, fiber: 3, cat: "Restaurants", sub: "Taco Bell" }, // taconix: Cantina Chicken Soft Taco
    // Restaurants / Zaxby's
    { name: "Zaxby's: Chicken Fingerz", serving: "4 fingers, no sauce", cal: 320, p: 36, c: 12, f: 16, fiber: 0, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Chicken Finger (No Sauce), 1 Each
    { name: "Zaxby's: Chicken Fingerz", serving: "5 fingers, no sauce", cal: 420, p: 45, c: 16, f: 20, fiber: 0, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Chicken Finger (No Sauce), 5 Each
    { name: "Zaxby's: Grilled House Zalad", serving: "1 salad", cal: 560, p: 48, c: 34, f: 27, fiber: 5, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: The Grilled House Zalad
    { name: "Zaxby's: Grilled Cobb Zalad", serving: "1 salad", cal: 680, p: 58, c: 35, f: 35, fiber: 5, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: The Grilled Cobb Zalad
    { name: "Zaxby's: Grilled Asian Zensation Zalad", serving: "1 salad", cal: 530, p: 39, c: 54, f: 19, fiber: 7, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: The Grilled Asian Zensation Zalad
    { name: "Zaxby's: Zax Sauce", serving: "1 dip cup", cal: 150, p: 0, c: 4, f: 15, fiber: 0, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Zax Sauce Dip Cup
    { name: "Zaxby's: Crinkle fries", serving: "regular", cal: 330, p: 5, c: 47, f: 14, fiber: 5, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Crinkle Fries, Regular
    { name: "Zaxby's: Texas toast", serving: "1 slice", cal: 150, p: 3, c: 19, f: 7, fiber: 1, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Texas Toast, 1 slice
    { name: "Zaxby's: Grilled chicken sandwich", serving: "1 sandwich", cal: 470, p: 38, c: 35, f: 20, fiber: 3, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Grilled Chicken Sandwich Only
    { name: "Zaxby's: Signature sandwich with Zax Sauce", serving: "1 sandwich", cal: 600, p: 31, c: 45, f: 32, fiber: 2, cat: "Restaurants", sub: "Zaxby's" }, // zaxmenu: Signature Sandwich Only with Zax Sauce
    // Restaurants / Chinese
    { name: "Chinese: Panda Express Orange Chicken", serving: "1 entrée (6.2 oz)", cal: 560, p: 19, c: 63, f: 25, fiber: 1, cat: "Restaurants", sub: "Chinese" }, // Panda Express: The Original Orange Chicken®
    { name: "Chinese: Panda Express Honey Sesame Chicken", serving: "1 entrée (6.2 oz)", cal: 420, p: 16, c: 44, f: 20, fiber: 2, cat: "Restaurants", sub: "Chinese" }, // Panda Express: Honey Sesame Chicken Breast
    { name: "Chinese: Panda Express Broccoli Beef", serving: "1 entrée (6.3 oz)", cal: 190, p: 17, c: 14, f: 7, fiber: 2, cat: "Restaurants", sub: "Chinese" }, // Panda Express: Broccoli Beef
    { name: "Chinese: Panda Express Grilled Teriyaki Chicken", serving: "1 entrée (6.1 oz)", cal: 280, p: 38, c: 13, f: 9, fiber: 0, cat: "Restaurants", sub: "Chinese" }, // Panda Express: Grilled Teriyaki Chicken
    { name: "Chinese: Panda Express Fried Rice", serving: "1/2 side (6 oz)", cal: 305, p: 7.5, c: 54.5, f: 6.5, fiber: 1.5, cat: "Restaurants", sub: "Chinese" }, // Panda Express: Fried Rice
    { name: "Chinese: Panda Express White Rice", serving: "1/2 side (6 oz)", cal: 285, p: 5.5, c: 64.5, f: 0, fiber: 0, cat: "Restaurants", sub: "Chinese" }, // Panda Express: White Steamed Rice
    { name: "Chinese: Panda Express Chicken Egg Roll", serving: "1 roll", cal: 200, p: 6, c: 20, f: 10, fiber: 2, cat: "Restaurants", sub: "Chinese" }, // Panda Express: Chicken Egg Roll
    { name: "Chinese: Panda Express Cream Cheese Rangoon", serving: "3 pieces", cal: 190, p: 5, c: 24, f: 8, fiber: 2, cat: "Restaurants", sub: "Chinese" }, // Panda Express: Cream Cheese Rangoon
    { name: "Chinese: General Tso's chicken (estimate)", serving: "1/3 restaurant order (178 g)", cal: 526, p: 23, c: 42.8, f: 29.2, fiber: 1.6, cat: "Restaurants", sub: "Chinese" }, // USDA 167675 (178.33 g)
    { name: "Chinese: Chicken and broccoli (estimate)", serving: "4 oz chicken, 1 cup broccoli, 1 tsp oil", cal: 242, p: 38.9, c: 11.2, f: 4.7, fiber: 5.1, cat: "Restaurants", sub: "Chinese" }, // USDA 171477 (113.4 g) + USDA 169967 (156 g)
    { name: "Chinese: Vegetable lo mein (estimate)", serving: "1 cup", cal: 165, p: 6.5, c: 27.5, f: 3.2, fiber: 1.8, cat: "Restaurants", sub: "Chinese" }, // USDA 167677 (136 g)
    { name: "Chinese: Steamed dumplings (estimate)", serving: "4 dumplings", cal: 113, p: 6.9, c: 11.1, f: 4.6, fiber: 1.2, cat: "Restaurants", sub: "Chinese" }, // USDA 2708708 (100 g)
    // Restaurants / Japanese/Hibachi
    { name: "Japanese/Hibachi: Hibachi chicken", serving: "7 oz (204 kcal omitted)", cal: 280, p: 44, c: 1, f: 11, fiber: 0, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Hibachi Chicken
    { name: "Japanese/Hibachi: Benihana hibachi chicken", serving: "7 oz", cal: 280, p: 44, c: 1, f: 11, fiber: 0, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Hibachi Chicken
    { name: "Japanese/Hibachi: Benihana hibachi steak", serving: "7 oz", cal: 230, p: 32, c: 1, f: 11, fiber: 0, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Hibachi Steak
    { name: "Japanese/Hibachi: Benihana hibachi shrimp", serving: "14 shrimp", cal: 200, p: 38, c: 0, f: 5, fiber: 0, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Hibachi Shrimp
    { name: "Japanese/Hibachi: Benihana hibachi vegetable fried rice", serving: "6.9 oz", cal: 410, p: 9, c: 75, f: 8, fiber: 6, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Hibachi Vegetable Rice
    { name: "Japanese/Hibachi: Benihana hibachi vegetables", serving: "4 oz", cal: 40, p: 1, c: 6, f: 1, fiber: 2, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Hibachi Vegetables
    { name: "Japanese/Hibachi: Benihana yum yum sauce", serving: "2 Tbsp (1 oz)", cal: 170, p: 0, c: 2, f: 19, fiber: 0, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Benihana’s Original
    { name: "Japanese/Hibachi: Benihana ginger sauce", serving: "1 oz (about 2 Tbsp)", cal: 10, p: 2, c: 0, f: 0, fiber: 0, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Ginger Sauce
    { name: "Japanese/Hibachi: Benihana California roll", serving: "1 roll (7 oz)", cal: 280, p: 13, c: 55, f: 5, fiber: 5, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: California Roll
    { name: "Japanese/Hibachi: Benihana spicy tuna roll", serving: "1 roll (6 oz)", cal: 340, p: 13, c: 56, f: 6, fiber: 1, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Spicy Tuna Roll
    { name: "Japanese/Hibachi: Benihana edamame", serving: "1 serving (6 oz)", cal: 210, p: 18.4, c: 17, f: 8.8, fiber: 8.8, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Edamame
    { name: "Japanese/Hibachi: Benihana miso soup", serving: "1 bowl (6.45 oz)", cal: 30, p: 2, c: 4, f: 1, fiber: 1, cat: "Restaurants", sub: "Japanese/Hibachi" }, // Benihana: Miso Soup
    // Restaurants / McDonald's
    { name: "McDonald's: Egg McMuffin", serving: "1 sandwich", cal: 310, p: 17, c: 30, f: 13, fiber: 2, cat: "Restaurants", sub: "McDonald's" }, // mcdn: Egg McMuffin
    { name: "McDonald's: Big Mac", serving: "1 burger", cal: 580, p: 25, c: 45, f: 34, fiber: 3, cat: "Restaurants", sub: "McDonald's" }, // mcdn: Big Mac
    { name: "McDonald's: World Famous Fries", serving: "medium", cal: 320, p: 5, c: 43, f: 15, fiber: 4, cat: "Restaurants", sub: "McDonald's" }, // mcdn: World Famous Fries, Medium
    { name: "McDonald's: Chicken McNuggets", serving: "10 pieces", cal: 410, p: 23, c: 26, f: 24, fiber: 1, cat: "Restaurants", sub: "McDonald's" }, // mcdn: Chicken McNuggets, 10 Piece
    // Restaurants / Subway
    { name: "Subway: Fresh Fit turkey sub", serving: "6 inch, multigrain bread and vegetables", cal: 270, p: 20, c: 40, f: 4, fiber: 4, cat: "Restaurants", sub: "Subway" }, // Subway October 2026: 6" Oven Roasted Turkey (6 inch, multigrain bread and vegetables)
    { name: "Subway: Fresh Fit grilled chicken sub", serving: "6 inch, multigrain bread and vegetables", cal: 300, p: 26, c: 40, f: 5, fiber: 4, cat: "Restaurants", sub: "Subway" }, // Subway October 2026: 6" Grilled Chicken (6 inch, multigrain bread and vegetables)
    { name: "Subway: B.M.T. sub", serving: "6 inch", cal: 590, p: 26, c: 44, f: 35, fiber: 2, cat: "Restaurants", sub: "Subway" }, // Subway October 2026: 6" B.M.T.® (6 inch)
    // Restaurants / Wendy's
    { name: "Wendy's: Dave's Single", serving: "1 burger", cal: 560, p: 31, c: 37, f: 34, fiber: 2, cat: "Restaurants", sub: "Wendy's" }, // wendysnix: Dave's Single
    { name: "Wendy's: Chili", serving: "1 serving", cal: 280, p: 19, c: 24, f: 12, fiber: 3, cat: "Restaurants", sub: "Wendy's" }, // wendysnix: Chili
    { name: "Wendy's: Apple Pecan Salad", serving: "1 salad, no dressing", cal: 420, p: 30, c: 27, f: 22, fiber: 5, cat: "Restaurants", sub: "Wendy's" }, // wendysnix: Apple Pecan Salad, Entree
    // Restaurants / Panera
    { name: "Panera: Fuji Apple Chicken Salad", serving: "1/2 salad", cal: 350, p: 14, c: 24, f: 22, fiber: 3, cat: "Restaurants", sub: "Panera" }, // Panera November 2026: Fuji Apple Chicken Salad - Half
    { name: "Panera: Broccoli Cheddar soup", serving: "1 cup", cal: 280, p: 8, c: 17, f: 20, fiber: 1, cat: "Restaurants", sub: "Panera" }, // Panera November 2026: Broccoli Cheddar - Cup
    { name: "Panera: Homestyle Chicken Noodle Soup", serving: "1 bowl", cal: 180, p: 14, c: 21, f: 4.5, fiber: 0, cat: "Restaurants", sub: "Panera" }, // Panera November 2026: Homestyle Chicken Noodle Soup - Bowl
    // Restaurants / Pizza
    { name: "Pizza: Cheese pizza (estimate)", serving: "1 piece, large pizza", cal: 317, p: 13.6, c: 39.6, f: 11.5, fiber: 2.7, cat: "Restaurants", sub: "Pizza" }, // USDA 2708614 (119 g)
    { name: "Pizza: Pepperoni pizza (estimate)", serving: "1 piece (119 g)", cal: 336, p: 13.9, c: 38.1, f: 14.2, fiber: 2.7, cat: "Restaurants", sub: "Pizza" }, // USDA 2708638 (119 g)
    { name: "Pizza: Domino's pepperoni pizza, thin crust", serving: "1 slice", cal: 259, p: 11, c: 20.1, f: 15, fiber: 2.1, cat: "Restaurants", sub: "Pizza" }, // USDA 170370 (79 g)
  ];

  // Add or edit Coach Jamie's one-tap foods here. Use null for unknown values.
  const COACH_GOTO_FOODS = [
    { name: "Ryse Loaded Protein", serving: "1 scoop", cal: 149, p: 25, c: 4, f: 2.5, fiber: null, notes: "" },
    { name: "Unicity Unimate Raspberry Pomegranate", serving: "", cal: 15, p: null, c: 3, f: null, fiber: null, notes: "May help reduce cravings; take ~15 min before meals." },
    { name: "Unicity Balance", serving: "", cal: 15, p: null, c: 5, f: null, fiber: null, notes: "" },
    { name: "Oikos Greek Yogurt", serving: "", cal: 130, p: 20, c: 6, f: 3, fiber: null, notes: "" },
    { name: "Chobani Vanilla Coffee Creamer", serving: "", cal: 35, p: null, c: 5, f: 1.5, fiber: null, notes: "" },
    { name: "Olipop", serving: "", cal: 40, p: null, c: null, f: null, fiber: null, notes: "" },
    // Nutrition sources for the meal-planning foods below.
    // Annie's: calories, protein, and fat from Coach Jamie; carbs and fiber from Annie's official label,
    // matching 280 cal, 15 g protein, and 4 g fat:
    // https://www.annies.com/products/super-mac-shapes-real-aged-cheddar
    // USDA FoodData Central (https://fdc.nal.usda.gov/food-details/<FDC ID>/nutrients):
    // 171477 chicken breast, roasted: 6 oz cooked (1 oz = 28.35 g).
    // 169967 broccoli, cooked: 1 cup chopped = 156 g; used as the closest USDA value for oven-roasted broccoli.
    // 173573 avocado oil: 1 tsp = 4.5 g.
    // 168483 sweet potato, baked: 1 medium = 114 g.
    // 173410 butter, salted: 1 pat = 5 g.
    // 169249 green leaf lettuce: 2 cups shredded = 72 g.
    // 173420 feta: 1 oz.
    // 171417 vinegar and oil dressing: 1 Tbsp = 16 g.
    // 2634171 Mezzetta Kalamata pitted Greek olives (USDA branded label data): 4 olives = 35 cal,
    //        0 g protein, 3 g carbs, 3 g fat, 2 g fiber; scaled to 5 olives.
    // 172182 cottage cheese, low-fat 2%: 1/2 cup = 113 g.
    // 169238 kale, cooked: 1 cup = 118 g; used as the closest USDA value for wilted/sautéed kale.
    // Totals are calculated from unrounded values; calories are rounded to whole numbers and grams to 0.1 g.
    { name: "Annie's Protein Mac & Cheese", serving: "1 serving", cal: 280, p: 15, c: 45, f: 4, fiber: 6, notes: "" },
    { name: "Chicken Breast, baked", serving: "6 oz cooked", cal: 281, p: 52.8, c: 0, f: 6.1, fiber: 0, notes: "" },
    { name: "Broccoli, oven-roasted with avocado oil", serving: "1 cup, with ~1 tsp avocado oil", cal: 94, p: 3.7, c: 11.2, f: 5.1, fiber: 5.1, notes: "" },
    { name: "Sweet Potato, baked", serving: "1 medium", cal: 103, p: 2.3, c: 23.6, f: 0.2, fiber: 3.8, notes: "" },
    { name: "Real Butter", serving: "1 pat (~1 tsp)", cal: 36, p: 0, c: 0, f: 4.1, fiber: 0, notes: "" },
    { name: "Small Greek Salad", serving: "2 cups greens, 1 oz feta, 5 Kalamata olives, 1 Tbsp oil & vinegar dressing", cal: 202, p: 5, c: 7.3, f: 18, fiber: 3.4, notes: "" },
    { name: "Cottage Cheese, low-fat", serving: "1/2 cup (2% milkfat)", cal: 92, p: 11.8, c: 5.4, f: 2.6, fiber: 0, notes: "" },
    { name: "Kale, wilted/sautéed", serving: "1 cup, with ~1 tsp avocado oil", cal: 82, p: 3.5, c: 6.3, f: 5.9, fiber: 4.7, notes: "" }
  ];

  var state = {
    mode: "signin",
    user: null,
    profile: null,
    selectedDate: todayISO(),
    foods: [],
    scans: [],
    selectedFood: null,
    multiplier: 1,
    clients: [],
    selectedClient: null,
    coachDate: todayISO(),
    recovery: false,
    photos: {
      client: { front: null, side: null },
      coach: { front: null, side: null }
    },
    signedUrls: {},
    compareView: {
      client: { pose: "front" },
      coach: { pose: "front" }
    },
    scanner: null,
    scannerBusy: false
  };

  var PHOTO_BUCKET = "body-scan-photos";
  var SOURCE_LABELS = {
    manual: "Manual / tape",
    inbody: "InBody",
    etekcity: "Etekcity Smart Scale",
    smart_scale: "Smart scale",
    navy_estimate: "Navy estimate",
    clinic_scan: "Clinic scan",
    methreesixty: "MeThreeSixty 3D Scan"
  };

  var sb = null;

  function $(id) {
    return document.getElementById(id);
  }

  function todayISO() {
    var d = new Date();
    return toISODate(d);
  }

  function toISODate(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function shiftDate(iso, days) {
    var parts = iso.split("-").map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + days);
    return toISODate(d);
  }

  function escapeHtml(value) {
    // Build entities from character codes so publishing preserves HTML escaping.
    var codes = {
      "&": [38, 97, 109, 112, 59],
      "<": [38, 108, 116, 59],
      ">": [38, 103, 116, 59],
      '"': [38, 113, 117, 111, 116, 59],
      "'": [38, 35, 51, 57, 59]
    };
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return String.fromCharCode.apply(null, codes[ch]);
    });
  }

  function num(value, fallback) {
    var n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function banner(message, kind) {
    var el = $("global-banner");
    el.textContent = message || "";
    el.className = "banner" + (message ? " is-visible banner-" + (kind || "info") : "");
  }

  function friendlyError(error) {
    if (!error) return "Something went wrong. Please try again.";
    var msg = error.message || String(error);
    if (/invalid login/i.test(msg)) return "Email or password did not match. Please try again.";
    if (/email not confirmed/i.test(msg)) return "Please confirm your email, then sign in.";
    if (/already registered/i.test(msg) || /already been registered/i.test(msg)) {
      return "That email already has an account. Try signing in.";
    }
    if (/password/i.test(msg) && /least/i.test(msg)) return "Please use a password with at least 6 characters.";
    return msg;
  }

  function redirectUrl() {
    return window.location.origin + window.location.pathname;
  }

  function isCoach() {
    return state.user && state.user.id === COACH_ID;
  }

  function setAuthMode(mode) {
    state.mode = mode;
    var signup = mode === "signup";
    var forgot = mode === "forgot";
    $("tab-signin").setAttribute("aria-selected", mode === "signin" ? "true" : "false");
    $("tab-signup").setAttribute("aria-selected", signup ? "true" : "false");
    $("name-field").hidden = !signup;
    $("password-field").hidden = forgot;
    $("password").required = !forgot;
    $("full-name").required = signup;
    $("auth-title").textContent = forgot ? "Reset password" : signup ? "Create your account" : "Welcome back";
    $("auth-lead").textContent = forgot
      ? "Enter your email and we will send a reset link."
      : signup
        ? "Create a private tracker account with your email."
        : "Sign in to log today’s meals and check-ins.";
    $("auth-submit").textContent = forgot ? "Send reset link" : signup ? "Create Account" : "Sign In";
    $("forgot-btn").hidden = forgot;
    $("password").autocomplete = signup ? "new-password" : "current-password";
  }

  function showAuth() {
    if (!state.user && $("water-count")) clearPersonalTracking();
    $("auth-shell").hidden = false;
    $("app-shell").hidden = true;
    $("recovery-shell").hidden = true;
    $("sign-out-btn").hidden = true;
  }

  function showRecovery() {
    $("auth-shell").hidden = true;
    $("app-shell").hidden = true;
    $("recovery-shell").hidden = false;
    $("sign-out-btn").hidden = false;
  }

  function showApp() {
    $("auth-shell").hidden = true;
    $("recovery-shell").hidden = true;
    $("app-shell").hidden = false;
    $("sign-out-btn").hidden = false;
    $("tab-coach").hidden = !isCoach();
    $("main-tabs").classList.toggle("has-coach", isCoach());
  }

  function selectTab(name) {
    banner("");
    closeScanner();
    ["food", "scan", "coach"].forEach(function (key) {
      var selected = key === name;
      $("tab-" + key).setAttribute("aria-selected", selected ? "true" : "false");
      $("panel-" + key).hidden = !selected;
    });
  }

  async function upsertProfile(user, fullName) {
    var payload = {
      user_id: user.id,
      email: user.email || "",
      full_name: fullName || (user.user_metadata && user.user_metadata.full_name) || ""
    };
    var existing = await sb.from("tracker_profiles").select("user_id, full_name").eq("user_id", user.id).maybeSingle();
    if (existing.error) throw existing.error;
    if (existing.data) {
      var updates = { email: payload.email };
      if (payload.full_name && !existing.data.full_name) updates.full_name = payload.full_name;
      else if (payload.full_name && fullName) updates.full_name = payload.full_name;
      var updated = await sb.from("tracker_profiles").update(updates).eq("user_id", user.id);
      if (updated.error) throw updated.error;
    } else {
      var inserted = await sb.from("tracker_profiles").insert(payload);
      if (inserted.error) throw inserted.error;
    }
  }

  async function loadProfile() {
    var res = await sb.from("tracker_profiles").select("*").eq("user_id", state.user.id).maybeSingle();
    if (res.error) throw res.error;
    if (!res.data) {
      await upsertProfile(state.user);
      res = await sb.from("tracker_profiles").select("*").eq("user_id", state.user.id).maybeSingle();
      if (res.error) throw res.error;
    }
    state.profile = res.data;
    $("welcome-name").textContent = state.profile.full_name || "Welcome";
    $("welcome-email").textContent = state.profile.email || state.user.email || "";
    $("goal-note-display").textContent = state.profile.goal_note || "";
    $("goal-cal").value = state.profile.daily_calories;
    $("goal-protein").value = state.profile.daily_protein_g;
    $("goal-carbs").value = state.profile.daily_carbs_g;
    $("goal-fat").value = state.profile.daily_fat_g;
    $("profile-height").value = state.profile.height_in || "";
    $("profile-sex").value = state.profile.sex || "";
    fillNeedsForm();
    renderNeeds();
  }

  async function loadFoods() {
    var res = await sb
      .from("food_logs")
      .select("*")
      .eq("user_id", state.user.id)
      .eq("log_date", state.selectedDate)
      .order("created_at", { ascending: true });
    if (res.error) throw res.error;
    state.foods = res.data || [];
    renderMacros();
    renderDailyLog();
    loadWater(false);
  }

  async function loadScans(userId) {
    var res = await sb
      .from("body_scans")
      .select("*")
      .eq("user_id", userId)
      .order("scan_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (res.error) throw res.error;
    return res.data || [];
  }

  function loggedMacro(value) {
    return value == null ? "—" : round1(num(value, 0)) + "g";
  }

  function scaledNutrient(value, mult) {
    return value == null ? null : round1(value * mult);
  }

  function renderCoachGoToFoods() {
    $("coach-goto-list").innerHTML = COACH_GOTO_FOODS.map(function (food, idx) {
      var details = [];
      if (food.serving) details.push(food.serving);
      if (food.cal != null) details.push(food.cal + " cal");
      details.push("Protein " + loggedMacro(food.p), "Carbs " + loggedMacro(food.c), "Fat " + loggedMacro(food.f));
      return (
        '<button class="food-chip coach-goto-chip" type="button" data-goto-index="' + idx + '" aria-label="Log ' + escapeHtml(food.name + ', ' + details.join(', ')) + '">' +
        "<span><strong>" + escapeHtml(food.name) + "</strong><span>" +
        escapeHtml([food.serving, food.cal != null ? food.cal + " cal" : ""].filter(Boolean).join(" · ")) +
        "</span>" + macroLineHtml(food.p, food.c, food.f) +
        (food.notes ? '<span class="coach-goto-note">' + escapeHtml(food.notes) + "</span>" : "") +
        '</span><span class="coach-goto-add" aria-hidden="true">+</span></button>'
      );
    }).join("");
  }

  function totalsFor(rows) {
    return rows.reduce(
      function (acc, row) {
        acc.cal += num(row.calories, 0);
        acc.p += num(row.protein_g, 0);
        acc.c += num(row.carbs_g, 0);
        acc.f += num(row.fat_g, 0);
        acc.fiber += num(row.fiber_g, 0);
        return acc;
      },
      { cal: 0, p: 0, c: 0, f: 0, fiber: 0 }
    );
  }

  function renderMacros() {
    var t = totalsFor(state.foods);
    var goals = state.profile || {
      daily_calories: 1800,
      daily_protein_g: 130,
      daily_carbs_g: 175,
      daily_fat_g: 60
    };
    var items = [
      { label: "Calories", used: t.cal, goal: goals.daily_calories, unit: "" },
      { label: "Protein", used: t.p, goal: goals.daily_protein_g, unit: "g" },
      { label: "Carbs", used: t.c, goal: goals.daily_carbs_g, unit: "g" },
      { label: "Fat", used: t.f, goal: goals.daily_fat_g, unit: "g" }
    ];
    $("macro-dashboard").innerHTML = items
      .map(function (item) {
        var remaining = item.goal - item.used;
        var pct = item.goal > 0 ? Math.min(100, (item.used / item.goal) * 100) : 0;
        var over = item.used > item.goal;
        return (
          '<article class="macro-card">' +
          '<div class="macro-label">' +
          escapeHtml(item.label) +
          "</div>" +
          '<div class="macro-value">' +
          round1(item.used) +
          item.unit +
          "</div>" +
          '<div class="macro-sub">' +
          (remaining >= 0 ? round1(remaining) + item.unit + " remaining" : round1(Math.abs(remaining)) + item.unit + " over") +
          " · goal " +
          item.goal +
          item.unit +
          "</div>" +
          '<div class="bar' +
          (over ? " is-over" : "") +
          '"><span style="width:' +
          pct +
          '%"></span></div>' +
          "</article>"
        );
      })
      .join("");
    renderNeedsProgress();
  }

  function renderDailyLog() {
    var html = MEALS.map(function (meal) {
      var rows = state.foods.filter(function (row) {
        return row.meal_type === meal;
      });
      var t = totalsFor(rows);
      var body = rows.length
        ? rows
            .map(function (row) {
              return (
                '<div class="log-item">' +
                "<div><strong>" +
                escapeHtml(row.food_name) +
                "</strong>" +
                '<div class="log-macros">' +
                (row.serving_size ? escapeHtml(row.serving_size) + " · " : "") +
                round1(num(row.calories, 0)) +
                " cal</div>" +
                macroLineHtml(row.protein_g, row.carbs_g, row.fat_g) +
                "</div>" +
                '<button class="icon-btn" type="button" data-delete-food="' +
                escapeHtml(row.id) +
                '" aria-label="Delete ' +
                escapeHtml(row.food_name) +
                '">Delete</button>' +
                "</div>"
              );
            })
            .join("")
        : '<p class="empty-state">No foods logged yet.</p>';
      return (
        '<article class="meal-card"><div class="meal-head"><h3>' +
        MEAL_LABELS[meal] +
        "</h3><span>" +
        round1(t.cal) +
        " cal</span></div>" +
        (rows.length ? macroLineHtml(t.p, t.c, t.f) : "") +
        body +
        "</article>"
      );
    }).join("");
    $("daily-log").innerHTML = dailyTotalsHtml(state.foods) + html;
  }

  function dailyTotalsHtml(rows) {
    var t = totalsFor(rows);
    return '<div class="daily-totals"><strong>Daily total · ' + round1(t.cal) + ' cal</strong>' +
      macroLineHtml(t.p, t.c, t.f) + "</div>";
  }

  var FOOD_CATEGORIES = ["Breakfast", "Proteins", "Dairy & Eggs", "Carbs & Grains", "Fruits", "Veggies & Salad", "Fats/Oils/Dressings", "Snacks", "Drinks", "Restaurants"];
  var foodCategory = "All";
  var foodRestaurant = "";

  // Keep the original foods and their nutrition values, adding a category to each.
  FOODS.forEach(function (food, index) {
    if (food.cat) return;
    if (index <= 13) food.cat = "Proteins";
    else if (index <= 26) food.cat = "Dairy & Eggs";
    else if (index <= 32) food.cat = "Proteins";
    else if (index === 33) food.cat = "Snacks";
    else if (index <= 44) food.cat = "Carbs & Grains";
    else if (index <= 53) food.cat = "Fruits";
    else if (index === 54 || (index >= 57 && index <= 59)) food.cat = "Fats/Oils/Dressings";
    else if (index <= 63) food.cat = "Snacks";
    else food.cat = "Veggies & Salad";
  });

  function inFoodCategory(food, category) {
    if (category === "All" || food.cat === category) return true;
    if (category === "Breakfast") return food.cat !== "Restaurants" && (/^(egg|eggs|egg whites|greek yogurt|oats|oatmeal)/i.test(food.name));
    if (category === "Dairy & Eggs") return food.cat === "Breakfast" && /^(egg|eggs|egg whites|scrambled eggs)/i.test(food.name);
    if (category === "Drinks") return /^(Fairlife|Milk,|Unsweetened almond milk)/.test(food.name);
    return false;
  }

  function normalizeFoodSearch(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "").replace(/-/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  }

  function macroLineHtml(p, c, f) {
    return '<span class="food-macros"><span>Protein <b>' + escapeHtml(loggedMacro(p)) +
      '</b></span><span>Carbs <b>' + escapeHtml(loggedMacro(c)) +
      '</b></span><span>Fat <b>' + escapeHtml(loggedMacro(f)) + "</b></span></span>";
  }

  function renderFoodFilters() {
    $("food-categories").innerHTML = ["All"].concat(FOOD_CATEGORIES).map(function (category) {
      return '<button type="button" class="food-filter" data-food-category="' + escapeHtml(category) +
        '" aria-pressed="' + (foodCategory === category ? "true" : "false") + '">' + escapeHtml(category) + "</button>";
    }).join("");
    var showRestaurants = foodCategory === "Restaurants";
    $("food-restaurant-field").hidden = !showRestaurants;
    if (showRestaurants) {
      var restaurants = Array.from(new Set(FOODS.filter(function (food) { return food.cat === "Restaurants"; }).map(function (food) { return food.sub; }).filter(Boolean))).sort();
      $("food-restaurant").innerHTML = '<option value="">All restaurants</option>' + restaurants.map(function (name) {
        return '<option value="' + escapeHtml(name) + '"' + (foodRestaurant === name ? " selected" : "") + ">" + escapeHtml(name) + "</option>";
      }).join("");
    }
  }

  function renderSelectedFood() {
    var food = state.selectedFood;
    var el = $("selected-food-preview");
    el.hidden = !food;
    if (!food) {
      el.innerHTML = "";
      return;
    }
    var scaled = scaledFood(food, currentMultiplier());
    el.innerHTML = "<strong>Selected: " + escapeHtml(food.name) + "</strong><div>" +
      escapeHtml(scaled.serving_size) + " · <b>" + scaled.calories + " cal</b></div>" +
      macroLineHtml(scaled.protein_g, scaled.carbs_g, scaled.fat_g);
  }

  function renderLibrary(resetScroll) {
    renderFoodFilters();
    var q = normalizeFoodSearch(($("food-search").value || "").trim());
    var tokens = q ? q.split(/\s+/) : [];
    var list = FOODS.filter(function (food) {
      if (!inFoodCategory(food, foodCategory)) return false;
      if (foodCategory === "Restaurants" && foodRestaurant && food.sub !== foodRestaurant) return false;
      if (!q) return true;
      var aliases = "";
      if (food.cat === "Drinks" && /coke|soda|pepper|sprite|pepsi/i.test(food.name)) aliases = " soda pop soft drink cola";
      if (/unsweetened/i.test(food.name)) aliases += " unsweet";
      var text = normalizeFoodSearch([food.name, food.serving, food.cat, food.sub || "", aliases].join(" "));
      var compact = text.replace(/ /g, "");
      return tokens.every(function (token) { return text.indexOf(token) !== -1 || (token.length >= 4 && compact.indexOf(token) !== -1); }) ||
        compact.indexOf(q.replace(/ /g, "")) !== -1;
    });
    var container = $("food-library");
    var scroll = resetScroll === true ? 0 : container.scrollTop;
    if (foodCategory === "All" || foodCategory === "Restaurants") {
      list = list.slice().sort(function (a, b) {
        var diff = FOOD_CATEGORIES.indexOf(a.cat) - FOOD_CATEGORIES.indexOf(b.cat);
        if (diff) return diff;
        if (a.cat === "Restaurants") return (a.sub || "").localeCompare(b.sub || "");
        return 0;
      });
    } else {
      list = list.slice().sort(function (a, b) {
        return Number(b.cat === foodCategory) - Number(a.cat === foodCategory);
      });
    }
    var previousGroup = "";
    var html = "";
    list.forEach(function (food) {
      var group = food.cat === "Restaurants" ? "Restaurants · " + food.sub : food.cat;
      if (group !== previousGroup) {
        html += '<div class="food-group-label">' + escapeHtml(group) + "</div>";
        previousGroup = group;
      }
      var selected = state.selectedFood === food;
      html += '<button class="food-chip library-food' + (selected ? " is-selected" : "") + '" type="button" aria-pressed="' + (selected ? "true" : "false") +
        '" data-food-index="' + FOODS.indexOf(food) + '"><span><strong>' + escapeHtml(food.name) +
        '</strong><span class="food-serving">' + escapeHtml(food.serving) + '</span>' +
        macroLineHtml(food.p, food.c, food.f) + '</span><span class="food-calories">' + food.cal + " cal</span></button>";
    });
    container.innerHTML = html;
    $("food-results-count").textContent = list.length + (list.length === 1 ? " food" : " foods");
    if (!list.length) {
      container.innerHTML = '<p class="empty-state">No matching foods. Try another search, choose All, or use a custom entry.</p>';
    }
    container.scrollTop = scroll;
    renderSelectedFood();
  }

  function scaledFood(food, mult) {
    return {
      food_name: food.name,
      serving_size: (mult === 1 ? (food.serving || "") : mult + " × " + (food.serving || "serving")),
      calories: scaledNutrient(food.cal, mult),
      protein_g: scaledNutrient(food.p, mult),
      carbs_g: scaledNutrient(food.c, mult),
      fat_g: scaledNutrient(food.f, mult),
      fiber_g: scaledNutrient(food.fiber, mult)
    };
  }

  function currentMultiplier() {
    var custom = num($("custom-mult").value, state.multiplier);
    return custom > 0 ? custom : state.multiplier;
  }

  async function insertFood(entry) {
    var payload = {
      user_id: state.user.id,
      log_date: entry.log_date || state.selectedDate,
      meal_type: entry.meal_type,
      food_name: entry.food_name,
      serving_size: entry.serving_size || "",
      calories: entry.calories,
      protein_g: entry.protein_g,
      carbs_g: entry.carbs_g,
      fat_g: entry.fat_g,
      fiber_g: entry.fiber_g === null ? null : (entry.fiber_g || 0),
      notes: entry.notes || ""
    };
    var res = await sb.from("food_logs").insert(payload);
    if (res.error) throw res.error;
    if (entry.log_date && state.selectedDate !== entry.log_date) {
      state.selectedDate = entry.log_date;
      $("log-date").value = entry.log_date;
    }
    await loadFoods();
    banner("Logged " + payload.food_name + ".", "ok");
  }

  function bmiFrom(weight, height) {
    if (!weight || !height) return null;
    return round1((weight / (height * height)) * 703);
  }

  function navyEstimate() {
    var height = num($("profile-height").value || (state.profile && state.profile.height_in), 0);
    var sex = $("profile-sex").value || (state.profile && state.profile.sex) || "";
    var neck = num($("scan-neck").value, 0);
    var waist = num($("scan-waist").value, 0);
    var hips = num($("scan-hips").value, 0);
    var weight = num($("scan-weight").value, 0);
    if (!height || !sex || !neck || !waist || (sex === "female" && !hips)) {
      throw new Error("Add height and sex in Macro Goals, plus neck, waist, and hips for women.");
    }
    var bf;
    if (sex === "male") {
      if (waist - neck <= 0) throw new Error("Waist needs to be larger than neck for this estimate.");
      bf = 86.01 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
    } else {
      if (waist + hips - neck <= 0) throw new Error("Please check waist, hips, and neck measurements.");
      bf = 163.205 * Math.log10(waist + hips - neck) - 97.684 * Math.log10(height) - 78.387;
    }
    bf = Math.max(2, Math.min(75, round1(bf)));
    $("scan-bf").value = bf;
    $("scan-source").value = "navy_estimate";
    if (weight) {
      var lean = round1(weight * (1 - bf / 100));
      $("scan-muscle").value = lean;
      var bmi = bmiFrom(weight, height);
      if (bmi) $("scan-bmi").value = bmi;
    }
    banner("Navy estimate filled in: about " + bf + "% body fat. Save the check-in when you are ready.", "ok");
  }

  function deltaBadge(current, previous, invert) {
    if (current == null || previous == null) return '<span class="delta">First scan</span>';
    var diff = round1(current - previous);
    if (diff === 0) return '<span class="delta">No change</span>';
    var improved = invert ? diff < 0 : diff > 0;
    var cls = improved ? "down" : "up";
    var sign = diff > 0 ? "+" : "";
    return '<span class="delta ' + cls + '">' + sign + diff + "</span>";
  }

  async function renderScanSummary(scans, statsId, chartId, historyId, allowDelete, compareId, kind) {
    var latest = scans[0];
    var prev = scans[1];
    var stats = [
      { key: "weight_lbs", label: "Weight", unit: " lbs", invert: true },
      { key: "body_fat_pct", label: "Body fat", unit: "%", invert: true },
      { key: "muscle_mass_lbs", label: "Muscle", unit: " lbs", invert: false },
      { key: "waist_in", label: "Waist", unit: " in", invert: true }
    ];
    $(statsId).innerHTML = stats
      .map(function (item) {
        var value = latest ? latest[item.key] : null;
        return (
          '<article class="stat-card"><div class="stat-label">' +
          item.label +
          '</div><div class="stat-value">' +
          (value == null ? "—" : round1(num(value, 0)) + item.unit) +
          "</div>" +
          deltaBadge(value == null ? null : num(value, 0), prev && prev[item.key] != null ? num(prev[item.key], 0) : null, item.invert) +
          "</article>"
        );
      })
      .join("");

    $(chartId).innerHTML = buildChart(scans.slice().reverse());
    if (!scans.length) {
      $(historyId).innerHTML = '<p class="empty-state">No check-ins yet. Your first scan will show up here.</p>';
      if (compareId) {
        $(compareId).hidden = true;
        $(compareId).innerHTML = "";
      }
      return;
    }
    $(historyId).innerHTML = scans
      .map(function (scan) {
        var thumbs = "";
        if (scan.front_photo_path || scan.side_photo_path) {
          thumbs =
            '<div class="scan-thumbs">' +
            (scan.front_photo_path
              ? '<figure><img data-photo-path="' + escapeHtml(scan.front_photo_path) + '" alt="Front progress photo"><figcaption>Front</figcaption></figure>'
              : "") +
            (scan.side_photo_path
              ? '<figure><img data-photo-path="' + escapeHtml(scan.side_photo_path) + '" alt="Side progress photo"><figcaption>Side</figcaption></figure>'
              : "") +
            "</div>";
        }
        return (
          '<article class="scan-card"><div class="scan-meta"><div><strong>' +
          escapeHtml(scan.scan_date) +
          "</strong><div class=\"muted\">" +
          escapeHtml(SOURCE_LABELS[scan.scan_source] || scan.scan_source || "Manual / tape") +
          "</div></div>" +
          (allowDelete
            ? '<button class="icon-btn" type="button" data-delete-scan="' +
              escapeHtml(scan.id) +
              '">Delete</button>'
            : "") +
          "</div><p class=\"log-macros\">" +
          [
            scan.weight_lbs != null ? round1(scan.weight_lbs) + " lbs" : null,
            scan.body_fat_pct != null ? round1(scan.body_fat_pct) + "% fat" : null,
            scan.muscle_mass_lbs != null ? round1(scan.muscle_mass_lbs) + " lbs muscle" : null,
            scan.skeletal_muscle_pct != null ? round1(scan.skeletal_muscle_pct) + "% skeletal muscle" : null,
            scan.water_pct != null ? round1(scan.water_pct) + "% water" : null,
            scan.visceral_fat != null ? "visceral fat " + round1(scan.visceral_fat) : null,
            scan.bmr != null ? "BMR " + Math.round(scan.bmr) + " kcal" : null,
            scan.metabolic_age != null ? "metabolic age " + scan.metabolic_age : null,
            scan.bmi != null ? "BMI " + round1(scan.bmi) : null,
            scan.bone_mass_lbs != null ? round1(scan.bone_mass_lbs) + " lbs bone" : null,
            scan.protein_pct != null ? round1(scan.protein_pct) + "% protein" : null,
            scan.subcutaneous_fat_pct != null ? round1(scan.subcutaneous_fat_pct) + "% subcutaneous fat" : null,
            scan.fat_free_weight_lbs != null ? round1(scan.fat_free_weight_lbs) + " lbs fat-free" : null,
            scan.waist_in != null ? "waist " + round1(scan.waist_in) + " in" : null,
            scan.hips_in != null ? "hips " + round1(scan.hips_in) + " in" : null,
            scan.right_calf_in != null ? "right calf " + round1(scan.right_calf_in) + " in" : null,
            scan.left_calf_in != null ? "left calf " + round1(scan.left_calf_in) + " in" : null
          ]
            .filter(Boolean)
            .join(" · ") +
          "</p>" +
          thumbs +
          "</article>"
        );
      })
      .join("");
    await hydrateSignedImages($(historyId));
    if (compareId) await renderCompare(scans, compareId, kind || "client");
  }

  function buildChart(scans) {
    if (!scans.length) {
      return '<p class="empty-state">Trend chart appears after your first check-in.</p>';
    }
    var w = 640;
    var h = 72;
    var padX = 18;
    var series = [
      { key: "weight_lbs", color: "#e8358a", label: "Weight (lbs)" },
      { key: "body_fat_pct", color: "#141216", label: "Body fat %" },
      { key: "waist_in", color: "#9b145c", label: "Waist (in)" }
    ];
    return series
      .map(function (s) {
        var pts = scans
          .map(function (scan, i) {
            return scan[s.key] == null ? null : { i: i, v: num(scan[s.key], 0) };
          })
          .filter(Boolean);
        var latest = pts.length ? pts[pts.length - 1].v : "—";
        var body = '<p class="empty-state">No values yet</p>';
        if (pts.length) {
          var vals = pts.map(function (p) {
            return p.v;
          });
          var min = Math.min.apply(null, vals);
          var max = Math.max.apply(null, vals);
          if (min === max) {
            min -= 1;
            max += 1;
          }
          var coords = pts.map(function (p) {
            var x = padX + (scans.length === 1 ? (w - padX * 2) / 2 : (p.i / (scans.length - 1)) * (w - padX * 2));
            var y = 54 - ((p.v - min) / (max - min)) * 36;
            return { x: x, y: y };
          });
          var d = coords
            .map(function (p, idx) {
              return (idx ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1);
            })
            .join(" ");
          var dots = coords
            .map(function (p) {
              return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="' + s.color + '"></circle>';
            })
            .join("");
          body =
            '<svg viewBox="0 0 ' +
            w +
            " " +
            h +
            '" role="img" aria-label="' +
            escapeHtml(s.label) +
            ' trend"><path d="' +
            d +
            '" fill="none" stroke="' +
            s.color +
            '" stroke-width="4"></path>' +
            dots +
            "</svg>";
        }
        return (
          '<div class="spark-row"><div class="spark-head"><span>' +
          escapeHtml(s.label) +
          "</span><strong style=\"color:" +
          s.color +
          '">' +
          latest +
          "</strong></div>" +
          body +
          "</div>"
        );
      })
      .join("");
  }

  function photoSlot(kind) {
    return kind === "coach" ? state.photos.coach : state.photos.client;
  }

  function photoIds(kind) {
    if (kind === "coach") {
      return {
        frontInput: "coach-scan-front-photo",
        sideInput: "coach-scan-side-photo",
        frontPreview: "coach-scan-front-preview",
        sidePreview: "coach-scan-side-preview",
        frontClear: "coach-scan-front-clear",
        sideClear: "coach-scan-side-clear"
      };
    }
    return {
      frontInput: "scan-front-photo",
      sideInput: "scan-side-photo",
      frontPreview: "scan-front-preview",
      sidePreview: "scan-side-preview",
      frontClear: "scan-front-clear",
      sideClear: "scan-side-clear"
    };
  }

  function clearPhoto(kind, pose) {
    var slot = photoSlot(kind);
    var ids = photoIds(kind);
    if (slot[pose] && slot[pose].previewUrl) URL.revokeObjectURL(slot[pose].previewUrl);
    slot[pose] = null;
    $(ids[pose + "Input"]).value = "";
    $(ids[pose + "Preview"]).hidden = true;
    $(ids[pose + "Preview"]).removeAttribute("src");
    $(ids[pose + "Clear"]).hidden = true;
  }

  function clearPhotoSet(kind) {
    clearPhoto(kind, "front");
    clearPhoto(kind, "side");
  }

  function loadImageElement(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Please choose a JPEG, PNG, or WebP photo."));
      };
      img.src = url;
    });
  }

  async function compressPhoto(file) {
    if (!file) return null;
    var source;
    if (window.createImageBitmap) {
      try {
        source = await createImageBitmap(file);
      } catch (err) {
        source = await loadImageElement(file);
      }
    } else {
      source = await loadImageElement(file);
    }
    var width = source.width;
    var height = source.height;
    var longest = Math.max(width, height);
    var scale = longest > 1200 ? 1200 / longest : 1;
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    var ctx = canvas.getContext("2d");
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    if (source.close) source.close();
    var blob = await new Promise(function (resolve, reject) {
      canvas.toBlob(
        function (result) {
          if (result) resolve(result);
          else reject(new Error("Could not prepare that photo. Please try another image."));
        },
        "image/jpeg",
        0.85
      );
    });
    return blob;
  }

  async function setPhotoFromInput(kind, pose, file) {
    if (!file) {
      clearPhoto(kind, pose);
      return;
    }
    var blob = await compressPhoto(file);
    var slot = photoSlot(kind);
    var ids = photoIds(kind);
    if (slot[pose] && slot[pose].previewUrl) URL.revokeObjectURL(slot[pose].previewUrl);
    var previewUrl = URL.createObjectURL(blob);
    slot[pose] = { blob: blob, previewUrl: previewUrl };
    $(ids[pose + "Preview"]).src = previewUrl;
    $(ids[pose + "Preview"]).hidden = false;
    $(ids[pose + "Clear"]).hidden = false;
  }

  async function uploadScanPhoto(userId, pose, blob, stamp) {
    var path = userId + "/" + stamp + "-" + pose + ".jpg";
    var res = await sb.storage.from(PHOTO_BUCKET).upload(path, blob, {
      contentType: "image/jpeg",
      upsert: false
    });
    if (res.error) throw res.error;
    return path;
  }

  async function attachPhotosToPayload(payload, userId, kind) {
    var slot = photoSlot(kind);
    var stamp = Date.now();
    var uploaded = [];
    try {
      if (slot.front) {
        payload.front_photo_path = await uploadScanPhoto(userId, "front", slot.front.blob, stamp);
        uploaded.push(payload.front_photo_path);
      }
      if (slot.side) {
        payload.side_photo_path = await uploadScanPhoto(userId, "side", slot.side.blob, stamp);
        uploaded.push(payload.side_photo_path);
      }
      return uploaded;
    } catch (err) {
      if (uploaded.length) await sb.storage.from(PHOTO_BUCKET).remove(uploaded);
      throw err;
    }
  }

  async function signedPhotoUrl(path) {
    if (!path) return "";
    if (state.signedUrls[path]) return state.signedUrls[path];
    var res = await sb.storage.from(PHOTO_BUCKET).createSignedUrl(path, 3600);
    if (res.error) throw res.error;
    state.signedUrls[path] = res.data.signedUrl;
    return res.data.signedUrl;
  }

  async function hydrateSignedImages(root) {
    var images = root.querySelectorAll("img[data-photo-path]");
    for (var i = 0; i < images.length; i++) {
      var img = images[i];
      var path = img.getAttribute("data-photo-path");
      try {
        img.src = await signedPhotoUrl(path);
        img.hidden = false;
      } catch (err) {
        img.alt = "Photo unavailable";
      }
    }
  }

  function scansWithPhotos(scans) {
    return scans.filter(function (scan) {
      return scan.front_photo_path || scan.side_photo_path;
    });
  }

  async function renderCompare(scans, compareId, kind) {
    var el = $(compareId);
    var photoScans = scansWithPhotos(scans).slice().sort(function (a, b) {
      return a.scan_date < b.scan_date ? -1 : a.scan_date > b.scan_date ? 1 : 0;
    });
    if (photoScans.length < 2) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    var view = state.compareView[kind];
    var beforeId = view.beforeId || photoScans[0].id;
    var afterId = view.afterId || photoScans[photoScans.length - 1].id;
    if (!photoScans.some(function (scan) { return scan.id === beforeId; })) beforeId = photoScans[0].id;
    if (!photoScans.some(function (scan) { return scan.id === afterId; })) afterId = photoScans[photoScans.length - 1].id;
    view.beforeId = beforeId;
    view.afterId = afterId;
    var pose = view.pose === "side" ? "side" : "front";
    var before = photoScans.find(function (scan) { return scan.id === beforeId; });
    var after = photoScans.find(function (scan) { return scan.id === afterId; });
    var beforePath = pose === "side" ? before.side_photo_path : before.front_photo_path;
    var afterPath = pose === "side" ? after.side_photo_path : after.front_photo_path;
    el.hidden = false;
    el.innerHTML =
      "<h3>Before &amp; After</h3>" +
      '<p class="help-text">Compare two check-ins with progress photos.</p>' +
      '<div class="form-grid two">' +
      '<div class="field"><label for="' + compareId + '-before">Before</label><select id="' + compareId + '-before" data-compare-before="' + kind + '">' +
      photoScans.map(function (scan) {
        return '<option value="' + escapeHtml(scan.id) + '"' + (scan.id === beforeId ? " selected" : "") + ">" + escapeHtml(scan.scan_date) + "</option>";
      }).join("") +
      "</select></div>" +
      '<div class="field"><label for="' + compareId + '-after">After</label><select id="' + compareId + '-after" data-compare-after="' + kind + '">' +
      photoScans.map(function (scan) {
        return '<option value="' + escapeHtml(scan.id) + '"' + (scan.id === afterId ? " selected" : "") + ">" + escapeHtml(scan.scan_date) + "</option>";
      }).join("") +
      "</select></div></div>" +
      '<div class="compare-toggle" role="group" aria-label="Photo angle">' +
      '<button class="btn-tracker-line" type="button" data-compare-pose="front" data-compare-kind="' + kind + '" aria-pressed="' + (pose === "front" ? "true" : "false") + '">Front</button>' +
      '<button class="btn-tracker-line" type="button" data-compare-pose="side" data-compare-kind="' + kind + '" aria-pressed="' + (pose === "side" ? "true" : "false") + '">Side</button>' +
      "</div>" +
      '<div class="compare-photos">' +
      "<figure><figcaption>" + escapeHtml(before.scan_date) + "</figcaption>" +
      (beforePath ? '<img data-photo-path="' + escapeHtml(beforePath) + '" alt="Before ' + pose + ' photo">' : '<p class="empty-state">No ' + pose + " photo</p>") +
      "</figure>" +
      "<figure><figcaption>" + escapeHtml(after.scan_date) + "</figcaption>" +
      (afterPath ? '<img data-photo-path="' + escapeHtml(afterPath) + '" alt="After ' + pose + ' photo">' : '<p class="empty-state">No ' + pose + " photo</p>") +
      "</figure></div>";
    await hydrateSignedImages(el);
  }

  function scanPayloadFrom(prefix, userId) {
    function val(id) {
      var el = $(prefix + id);
      if (!el || el.value === "") return null;
      return num(el.value, null);
    }
    var height = state.selectedClient && prefix === "coach-scan-"
      ? num(state.selectedClient.height_in, 0)
      : num($("profile-height").value || (state.profile && state.profile.height_in), 0);
    var weight = val("weight");
    var bmi = val("bmi");
    if (!bmi && weight && height) bmi = bmiFrom(weight, height);
    return {
      user_id: userId,
      scan_date: $(prefix + "date").value || todayISO(),
      scan_source: $(prefix + "source").value,
      weight_lbs: weight,
      body_fat_pct: val("bf"),
      muscle_mass_lbs: val("muscle"),
      bmi: bmi,
      water_pct: val("water"),
      visceral_fat: val("visceral"),
      metabolic_age: val("metage"),
      skeletal_muscle_pct: val("skeletal"),
      bmr: val("bmr") == null ? null : Math.round(val("bmr")),
      bone_mass_lbs: val("bone"),
      protein_pct: val("protein"),
      subcutaneous_fat_pct: val("subcut"),
      fat_free_weight_lbs: val("fatfree"),
      neck_in: val("neck"),
      chest_in: val("chest"),
      waist_in: val("waist"),
      hips_in: val("hips"),
      right_arm_in: val("rarm"),
      left_arm_in: val("larm"),
      right_thigh_in: val("rthigh"),
      left_thigh_in: val("lthigh"),
      right_calf_in: val("rcalf"),
      left_calf_in: val("lcalf"),
      notes: $(prefix + "notes").value || ""
    };
  }

  async function refreshScans() {
    state.scans = await loadScans(state.user.id);
    if (state.profile && !state.profile.current_weight_lbs && !$("needs-weight").value) {
      $("needs-weight").value = latestScanWeight() || "";
    }
    updateScanWeightHint();
    await renderScanSummary(state.scans, "scan-stats", "scan-chart", "scan-history", true, "scan-compare", "client");
  }

  async function loadClients() {
    var res = await sb.from("tracker_profiles").select("*").order("full_name", { ascending: true });
    if (res.error) throw res.error;
    state.clients = (res.data || []).filter(function (row) {
      return row.user_id !== COACH_ID;
    });
    renderClients();
  }

  function renderClients() {
    var q = ($("client-search").value || "").trim().toLowerCase();
    var list = state.clients.filter(function (client) {
      var hay = ((client.full_name || "") + " " + (client.email || "")).toLowerCase();
      return !q || hay.indexOf(q) !== -1;
    });
    if (!list.length) {
      $("client-list").innerHTML = '<p class="empty-state">No clients match that search yet.</p>';
      return;
    }
    $("client-list").innerHTML = list
      .map(function (client) {
        var selected = state.selectedClient && state.selectedClient.user_id === client.user_id;
        return (
          '<button class="client-card' +
          (selected ? " is-selected" : "") +
          '" type="button" data-client-id="' +
          escapeHtml(client.user_id) +
          '"><strong>' +
          escapeHtml(client.full_name || "Client") +
          "</strong><div class=\"muted\">" +
          escapeHtml(client.email || "") +
          "</div></button>"
        );
      })
      .join("");
  }

  async function openClient(userId) {
    var client = state.clients.find(function (row) {
      return row.user_id === userId;
    });
    if (!client) return;
    state.selectedClient = client;
    renderClients();
    $("coach-detail").hidden = false;
    $("coach-client-name").textContent = client.full_name || "Client";
    $("coach-client-email").textContent = client.email || "";
    $("coach-cal").value = client.daily_calories;
    $("coach-protein").value = client.daily_protein_g;
    $("coach-carbs").value = client.daily_carbs_g;
    $("coach-fat").value = client.daily_fat_g;
    $("coach-goal-note").value = client.goal_note || "";
    $("coach-log-date").value = state.coachDate;
    await refreshCoachFood();
    var scans = await loadScans(userId);
    await renderScanSummary(scans, "coach-scan-stats", "coach-scan-chart", "coach-scan-history", false, "coach-scan-compare", "coach");
  }

  async function refreshCoachFood() {
    if (!state.selectedClient) return;
    loadCoachWater();
    var dayRes = await sb
      .from("food_logs")
      .select("*")
      .eq("user_id", state.selectedClient.user_id)
      .eq("log_date", state.coachDate)
      .order("created_at", { ascending: true });
    if (dayRes.error) throw dayRes.error;
    var rows = dayRes.data || [];
    $("coach-food-log").innerHTML = dailyTotalsHtml(rows) + MEALS.map(function (meal) {
      var mealRows = rows.filter(function (row) {
        return row.meal_type === meal;
      });
      var t = totalsFor(mealRows);
      var body = mealRows.length
        ? mealRows
            .map(function (row) {
              return (
                '<div class="log-item"><div><strong>' +
                escapeHtml(row.food_name) +
                '</strong><div class="log-macros">' +
                (row.serving_size ? escapeHtml(row.serving_size) + " · " : "") +
                round1(num(row.calories, 0)) +
                " cal</div>" +
                macroLineHtml(row.protein_g, row.carbs_g, row.fat_g) +
                "</div></div>"
              );
            })
            .join("")
        : '<p class="empty-state">Nothing logged.</p>';
      return (
        '<article class="meal-card"><div class="meal-head"><h3>' +
        MEAL_LABELS[meal] +
        "</h3><span>" +
        round1(t.cal) +
        " cal</span></div>" +
        (mealRows.length ? macroLineHtml(t.p, t.c, t.f) : "") +
        body +
        "</article>"
      );
    }).join("");

    var start = shiftDate(state.coachDate, -6);
    var weekRes = await sb
      .from("food_logs")
      .select("log_date, calories, protein_g, carbs_g, fat_g")
      .eq("user_id", state.selectedClient.user_id)
      .gte("log_date", start)
      .lte("log_date", state.coachDate);
    if (weekRes.error) throw weekRes.error;
    var byDay = {};
    (weekRes.data || []).forEach(function (row) {
      if (!byDay[row.log_date]) byDay[row.log_date] = [];
      byDay[row.log_date].push(row);
    });
    var days = [];
    for (var i = 0; i < 7; i++) days.push(shiftDate(start, i));
    $("coach-week-summary").innerHTML =
      '<table class="week-table"><thead><tr><th>Date</th><th>Cal</th><th>P</th><th>C</th><th>F</th></tr></thead><tbody>' +
      days
        .map(function (day) {
          var t = totalsFor(byDay[day] || []);
          return (
            "<tr><td>" +
            day +
            "</td><td>" +
            round1(t.cal) +
            "</td><td>" +
            round1(t.p) +
            "</td><td>" +
            round1(t.c) +
            "</td><td>" +
            round1(t.f) +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  async function afterAuth(session, fullName) {
    state.user = session.user;
    await upsertProfile(state.user, fullName);
    await loadProfile();
    $("log-date").value = state.selectedDate;
    $("scan-date").value = todayISO();
    $("coach-log-date").value = state.coachDate;
    $("coach-scan-date").value = todayISO();
    await loadFoods();
    await refreshScans();
    if (isCoach()) await loadClients();
    showApp();
    selectTab("food");
  }

  async function handleSession(session) {
    if (state.recovery) {
      showRecovery();
      return;
    }
    if (!session) {
      state.user = null;
      showAuth();
      return;
    }
    try {
      await afterAuth(session);
    } catch (err) {
      banner(friendlyError(err), "error");
      showApp();
    }
  }

  function nutrientValue(nutriments, servingKey, hundredKey) {
    if (!nutriments) return { value: 0, per: "100g" };
    if (nutriments[servingKey] != null && nutriments[servingKey] !== "") {
      return { value: num(nutriments[servingKey], 0), per: "serving" };
    }
    return { value: num(nutriments[hundredKey], 0), per: "100g" };
  }

  function setBarcodeNote(message, show) {
    var note = $("barcode-fill-note");
    note.hidden = !show;
    note.textContent = message || "";
  }

  async function stopScanner() {
    var scanner = state.scanner;
    state.scanner = null;
    if (!scanner) return;
    try {
      if (scanner.isScanning) await scanner.stop();
    } catch (err) {
      /* Camera may already be closed. */
    }
    try {
      scanner.clear();
    } catch (err) {
      /* Reader node may already be empty. */
    }
  }

  async function closeScanner() {
    $("scanner-modal").hidden = true;
    await stopScanner();
    state.scannerBusy = false;
  }

  async function startScanner() {
    $("scanner-status").textContent = "Starting camera…";
    if (!window.Html5Qrcode) {
      $("scanner-status").textContent = "Camera scanner could not load. Type the barcode number below.";
      return;
    }
    await stopScanner();
    var formats = window.Html5QrcodeSupportedFormats || {};
    var scanner = new Html5Qrcode("barcode-reader", {
      formatsToSupport: [formats.UPC_A, formats.UPC_E, formats.EAN_13, formats.EAN_8].filter(function (value) {
        return value != null;
      }),
      verbose: false
    });
    state.scanner = scanner;
    try {
      await scanner.start(
        { facingMode: "environment" },
        { fps: 8, qrbox: { width: 240, height: 120 } },
        function (decoded) {
          if (state.scannerBusy) return;
          handleBarcode(decoded);
        },
        function () {}
      );
      $("scanner-status").textContent = "Hold the barcode steady in the frame.";
    } catch (err) {
      await stopScanner();
      $("scanner-status").textContent = "Camera unavailable. Type the barcode number below.";
    }
  }

  async function openScanner() {
    $("scanner-modal").hidden = false;
    $("manual-barcode").value = "";
    await startScanner();
    $("manual-barcode").focus();
  }

  function fillCustomFoodFromProduct(product, code) {
    var nutriments = product.nutriments || {};
    var calories = nutrientValue(nutriments, "energy-kcal_serving", "energy-kcal_100g");
    var protein = nutrientValue(nutriments, "proteins_serving", "proteins_100g");
    var carbs = nutrientValue(nutriments, "carbohydrates_serving", "carbohydrates_100g");
    var fat = nutrientValue(nutriments, "fat_serving", "fat_100g");
    var fiber = nutrientValue(nutriments, "fiber_serving", "fiber_100g");
    var perServing = [calories, protein, carbs, fat, fiber].some(function (item) {
      return item.per === "serving";
    });
    var name = product.product_name || "Scanned food";
    if (product.brands) name += " (" + product.brands + ")";
    $("custom-meal").value = $("quick-meal").value || "snack";
    $("custom-name").value = name.slice(0, 120);
    $("custom-serving").value = perServing ? product.serving_size || "1 serving" : "100 g";
    $("custom-cal").value = round1(calories.value);
    $("custom-protein").value = round1(protein.value);
    $("custom-carbs").value = round1(carbs.value);
    $("custom-fat").value = round1(fat.value);
    $("custom-fiber").value = round1(fiber.value);
    var basis = perServing ? "per serving" : "per 100g";
    $("custom-notes").value = "Barcode " + code + " · values " + basis + ". Adjust servings if needed.";
    setBarcodeNote("Filled from barcode " + code + ". Values are " + basis + ". Adjust servings, then tap Add to today’s log.", true);
  }

  async function lookupBarcode(rawCode) {
    var code = String(rawCode || "").replace(/\s+/g, "");
    if (!code) throw new Error("Enter a barcode number first.");
    var res = await fetch(
      "https://world.openfoodfacts.org/api/v2/product/" +
        encodeURIComponent(code) +
        ".json?fields=product_name,brands,serving_size,nutriments"
    );
    if (!res.ok) throw new Error("Could not reach the food database. Please try again.");
    var data = await res.json();
    if (!data || data.status !== 1 || !data.product) {
      $("custom-name").value = "";
      $("custom-serving").value = "";
      $("custom-cal").value = "";
      $("custom-protein").value = "";
      $("custom-carbs").value = "";
      $("custom-fat").value = "";
      $("custom-fiber").value = "0";
      $("custom-notes").value = "Barcode " + code;
      setBarcodeNote("Product not found in database — you can type the label numbers below", true);
      banner("Product not found in database — you can type the label numbers below", "info");
      $("custom-food-panel").scrollIntoView({ behavior: "smooth", block: "start" });
      $("custom-name").focus({ preventScroll: true });
      return;
    }
    fillCustomFoodFromProduct(data.product, code);
    banner("Barcode found. Check the serving values, then add the food.", "ok");
    $("custom-food-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleBarcode(code) {
    if (state.scannerBusy) return;
    state.scannerBusy = true;
    try {
      await closeScanner();
      await lookupBarcode(code);
    } catch (err) {
      banner(friendlyError(err), "error");
    } finally {
      state.scannerBusy = false;
    }
  }

  // Daily water tracker
  var waterState = { user: null, date: null, glasses: 0, loaded: false, busy: false, error: "", seq: 0 };

  function dayLabel(iso) {
    if (iso === todayISO()) return "today";
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function renderWater() {
    var ready = waterState.loaded && state.user && waterState.user === state.user.id && waterState.date === state.selectedDate;
    var n = ready ? waterState.glasses : 0;
    $("water-date").textContent = "Water for " + dayLabel(state.selectedDate) + " · 1 glass = 8 oz";
    $("water-count").textContent = ready ? n + " of 8 glasses" : (waterState.error ? "Water unavailable" : "Loading water…");
    $("water-ounces").textContent = ready ? (n * 8) + " oz logged · Goal: at least 64 oz" : "";
    var glasses = "";
    for (var i = 0; i < 8; i++) glasses += '<span class="' + (i < n ? "is-full" : "") + '"></span>';
    $("water-glasses").innerHTML = glasses;
    var future = state.selectedDate > todayISO();
    $("water-add").disabled = !ready || waterState.busy || future || n >= 100;
    $("water-remove").disabled = !ready || waterState.busy || future || n <= 0;
    $("water-retry").hidden = !waterState.error || !!ready;

    var message;
    if (waterState.error) message = waterState.error;
    else if (!ready) message = "";
    else if (future) message = "You can add water on this day when it arrives.";
    else if (n >= 8) message = "You reached your water goal. Great job taking care of yourself!";
    else {
      var left = 8 - n;
      message = "You're doing great. " + left + (left === 1 ? " more glass" : " more glasses") + " to reach your water goal. Keep some water nearby!";
      if (state.selectedDate !== todayISO()) message = left + (left === 1 ? " more glass" : " more glasses") + " would bring this day to your water goal.";
    }
    $("water-message").textContent = message;
  }

  async function loadWater(force) {
    if (!state.user) return;
    var uid = state.user.id;
    var day = state.selectedDate;
    var same = waterState.user === uid && waterState.date === day;
    if (same && !force) return;
    var seq = ++waterState.seq;
    Object.assign(waterState, { user: uid, date: day, glasses: 0, loaded: false, busy: false, error: "" });
    renderWater();
    try {
      var res = await sb.from("water_logs").select("glasses").eq("user_id", uid).eq("log_date", day).maybeSingle();
      if (res.error) throw res.error;
      if (seq !== waterState.seq) return;
      waterState.glasses = res.data ? num(res.data.glasses, 0) : 0;
      waterState.loaded = true;
    } catch (err) {
      if (seq !== waterState.seq) return;
      waterState.error = "Couldn't load your water log. Please try again.";
    }
    renderWater();
  }

  async function changeWater(delta) {
    if (!state.user || !waterState.loaded || waterState.busy || waterState.user !== state.user.id || waterState.date !== state.selectedDate) return;
    if (state.selectedDate > todayISO()) return;
    var seq = waterState.seq;
    var day = waterState.date;
    waterState.busy = true;
    waterState.error = "";
    renderWater();
    try {
      var res = await sb.rpc("change_tracker_water", { p_log_date: day, p_delta: delta });
      if (res.error) throw res.error;
      if (seq !== waterState.seq) return;
      waterState.glasses = num(res.data, waterState.glasses);
    } catch (err) {
      if (seq !== waterState.seq) return;
      waterState.error = "Couldn't confirm that water change. Your log is being refreshed.";
      var failed = await sb.from("water_logs").select("glasses").eq("user_id", waterState.user).eq("log_date", day).maybeSingle().then(function (r) { return r; }, function () { return { error: true }; });
      if (seq !== waterState.seq) return;
      if (failed.error) {
        waterState.loaded = false;
        waterState.error = "Couldn't confirm that water change. Reload your water log before trying again.";
      } else {
        waterState.glasses = failed.data ? num(failed.data.glasses, 0) : 0;
        waterState.error = "Couldn't confirm that water change. Your current water log is shown.";
      }
    }
    if (seq !== waterState.seq) return;
    waterState.busy = false;
    renderWater();
  }

  var coachWaterSeq = 0;
  async function loadCoachWater() {
    if (!state.selectedClient) return;
    var seq = ++coachWaterSeq;
    var uid = state.selectedClient.user_id;
    var day = state.coachDate;
    $("coach-water").textContent = "Water: loading…";
    try {
      var res = await sb.from("water_logs").select("glasses").eq("user_id", uid).eq("log_date", day).maybeSingle();
      if (res.error) throw res.error;
      if (seq !== coachWaterSeq) return;
      var n = res.data ? num(res.data.glasses, 0) : 0;
      $("coach-water").innerHTML = "<strong>Water: " + n + " of 8 glasses</strong> · " + (n * 8) + " oz";
    } catch (err) {
      if (seq === coachWaterSeq) $("coach-water").textContent = "Water log couldn't be loaded.";
    }
  }

  // Maintenance estimates: Mifflin-St Jeor resting energy × activity factor.
  var selectedNeedsPlan = null;
  var needsPlanUser = null;

  function latestScanWeight() {
    var scan = (state.scans || []).find(function (row) {
      return row.weight_lbs != null && Number(row.weight_lbs) > 0;
    });
    return scan ? Number(scan.weight_lbs) : null;
  }

  function fmtCal(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function energyFor(profile, weight) {
    var kg = weight * 0.45359237;
    var cm = Number(profile.height_in) * 2.54;
    var bmr = 10 * kg + 6.25 * cm - 5 * Number(profile.age) + (profile.sex === "male" ? 5 : -161);
    return Math.round(bmr * Number(profile.activity_factor));
  }

  function needsMacros(calories, weight) {
    var protein = Math.round(weight * 0.9);
    var fat = Math.round((calories * 0.275) / 9);
    var remaining = calories - protein * 4 - fat * 9;
    return {
      cal: calories,
      p: protein,
      c: Math.max(0, Math.round(remaining / 4)),
      f: fat,
      tight: remaining < 0
    };
  }

  function calculateNeeds(profile) {
    if (!profile || !profile.sex || !profile.age || !profile.height_in || !profile.current_weight_lbs || !profile.activity_factor) return null;
    var current = Number(profile.current_weight_lbs);
    var goal = profile.goal_weight_lbs ? Number(profile.goal_weight_lbs) : null;
    var basis = goal || current;
    var maintain = energyFor(profile, current);
    var floor = profile.sex === "male" ? 1500 : 1200;
    var suggestedLoss = Math.max(floor, maintain - 500);
    var deficit = Math.max(0, maintain - suggestedLoss);
    var rate = deficit / 500;
    var plans = {
      maintain: { title: "Maintain", macros: needsMacros(maintain, basis) },
      lose: { title: "Lose weight", macros: needsMacros(suggestedLoss, basis) }
    };
    if (goal) plans.goal = { title: "Maintain at goal weight", macros: needsMacros(energyFor(profile, goal), basis) };
    return { current: current, goal: goal, basis: basis, maintain: maintain, floor: floor, loss: suggestedLoss, rate: rate, plans: plans };
  }

  function fillNeedsForm() {
    var p = state.profile;
    if (!p) return;
    $("needs-sex").value = p.sex || "";
    $("needs-age").value = p.age || "";
    $("needs-height").value = p.height_in || "";
    $("needs-weight").value = p.current_weight_lbs || latestScanWeight() || "";
    $("needs-goal").value = p.goal_weight_lbs || "";
    $("needs-activity").value = p.activity_factor ? String(Number(p.activity_factor)) : "";
    var open = !calculateNeeds(p);
    $("needs-details").open = open;
    updateScanWeightHint();
  }

  function updateScanWeightHint() {
    var w = latestScanWeight();
    var show = w != null && state.profile && Number(state.profile.current_weight_lbs || 0) !== w;
    $("needs-scan-hint").hidden = !show;
    if (show) $("needs-use-scan").textContent = "Use latest check-in weight (" + round1(w) + " lb)";
  }

  function macroDetails(plan, basis) {
    var m = plan.macros;
    return '<div class="needs-card"><h4>' + escapeHtml(plan.title) + '</h4>' +
      '<div class="needs-calories">' + fmtCal(m.cal) + ' <span>calories/day</span></div>' +
      '<div class="food-macros"><span>Protein <b>' + m.p + 'g</b></span><span>Carbs <b>' + m.c + 'g</b></span><span>Fat <b>' + m.f + 'g</b></span></div>' +
      (m.tight ? '<p class="help-text">Protein and fat use up these calories at the suggested amounts. Check with Coach Jamie before using this macro split.</p>' : "") +
      "</div>";
  }

  function renderNeeds() {
    if (!$("needs-results")) return;
    var p = state.profile;
    var result = calculateNeeds(p);
    if (!result) {
      $("needs-results").innerHTML = '<p class="help-text">Add your details and save to see your daily calories, macros, and a simple explanation.</p>';
      return;
    }
    var losingGoal = result.goal && result.goal < result.current;
    var owner = state.user ? state.user.id : null;
    if (needsPlanUser !== owner) {
      selectedNeedsPlan = null;
      needsPlanUser = owner;
    }
    if (!selectedNeedsPlan || !result.plans[selectedNeedsPlan]) selectedNeedsPlan = losingGoal ? "lose" : "maintain";

    var timeline;
    if (!result.goal) {
      timeline = "Add an optional goal weight to see about how many weeks it could take.";
    } else if (result.goal === result.current) {
      timeline = "You're already at your goal weight. Focus on maintaining it.";
    } else if (result.goal > result.current) {
      timeline = "Your goal is " + round1(result.goal - result.current) + " lb above your current weight. Check with Coach Jamie about a plan to gain.";
    } else if (result.rate <= 0) {
      timeline = "Your maintenance estimate is already near or below the suggested minimum. Check with Coach Jamie before cutting calories.";
    } else {
      var diff = round1(result.current - result.goal);
      var weeks = diff / result.rate;
      var time = weeks < 1 ? "less than 1 week" : "about " + round1(weeks) + (round1(weeks) === 1 ? " week" : " weeks");
      timeline = "<strong>Estimated time to your goal: " + time + ".</strong> " + diff + " lb to lose ÷ " +
        (result.rate === 1 ? "1" : round1(result.rate)) + " lb per week.";
      if (result.rate < 1 && Math.abs(result.rate - round1(result.rate)) > 0.001) {
        timeline = "<strong>Estimated time to your goal: " + time + ".</strong> " + diff + " lb to lose ÷ " +
          result.rate.toFixed(2) + " lb per week.";
      }
    }

    var cards = macroDetails(result.plans.maintain, result.basis);
    if (result.rate > 0) cards += macroDetails(result.plans.lose, result.basis);
    else cards += '<div class="needs-card"><h4>Lose weight</h4><p>A lower calorie target would go below the suggested minimum of ' + fmtCal(result.floor) + ' calories. Talk with Coach Jamie about a safe plan.</p></div>';
    if (result.plans.goal) cards += macroDetails(result.plans.goal, result.basis);

    var floorNote = "";
    if (result.rate > 0 && result.rate < 1) {
      floorNote = '<p class="help-text">Your weight-loss target stops at ' + fmtCal(result.floor) +
        ' calories to keep you from going too low. That may mean losing closer to ' + result.rate.toFixed(2) + ' lb per week.</p>';
    }

    var choices = Object.keys(result.plans).filter(function (key) {
      return key !== "lose" || result.rate > 0;
    }).map(function (key) {
      return '<option value="' + key + '"' + (selectedNeedsPlan === key ? " selected" : "") + ">" + escapeHtml(result.plans[key].title) + "</option>";
    }).join("");

    $("needs-results").innerHTML =
      '<div class="needs-explainer"><h3>Understanding your numbers</h3><ul>' +
      "<li>Your body burns about <strong>" + fmtCal(result.maintain) + " calories</strong> a day to stay at your current weight.</li>" +
      "<li>Eating about 500 fewer a day = about 1 lb lost per week.</li>" +
      "<li>" + timeline + "</li>" +
      "<li>Recheck every 10 lbs because your needs drop as you lose.</li>" +
      "<li>Don't go below 1,200 (women) / 1,500 (men).</li>" +
      "<li>Protein helps keep muscle while you lose fat.</li>" +
      "</ul></div>" +
      '<div class="needs-grid">' + cards + "</div>" + floorNote +
      "<p class=\"help-text\">Macros are a starting point: about " + Math.round(result.basis * 0.8) + "–" + Math.round(result.basis) +
      "g protein a day, based on " + (result.goal ? "your goal weight" : "your current weight") +
      ". Fat is about 25–30% of calories, and carbs make up the rest. The cards use the middle of those ranges.</p>" +
      '<div class="needs-progress"><h3>Compare your food log</h3>' +
      '<div class="field"><label for="needs-plan">Plan</label><select id="needs-plan">' + choices + "</select></div>" +
      '<div id="needs-progress-bars"></div></div>';
    $("needs-plan").addEventListener("change", function () {
      selectedNeedsPlan = this.value;
      renderNeedsProgress();
    });
    renderNeedsProgress();
  }

  function renderNeedsProgress() {
    var box = $("needs-progress-bars");
    if (!box) return;
    var result = calculateNeeds(state.profile);
    if (!result || !selectedNeedsPlan || !result.plans[selectedNeedsPlan]) {
      box.innerHTML = "";
      return;
    }
    var m = result.plans[selectedNeedsPlan].macros;
    var t = totalsFor(state.foods);
    box.innerHTML = '<p class="help-text">What you logged ' + (state.selectedDate === todayISO() ? "today" : "on " + escapeHtml(dayLabel(state.selectedDate))) + "</p>" +
      [
        ["Calories", t.cal, m.cal, ""],
        ["Protein", t.p, m.p, "g"],
        ["Carbs", t.c, m.c, "g"],
        ["Fat", t.f, m.f, "g"]
      ].map(function (row) {
        var used = row[1], target = row[2];
        var pct = target > 0 ? Math.min(100, used / target * 100) : (used > 0 ? 100 : 0);
        var diff = round1(target - used);
        return '<div class="needs-bar-row"><div class="needs-bar-label"><strong>' + row[0] + "</strong><span>" +
          (row[0] === "Calories" ? fmtCal(used) : round1(used)) + row[3] + " / " +
          (row[0] === "Calories" ? fmtCal(target) : target) + row[3] + "</span></div>" +
          '<div class="bar needs-bar' + (used > target ? " is-over" : "") + '" role="progressbar" aria-label="' + row[0] +
          '" aria-valuemin="0" aria-valuemax="' + Math.max(target, 1) + '" aria-valuenow="' + Math.min(Math.max(0, used), Math.max(target, 1)) +
          '"><span style="width:' + pct + '%"></span></div>' +
          '<div class="needs-bar-note">' + (diff >= 0 ? (row[0] === "Calories" ? fmtCal(diff) : diff) + row[3] + " remaining" :
            (row[0] === "Calories" ? fmtCal(-diff) : -diff) + row[3] + " over") + "</div></div>";
      }).join("");
  }

  async function saveNeeds(event) {
    event.preventDefault();
    if (!state.user) return;
    var status = $("needs-status");
    var button = $("needs-save");
    var uid = state.user.id;
    var payload = {
      sex: $("needs-sex").value,
      age: Number($("needs-age").value),
      height_in: Number($("needs-height").value),
      current_weight_lbs: Number($("needs-weight").value),
      activity_factor: Number($("needs-activity").value),
      goal_weight_lbs: $("needs-goal").value === "" ? null : Number($("needs-goal").value),
      updated_at: new Date().toISOString()
    };
    button.disabled = true;
    status.textContent = "Saving…";
    try {
      var res = await sb.from("tracker_profiles").update(payload).eq("user_id", uid).select("*").single();
      if (res.error) throw res.error;
      if (!state.user || state.user.id !== uid) return;
      state.profile = res.data;
      $("profile-height").value = state.profile.height_in || "";
      $("profile-sex").value = state.profile.sex || "";
      selectedNeedsPlan = null;
      fillNeedsForm();
      renderNeeds();
      status.textContent = "Your details are saved.";
    } catch (err) {
      status.textContent = "Couldn't save your details. " + friendlyError(err);
    } finally {
      button.disabled = false;
    }
  }

  function bindWaterAndNeeds() {
    $("water-add").addEventListener("click", function () { changeWater(1); });
    $("water-remove").addEventListener("click", function () { changeWater(-1); });
    $("water-retry").addEventListener("click", function () { loadWater(true); });
    $("needs-form").addEventListener("submit", saveNeeds);
    $("needs-use-scan").addEventListener("click", function () {
      var w = latestScanWeight();
      if (w != null) {
        $("needs-weight").value = w;
        $("needs-status").textContent = "Tap Save my details to update your estimates.";
      }
    });
    $("food-categories").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-food-category]");
      if (!btn) return;
      foodCategory = btn.getAttribute("data-food-category");
      foodRestaurant = "";
      $("food-library").scrollTop = 0;
      renderLibrary(true);
      var active = $("food-categories").querySelector('[aria-pressed="true"]');
      if (active) active.focus({ preventScroll: true });
    });
    $("food-restaurant").addEventListener("change", function () {
      foodRestaurant = this.value;
      renderLibrary(true);
    });
  }

  function clearPersonalTracking() {
    waterState.seq++;
    Object.assign(waterState, { user: null, date: null, glasses: 0, loaded: false, busy: false, error: "" });
    coachWaterSeq++;
    selectedNeedsPlan = null;
    needsPlanUser = null;
    $("needs-form").reset();
    $("needs-results").innerHTML = "";
    $("needs-status").textContent = "";
    $("coach-water").textContent = "";
    renderWater();
    $("water-count").textContent = "";
    $("water-message").textContent = "";
  }

  function bind() {
    bindWaterAndNeeds();
    $("tab-signin").addEventListener("click", function () {
      setAuthMode("signin");
    });
    $("tab-signup").addEventListener("click", function () {
      setAuthMode("signup");
    });
    $("forgot-btn").addEventListener("click", function () {
      setAuthMode("forgot");
    });

    $("auth-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      banner("");
      var email = $("email").value.trim();
      var password = $("password").value;
      var fullName = $("full-name").value.trim();
      try {
        if (state.mode === "forgot") {
          var reset = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirectUrl() });
          if (reset.error) throw reset.error;
          banner("If that email has an account, a reset link is on the way.", "ok");
          return;
        }
        if (state.mode === "signup") {
          if (!fullName) throw new Error("Please enter your full name.");
          var signed = await sb.auth.signUp({
            email: email,
            password: password,
            options: {
              data: { full_name: fullName },
              emailRedirectTo: redirectUrl()
            }
          });
          if (signed.error) throw signed.error;
          if (!signed.data.session) {
            banner("Check your email to confirm your account, then sign in here.", "info");
            setAuthMode("signin");
            return;
          }
          await afterAuth(signed.data.session, fullName);
          banner("Welcome. Your tracker is ready.", "ok");
          return;
        }
        var login = await sb.auth.signInWithPassword({ email: email, password: password });
        if (login.error) throw login.error;
        await afterAuth(login.data.session);
        banner("You are signed in. Let’s log the next faithful step.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("recovery-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        var res = await sb.auth.updateUser({ password: $("new-password").value });
        if (res.error) throw res.error;
        state.recovery = false;
        banner("Password updated. You are signed in.", "ok");
        var session = await sb.auth.getSession();
        await handleSession(session.data.session);
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("sign-out-btn").addEventListener("click", async function () {
      await closeScanner();
      await sb.auth.signOut();
      state.user = null;
      state.profile = null;
      showAuth();
      banner("You are signed out.", "ok");
    });

    $("tab-food").addEventListener("click", function () {
      selectTab("food");
    });
    $("tab-scan").addEventListener("click", function () {
      selectTab("scan");
    });
    $("tab-coach").addEventListener("click", function () {
      selectTab("coach");
    });

    $("log-date").addEventListener("change", async function () {
      state.selectedDate = $("log-date").value || todayISO();
      try {
        await loadFoods();
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("prev-day").addEventListener("click", async function () {
      state.selectedDate = shiftDate(state.selectedDate, -1);
      $("log-date").value = state.selectedDate;
      await loadFoods();
    });
    $("next-day").addEventListener("click", async function () {
      state.selectedDate = shiftDate(state.selectedDate, 1);
      $("log-date").value = state.selectedDate;
      await loadFoods();
    });
    $("today-btn").addEventListener("click", async function () {
      state.selectedDate = todayISO();
      $("log-date").value = state.selectedDate;
      await loadFoods();
    });

    var coachGoToSaving = false;
    $("coach-goto-mult").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-goto-mult]");
      if (!btn) return;
      Array.prototype.forEach.call($("coach-goto-mult").querySelectorAll("[data-goto-mult]"), function (el) {
        el.setAttribute("aria-pressed", el === btn ? "true" : "false");
      });
    });
    $("coach-goto-list").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-goto-index]");
      if (!btn || coachGoToSaving) return;
      var food = COACH_GOTO_FOODS[Number(btn.getAttribute("data-goto-index"))];
      if (!food) return;
      var buttons = $("coach-goto-list").querySelectorAll("[data-goto-index]");
      coachGoToSaving = true;
      Array.prototype.forEach.call(buttons, function (el) { el.disabled = true; });
      try {
        var selected = $("coach-goto-mult").querySelector('[aria-pressed="true"]');
        var mult = selected ? num(selected.getAttribute("data-goto-mult"), 1) : 1;
        var scaled = scaledFood(food, mult);
        scaled.meal_type = $("coach-goto-meal").value;
        scaled.notes = food.notes || "";
        scaled.log_date = todayISO();
        await insertFood(scaled);
        $("coach-goto-status").textContent = "Added " + food.name + " to today’s log.";
      } catch (err) {
        $("coach-goto-status").textContent = friendlyError(err);
        banner(friendlyError(err), "error");
      } finally {
        coachGoToSaving = false;
        Array.prototype.forEach.call(buttons, function (el) { el.disabled = false; });
      }
    });

    $("food-search").addEventListener("input", function () { renderLibrary(true); });
    $("food-library").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-food-index]");
      if (!btn) return;
      state.selectedFood = FOODS[Number(btn.getAttribute("data-food-index"))];
      renderLibrary();
      var chosen = $("food-library").querySelector('[data-food-index="' + FOODS.indexOf(state.selectedFood) + '"]');
      if (chosen) chosen.focus({ preventScroll: true });
    });
    $("mult-row").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-mult]");
      if (!btn) return;
      state.multiplier = num(btn.getAttribute("data-mult"), 1);
      $("custom-mult").value = state.multiplier;
      renderSelectedFood();
      Array.prototype.forEach.call($("mult-row").querySelectorAll(".mult-btn"), function (el) {
        el.setAttribute("aria-pressed", el === btn ? "true" : "false");
      });
    });
    $("custom-mult").addEventListener("input", function () {
      state.multiplier = currentMultiplier();
      renderSelectedFood();
    });

    $("quick-log-btn").addEventListener("click", async function () {
      try {
        if (!state.selectedFood) throw new Error("Choose a food from the list first.");
        var scaled = scaledFood(state.selectedFood, currentMultiplier());
        scaled.meal_type = $("quick-meal").value;
        await insertFood(scaled);
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("scan-barcode-btn").addEventListener("click", function () {
      openScanner();
    });
    $("scanner-close").addEventListener("click", function () {
      closeScanner();
    });
    $("scanner-modal").addEventListener("click", function (event) {
      if (event.target === $("scanner-modal")) closeScanner();
    });
    $("manual-barcode-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        await handleBarcode($("manual-barcode").value);
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("prefill-btn").addEventListener("click", function () {
      if (!state.selectedFood) {
        banner("Choose a food from the list first.", "error");
        return;
      }
      var scaled = scaledFood(state.selectedFood, currentMultiplier());
      $("custom-meal").value = $("quick-meal").value;
      $("custom-name").value = scaled.food_name;
      $("custom-serving").value = scaled.serving_size;
      $("custom-cal").value = scaled.calories;
      $("custom-protein").value = scaled.protein_g;
      $("custom-carbs").value = scaled.carbs_g;
      $("custom-fat").value = scaled.fat_g;
      $("custom-fiber").value = scaled.fiber_g;
      banner("Custom form is filled. Adjust anything you need, then add it.", "info");
    });

    $("custom-food-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        await insertFood({
          meal_type: $("custom-meal").value,
          food_name: $("custom-name").value.trim(),
          serving_size: $("custom-serving").value.trim(),
          calories: num($("custom-cal").value, 0),
          protein_g: num($("custom-protein").value, 0),
          carbs_g: num($("custom-carbs").value, 0),
          fat_g: num($("custom-fat").value, 0),
          fiber_g: num($("custom-fiber").value, 0),
          notes: $("custom-notes").value.trim()
        });
        event.target.reset();
        $("custom-fiber").value = 0;
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("daily-log").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-delete-food]");
      if (!btn) return;
      try {
        var res = await sb.from("food_logs").delete().eq("id", btn.getAttribute("data-delete-food"));
        if (res.error) throw res.error;
        await loadFoods();
        banner("Food removed from the log.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("goals-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        var payload = {
          daily_calories: num($("goal-cal").value, 1800),
          daily_protein_g: num($("goal-protein").value, 130),
          daily_carbs_g: num($("goal-carbs").value, 175),
          daily_fat_g: num($("goal-fat").value, 60),
          height_in: $("profile-height").value === "" ? null : num($("profile-height").value, null),
          sex: $("profile-sex").value || null,
          updated_at: new Date().toISOString()
        };
        var res = await sb.from("tracker_profiles").update(payload).eq("user_id", state.user.id);
        if (res.error) throw res.error;
        await loadProfile();
        renderMacros();
        banner("Your daily targets are saved.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("calc-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var weight = num($("calc-weight").value, 0);
      var age = num($("calc-age").value, 0);
      var height = num($("profile-height").value, 0);
      var sex = $("profile-sex").value;
      if (!weight || !age || !height || !sex) {
        banner("Add weight, age, height, and sex to use the calculator.", "error");
        return;
      }
      var kg = weight / 2.20462;
      var cm = height * 2.54;
      var bmr = sex === "male" ? 10 * kg + 6.25 * cm - 5 * age + 5 : 10 * kg + 6.25 * cm - 5 * age - 161;
      var tdee = bmr * num($("calc-activity").value, 1.45);
      var goal = $("calc-goal").value;
      if (goal === "lose") tdee -= 300;
      if (goal === "gain") tdee += 200;
      var calories = Math.max(1200, Math.round(tdee / 10) * 10);
      var protein = Math.round(weight * (goal === "gain" ? 0.9 : 0.8));
      var fat = Math.round((calories * 0.28) / 9);
      var carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4));
      $("goal-cal").value = Math.min(8000, Math.max(800, calories));
      $("goal-protein").value = Math.min(500, Math.max(20, protein));
      $("goal-fat").value = Math.min(300, Math.max(10, fat));
      $("goal-carbs").value = Math.min(800, carbs);
      banner("Calculator filled your targets. Save them if they look right.", "info");
    });

    $("scan-weight").addEventListener("input", function () {
      var height = num($("profile-height").value || (state.profile && state.profile.height_in), 0);
      var bmi = bmiFrom(num($("scan-weight").value, 0), height);
      if (bmi) $("scan-bmi").value = bmi;
    });
    $("navy-btn").addEventListener("click", function () {
      try {
        navyEstimate();
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("use-methree-btn").addEventListener("click", function () {
      $("scan-source").value = "methreesixty";
      $("scan-form").scrollIntoView({ behavior: "smooth", block: "start" });
      banner("MeThreeSixty 3D Scan is selected. Enter the numbers from the app, then save.", "info");
    });

    function bindPhotoInputs(kind) {
      var ids = photoIds(kind);
      ["front", "side"].forEach(function (pose) {
        $(ids[pose + "Input"]).addEventListener("change", async function (event) {
          try {
            await setPhotoFromInput(kind, pose, event.target.files && event.target.files[0]);
          } catch (err) {
            clearPhoto(kind, pose);
            banner(friendlyError(err), "error");
          }
        });
        $(ids[pose + "Clear"]).addEventListener("click", function () {
          clearPhoto(kind, pose);
        });
      });
    }
    bindPhotoInputs("client");
    bindPhotoInputs("coach");

    function bindCompare(compareId, kind, reload) {
      $(compareId).addEventListener("change", async function (event) {
        var before = event.target.closest("[data-compare-before]");
        var after = event.target.closest("[data-compare-after]");
        if (!before && !after) return;
        if (before) state.compareView[kind].beforeId = before.value;
        if (after) state.compareView[kind].afterId = after.value;
        await reload();
      });
      $(compareId).addEventListener("click", async function (event) {
        var btn = event.target.closest("[data-compare-pose]");
        if (!btn) return;
        state.compareView[kind].pose = btn.getAttribute("data-compare-pose");
        await reload();
      });
    }
    bindCompare("scan-compare", "client", refreshScans);
    bindCompare("coach-scan-compare", "coach", async function () {
      if (!state.selectedClient) return;
      var scans = await loadScans(state.selectedClient.user_id);
      await renderScanSummary(scans, "coach-scan-stats", "coach-scan-chart", "coach-scan-history", false, "coach-scan-compare", "coach");
    });
    $("scan-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      var uploaded = [];
      try {
        var payload = scanPayloadFrom("scan-", state.user.id);
        uploaded = await attachPhotosToPayload(payload, state.user.id, "client");
        var res = await sb.from("body_scans").insert(payload);
        if (res.error) throw res.error;
        event.target.reset();
        $("scan-date").value = todayISO();
        $("scan-source").value = "etekcity";
        clearPhotoSet("client");
        await refreshScans();
        banner("Check-in saved.", "ok");
      } catch (err) {
        if (uploaded.length) await sb.storage.from(PHOTO_BUCKET).remove(uploaded);
        banner(friendlyError(err), "error");
      }
    });
    $("scan-history").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-delete-scan]");
      if (!btn) return;
      try {
        var scanId = btn.getAttribute("data-delete-scan");
        var existing = state.scans.find(function (scan) {
          return scan.id === scanId;
        });
        var res = await sb.from("body_scans").delete().eq("id", scanId);
        if (res.error) throw res.error;
        var paths = [];
        if (existing && existing.front_photo_path) paths.push(existing.front_photo_path);
        if (existing && existing.side_photo_path) paths.push(existing.side_photo_path);
        if (paths.length) await sb.storage.from(PHOTO_BUCKET).remove(paths);
        await refreshScans();
        banner("Check-in deleted.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("client-search").addEventListener("input", renderClients);
    $("client-list").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-client-id]");
      if (!btn) return;
      try {
        await openClient(btn.getAttribute("data-client-id"));
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("coach-goals-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!state.selectedClient) return;
      try {
        var res = await sb
          .from("tracker_profiles")
          .update({
            daily_calories: num($("coach-cal").value, 1800),
            daily_protein_g: num($("coach-protein").value, 130),
            daily_carbs_g: num($("coach-carbs").value, 175),
            daily_fat_g: num($("coach-fat").value, 60),
            goal_note: $("coach-goal-note").value.trim(),
            updated_at: new Date().toISOString()
          })
          .eq("user_id", state.selectedClient.user_id);
        if (res.error) throw res.error;
        await loadClients();
        await openClient(state.selectedClient.user_id);
        banner("Client targets saved.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("coach-log-date").addEventListener("change", async function () {
      state.coachDate = $("coach-log-date").value || todayISO();
      await refreshCoachFood();
    });
    $("coach-prev-day").addEventListener("click", async function () {
      state.coachDate = shiftDate(state.coachDate, -1);
      $("coach-log-date").value = state.coachDate;
      await refreshCoachFood();
    });
    $("coach-next-day").addEventListener("click", async function () {
      state.coachDate = shiftDate(state.coachDate, 1);
      $("coach-log-date").value = state.coachDate;
      await refreshCoachFood();
    });
    $("coach-today-btn").addEventListener("click", async function () {
      state.coachDate = todayISO();
      $("coach-log-date").value = state.coachDate;
      await refreshCoachFood();
    });
    $("coach-log-scan-btn").addEventListener("click", function () {
      $("coach-scan-form").hidden = !$("coach-scan-form").hidden;
    });
    $("coach-scan-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!state.selectedClient) return;
      try {
        var payload = scanPayloadFrom("coach-scan-", state.selectedClient.user_id);
        var uploaded = await attachPhotosToPayload(payload, state.selectedClient.user_id, "coach");
        var res = await sb.from("body_scans").insert(payload);
        if (res.error) {
          if (uploaded.length) await sb.storage.from(PHOTO_BUCKET).remove(uploaded);
          throw res.error;
        }
        $("coach-scan-form").hidden = true;
        event.target.reset();
        $("coach-scan-date").value = todayISO();
        clearPhotoSet("coach");
        var scans = await loadScans(state.selectedClient.user_id);
        await renderScanSummary(scans, "coach-scan-stats", "coach-scan-chart", "coach-scan-history", false, "coach-scan-compare", "coach");
        banner("Client scan saved.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
  }

  async function init() {
    if (!window.supabase || !window.supabase.createClient) {
      banner("The tracker could not load. Please refresh the page.", "error");
      return;
    }
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, detectSessionInUrl: true, flowType: "implicit" }
    });
    bind();
    setAuthMode("signin");
    renderLibrary();
    renderCoachGoToFoods();
    $("log-date").value = state.selectedDate;

    var hash = window.location.hash || "";
    if (hash.indexOf("type=recovery") !== -1) state.recovery = true;

    sb.auth.onAuthStateChange(function (event, session) {
      if (event === "PASSWORD_RECOVERY") {
        state.recovery = true;
        showRecovery();
      }
    });

    var current = await sb.auth.getSession();
    if (current.error) {
      banner(friendlyError(current.error), "error");
      showAuth();
      return;
    }
    await handleSession(current.data.session);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
