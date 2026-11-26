/**
 * CHRISTMAS FOOD FEUD — ULTIMATE EXPANSION (50 ADDITIONAL UNIQUE SURVEY ROUNDS: #101–#150)
 * Combined with Classic (70) + Deluxe (30), Ultimate Edition provides 150 unique Christmas food rounds.
 * Every round has 1 unique question, 8 unique ranked answers, and exact total = 100 points.
 */

const STANDARD_ULTIMATE_EXTRA_ROUNDS = [
  {
    id: 'ul-101',
    category: 'Christmas Dinner',
    question: 'Name a type of bread or roll served warm alongside Christmas dinner.',
    answers: [
      { text: 'Hawaiian Sweet Rolls', points: 28 },
      { text: 'Buttermilk Biscuits', points: 22 },
      { text: 'Parker House Yeast Rolls', points: 14 },
      { text: 'Garlic Knot Rolls', points: 10 },
      { text: 'Crescent Rolls', points: 8 },
      { text: 'Sourdough Boule', points: 7 },
      { text: 'Popovers / Yorkshire Pudding', points: 6 },
      { text: 'Cornbread Muffins', points: 5 }
    ]
  },
  {
    id: 'ul-102',
    category: 'Christmas Dinner',
    question: 'Name an ingredient added to make mashed potatoes extra luxurious for Christmas.',
    answers: [
      { text: 'Real Salted Butter', points: 32 },
      { text: 'Heavy Cream', points: 20 },
      { text: 'Cream Cheese', points: 14 },
      { text: 'Roasted Garlic', points: 10 },
      { text: 'Sour Cream', points: 8 },
      { text: 'Parmesan or Cheddar Cheese', points: 7 },
      { text: 'Fresh Chives', points: 5 },
      { text: 'Truffle Oil / Bacon Bits', points: 4 }
    ]
  },
  {
    id: 'ul-103',
    category: 'Christmas Dinner',
    question: 'Name a crunchy topping sprinkled over green bean or sweet potato casserole.',
    answers: [
      { text: 'French Fried Onions', points: 34 },
      { text: 'Pecan Streusel', points: 19 },
      { text: 'Toasted Marshmallows', points: 14 },
      { text: 'Toasted Almonds', points: 10 },
      { text: 'Buttered Breadcrumbs / Panko', points: 8 },
      { text: 'Crushed Ritz Crackers', points: 6 },
      { text: 'Crispy Bacon Crumbles', points: 5 },
      { text: 'Parmesan Crust', points: 4 }
    ]
  },
  {
    id: 'ul-104',
    category: 'Christmas Dinner',
    question: 'Name a red or green salad ingredient that makes a Christmas salad look festive.',
    answers: [
      { text: 'Pomegranate Seeds', points: 29 },
      { text: 'Dried Cranberries', points: 21 },
      { text: 'Baby Spinach or Arugula', points: 14 },
      { text: 'Sliced Strawberries', points: 11 },
      { text: 'Candied Pecans & Pear', points: 8 },
      { text: 'Cherry Tomatoes', points: 7 },
      { text: 'Crumbled Goat Cheese / Feta', points: 6 },
      { text: 'Pistachios', points: 4 }
    ]
  },
  {
    id: 'ul-105',
    category: 'Christmas Dinner',
    question: 'Name an accompaniment served alongside a Christmas prime rib roast.',
    answers: [
      { text: 'Horseradish Sauce', points: 33 },
      { text: 'Au Jus', points: 20 },
      { text: 'Yorkshire Pudding', points: 13 },
      { text: 'Baked or Mashed Potatoes', points: 10 },
      { text: 'Creamed Spinach', points: 8 },
      { text: 'Roasted Asparagus', points: 7 },
      { text: 'Sautéed Mushrooms', points: 5 },
      { text: 'Garlic Dinner Rolls', points: 4 }
    ]
  },
  {
    id: 'ul-106',
    category: 'Christmas Dinner',
    question: 'Name a festive way families upgrade plain roasted carrots for Christmas.',
    answers: [
      { text: 'Honey & Butter Glaze', points: 31 },
      { text: 'Brown Sugar Glaze', points: 20 },
      { text: 'Maple Syrup & Thyme', points: 15 },
      { text: 'Garlic & Parmesan', points: 10 },
      { text: 'Orange Juice Glaze', points: 8 },
      { text: 'Balsamic Reduction', points: 6 },
      { text: 'Cinnamon & Nutmeg', points: 6 },
      { text: 'Toasted Pecans & Goat Cheese', points: 4 }
    ]
  },
  {
    id: 'ul-107',
    category: 'Christmas Dinner',
    question: 'Name a food people put on a Christmas Eve pasta or Italian feast menu.',
    answers: [
      { text: 'Lasagna', points: 30 },
      { text: 'Baked Ziti', points: 21 },
      { text: 'Ravioli / Stuffed Shells', points: 15 },
      { text: 'Spaghetti with Seafood', points: 10 },
      { text: 'Garlic Bread', points: 8 },
      { text: 'Meatballs in Marinara', points: 7 },
      { text: 'Fettuccine Alfredo', points: 5 },
      { text: 'Antipasto Platter', points: 4 }
    ]
  },
  {
    id: 'ul-108',
    category: 'Christmas Desserts',
    question: 'Name a festive Christmas cupcake or cake frosting flavor.',
    answers: [
      { text: 'Peppermint Buttercream', points: 28 },
      { text: 'Cream Cheese Frosting', points: 22 },
      { text: 'Eggnog Buttercream', points: 14 },
      { text: 'Chocolate Ganache', points: 10 },
      { text: 'Vanilla Bean Buttercream', points: 8 },
      { text: 'Salted Caramel', points: 7 },
      { text: 'Cinnamon Spice Frosting', points: 6 },
      { text: 'White Chocolate Mousse', points: 5 }
    ]
  },
  {
    id: 'ul-109',
    category: 'Christmas Desserts',
    question: 'Name a layer you find inside a classic English Christmas trifle.',
    answers: [
      { text: 'Sponge Cake / Ladyfingers', points: 27 },
      { text: 'Whipped Cream', points: 22 },
      { text: 'Vanilla Custard', points: 15 },
      { text: 'Fresh Berries', points: 11 },
      { text: 'Fruit Jelly / Gelatin', points: 8 },
      { text: 'Sherry or Fruit Syrup', points: 7 },
      { text: 'Chocolate Shavings', points: 6 },
      { text: 'Toasted Almonds / Sprinkles', points: 4 }
    ]
  },
  {
    id: 'ul-110',
    category: 'Christmas Desserts',
    question: 'Name a no-bake Christmas treat people whip up in under 20 minutes.',
    answers: [
      { text: 'Peppermint Bark', points: 30 },
      { text: 'Christmas Crack (Saltine Toffee)', points: 21 },
      { text: 'Oreo Truffle Balls', points: 15 },
      { text: 'Rice Krispie Wreaths', points: 10 },
      { text: 'Pretzel Hugs with M&Ms', points: 8 },
      { text: 'Microwave Fudge', points: 7 },
      { text: 'Reindeer Chow / Puppy Chow', points: 5 },
      { text: 'Chocolate-Dipped Marshmallows', points: 4 }
    ]
  },
  {
    id: 'ul-111',
    category: 'Christmas Desserts',
    question: 'Name a swirl or mix-in people add to homemade Christmas fudge.',
    answers: [
      { text: 'Chopped Walnuts or Pecans', points: 28 },
      { text: 'Crushed Peppermint', points: 20 },
      { text: 'Marshmallow Creme', points: 15 },
      { text: 'Peanut Butter Swirl', points: 11 },
      { text: 'Caramel Swirl', points: 9 },
      { text: 'Dried Cranberries & Pistachios', points: 7 },
      { text: 'White Chocolate Swirl', points: 6 },
      { text: 'Sea Salt Flakes', points: 4 }
    ]
  },
  {
    id: 'ul-112',
    category: 'Christmas Desserts',
    question: 'Name a festive candy cane flavor besides classic peppermint.',
    answers: [
      { text: 'Cherry', points: 29 },
      { text: 'Cinnamon', points: 21 },
      { text: 'Sour Apple / Green Apple', points: 14 },
      { text: 'Blue Raspberry', points: 11 },
      { text: 'Watermelon', points: 8 },
      { text: 'Hot Chocolate / Chocolate Mint', points: 7 },
      { text: 'Cotton Candy', points: 6 },
      { text: 'Gingerbread', points: 4 }
    ]
  },
  {
    id: 'ul-113',
    category: 'Christmas Desserts',
    question: 'Name something people light on fire for a dramatic Christmas dessert presentation.',
    answers: [
      { text: 'Christmas Figgy Pudding', points: 35 },
      { text: 'Baked Alaska', points: 18 },
      { text: 'Cherries Jubilee', points: 14 },
      { text: 'Bananas Foster', points: 10 },
      { text: 'Crème Brûlée Sugar Crust', points: 8 },
      { text: 'Mince Pie with Warm Brandy', points: 6 },
      { text: 'Flambéed Apples / Pears', points: 5 },
      { text: 'S’mores Marshmallows', points: 4 }
    ]
  },
  {
    id: 'ul-114',
    category: 'Christmas Breakfast',
    question: 'Name a festive twist people make to classic French toast on Christmas morning.',
    answers: [
      { text: 'Eggnog French Toast', points: 32 },
      { text: 'Overnight Baked French Toast', points: 20 },
      { text: 'Panettone or Brioche French Toast', points: 14 },
      { text: 'Stuffed Cream Cheese French Toast', points: 10 },
      { text: 'Gingerbread Spiced French Toast', points: 8 },
      { text: 'Cinnamon Roll French Toast', points: 7 },
      { text: 'Pecan Praline French Toast', points: 5 },
      { text: 'Cranberry Orange French Toast', points: 4 }
    ]
  },
  {
    id: 'ul-115',
    category: 'Christmas Breakfast',
    question: 'Name a savory meat served on a big Christmas morning breakfast platter.',
    answers: [
      { text: 'Crispy Bacon', points: 34 },
      { text: 'Breakfast Sausage Links', points: 19 },
      { text: 'Thick-Cut Ham Steaks', points: 14 },
      { text: 'Sausage Patties', points: 10 },
      { text: 'Canadian Bacon', points: 8 },
      { text: 'Smoked Salmon', points: 6 },
      { text: 'Chorizo', points: 5 },
      { text: 'Corned Beef Hash', points: 4 }
    ]
  },
  {
    id: 'ul-116',
    category: 'Christmas Breakfast',
    question: 'Name an ingredient people sprinkle over Christmas morning oatmeal or yogurt bowls.',
    answers: [
      { text: 'Cinnamon & Brown Sugar', points: 30 },
      { text: 'Cranberries / Berries', points: 21 },
      { text: 'Toasted Pecans or Walnuts', points: 15 },
      { text: 'Maple Syrup', points: 10 },
      { text: 'Sliced Apples', points: 8 },
      { text: 'Granola', points: 7 },
      { text: 'Pomegranate Arils', points: 5 },
      { text: 'Chocolate Chips', points: 4 }
    ]
  },
  {
    id: 'ul-117',
    category: 'Christmas Breakfast',
    question: 'Name a fun shape parents make out of Christmas morning pancakes for kids.',
    answers: [
      { text: 'Snowman', points: 31 },
      { text: 'Christmas Tree', points: 20 },
      { text: 'Santa Claus Face', points: 15 },
      { text: 'Reindeer (with Bacon Antlers)', points: 10 },
      { text: 'Star', points: 8 },
      { text: 'Gingerbread Man', points: 6 },
      { text: 'Snowflake', points: 6 },
      { text: 'Candy Cane', points: 4 }
    ]
  },
  {
    id: 'ul-118',
    category: 'Christmas Drinks',
    question: 'Name a festive Christmas cocktail served at holiday parties.',
    answers: [
      { text: 'Spiked Eggnog', points: 28 },
      { text: 'Cranberry Mimosa / Poinsettia', points: 22 },
      { text: 'Peppermint White Russian', points: 14 },
      { text: 'Hot Toddy', points: 10 },
      { text: 'Winter Sangria', points: 8 },
      { text: 'Mulled Wine', points: 7 },
      { text: 'Sugar Cookie Martini', points: 6 },
      { text: 'Cranberry Moscow Mule', points: 5 }
    ]
  },
  {
    id: 'ul-119',
    category: 'Christmas Drinks',
    question: 'Name an item set out on a DIY Christmas Hot Chocolate Bar.',
    answers: [
      { text: 'Marshmallows', points: 30 },
      { text: 'Candy Canes / Peppermint Sticks', points: 21 },
      { text: 'Whipped Cream Can', points: 15 },
      { text: 'Chocolate & Caramel Syrups', points: 10 },
      { text: 'Holiday Sprinkles', points: 8 },
      { text: 'Cinnamon & Nutmeg Shakers', points: 7 },
      { text: 'Pirouette / Wafer Cookies', points: 5 },
      { text: 'Mini Chocolate Chips', points: 4 }
    ]
  },
  {
    id: 'ul-120',
    category: 'Christmas Drinks',
    question: 'Name a cozy tea flavor people love to brew on a cold Christmas evening.',
    answers: [
      { text: 'Peppermint Tea', points: 31 },
      { text: 'Cinnamon Spice / Chai Tea', points: 20 },
      { text: 'Orange Spice Tea', points: 15 },
      { text: 'Gingerbread Tea', points: 10 },
      { text: 'Cranberry Hibiscus Tea', points: 8 },
      { text: 'Earl Grey', points: 6 },
      { text: 'Apple Cider Herbal Tea', points: 6 },
      { text: 'Chamomile Honey Tea', points: 4 }
    ]
  },
  {
    id: 'ul-121',
    category: 'Christmas Drinks',
    question: 'Name something people rim a Christmas cocktail glass with.',
    answers: [
      { text: 'Granulated or Sparkle Sugar', points: 33 },
      { text: 'Crushed Candy Canes', points: 20 },
      { text: 'Cinnamon Sugar', points: 13 },
      { text: 'Melted Chocolate', points: 10 },
      { text: 'Crushed Gingerbread / Graham', points: 8 },
      { text: 'Red & Green Sprinkles', points: 7 },
      { text: 'Caramel Dip', points: 5 },
      { text: 'Flaky Salt (for Margaritas)', points: 4 }
    ]
  },
  {
    id: 'ul-122',
    category: 'Christmas Baking',
    question: 'Name a classic Italian Christmas cookie found on a holiday cookie tray.',
    answers: [
      { text: 'Biscotti', points: 30 },
      { text: 'Pizzelle', points: 21 },
      { text: 'Ricotta Cookies (Anginetti)', points: 15 },
      { text: 'Rainbow / Seven-Layer Cookies', points: 10 },
      { text: 'Amaretti Cookies', points: 8 },
      { text: 'Pignoli (Pine Nut) Cookies', points: 7 },
      { text: 'Struffoli (Honey Balls)', points: 5 },
      { text: 'Cannoli Shells', points: 4 }
    ]
  },
  {
    id: 'ul-123',
    category: 'Christmas Baking',
    question: 'Name a baking tool you pull out mostly during the December cookie marathon.',
    answers: [
      { text: 'Christmas Cookie Cutters', points: 32 },
      { text: 'Rolling Pin', points: 20 },
      { text: 'Piping Bags & Tips', points: 14 },
      { text: 'Cooling Racks', points: 10 },
      { text: 'Cookie Press / Spritz Gun', points: 8 },
      { text: 'Cookie Scoop', points: 7 },
      { text: 'Silicone Baking Mats', points: 5 },
      { text: 'Flour Sifter', points: 4 }
    ]
  },
  {
    id: 'ul-124',
    category: 'Christmas Baking',
    question: 'Name a delicious filling people spoon into holiday thumbprint cookies.',
    answers: [
      { text: 'Raspberry Jam', points: 33 },
      { text: 'Strawberry Jam', points: 20 },
      { text: 'Chocolate Ganache / Kiss', points: 13 },
      { text: 'Apricot Preserves', points: 10 },
      { text: 'Salted Caramel', points: 8 },
      { text: 'Lemon Curd', points: 7 },
      { text: 'Nutella', points: 5 },
      { text: 'Cherry or Cranberry Jam', points: 4 }
    ]
  },
  {
    id: 'ul-125',
    category: 'Christmas Baking',
    question: 'Name an ingredient that gives gingerbread cookies their signature flavor and color.',
    answers: [
      { text: 'Molasses', points: 34 },
      { text: 'Ground Ginger', points: 20 },
      { text: 'Brown Sugar', points: 14 },
      { text: 'Cinnamon', points: 10 },
      { text: 'Ground Cloves', points: 8 },
      { text: 'Nutmeg', points: 6 },
      { text: 'Allspice', points: 4 },
      { text: 'Butter', points: 4 }
    ]
  },
  {
    id: 'ul-126',
    category: 'Christmas Baking',
    question: 'Name a rule people have at a neighborhood Christmas Cookie Exchange.',
    answers: [
      { text: 'Cookies Must Be Homemade', points: 31 },
      { text: 'Bring a Set Dozen Count', points: 20 },
      { text: 'Include Printed Recipe Cards', points: 15 },
      { text: 'No Duplicate Cookie Types', points: 10 },
      { text: 'Label Allergens (Nuts / Gluten)', points: 8 },
      { text: 'Bring Your Own Tin / Container', points: 6 },
      { text: 'Keep One Dozen Out for Tasting', points: 6 },
      { text: 'Festive Packaging Required', points: 4 }
    ]
  },
  {
    id: 'ul-127',
    category: 'Christmas Snacks',
    question: 'Name an ingredient tossed into a sweet-and-salty Christmas Chex Snack Mix.',
    answers: [
      { text: 'Chex Cereal', points: 28 },
      { text: 'Mini Pretzels', points: 22 },
      { text: 'Red & Green M&Ms', points: 14 },
      { text: 'Melted White Chocolate', points: 10 },
      { text: 'Peanuts or Pecans', points: 8 },
      { text: 'Mini Marshmallows', points: 7 },
      { text: 'Holiday Sprinkles', points: 6 },
      { text: 'Popcorn', points: 5 }
    ]
  },
  {
    id: 'ul-128',
    category: 'Christmas Snacks',
    question: 'Name a chocolate brand or box people give as a classic Christmas gift.',
    answers: [
      { text: 'Lindt Lindor Truffles', points: 29 },
      { text: 'Ferrero Rocher', points: 21 },
      { text: 'Ghirardelli Squares', points: 14 },
      { text: 'Russell Stover / Whitman’s Sampler', points: 11 },
      { text: 'Godiva', points: 8 },
      { text: 'See’s Candies', points: 7 },
      { text: 'Terry’s Chocolate Orange', points: 6 },
      { text: 'Toblerone', points: 4 }
    ]
  },
  {
    id: 'ul-129',
    category: 'Christmas Snacks',
    question: 'Name a sweet snack people roast or toast by the fireplace on Christmas Eve.',
    answers: [
      { text: 'Marshmallows / S’mores', points: 35 },
      { text: 'Chestnuts', points: 22 },
      { text: 'Spiced Apples', points: 12 },
      { text: 'Popcorn in a Popper', points: 9 },
      { text: 'Pecans / Walnuts', points: 7 },
      { text: 'Gingerbread S’mores', points: 6 },
      { text: 'Cinnamon Sugar Bread', points: 5 },
      { text: 'Hot Dogs (for Kids)', points: 4 }
    ]
  },
  {
    id: 'ul-130',
    category: 'Christmas Party Food',
    question: 'Name a puff-pastry appetizer people bake golden brown for Christmas parties.',
    answers: [
      { text: 'Baked Brie en Croûte', points: 30 },
      { text: 'Pigs in a Blanket / Sausage Rolls', points: 21 },
      { text: 'Cranberry Brie Bites', points: 15 },
      { text: 'Puff Pastry Christmas Tree', points: 10 },
      { text: 'Spinach & Feta Puffs', points: 8 },
      { text: 'Cheese Straws / Twists', points: 7 },
      { text: 'Beef Wellington Bites', points: 5 },
      { text: 'Mushroom Tartlets', points: 4 }
    ]
  },
  {
    id: 'ul-131',
    category: 'Christmas Party Food',
    question: 'Name a garnish that turns any party appetizer platter instantly Christmassy.',
    answers: [
      { text: 'Fresh Rosemary Sprigs', points: 32 },
      { text: 'Ruby Cranberries', points: 20 },
      { text: 'Pomegranate Seeds', points: 14 },
      { text: 'Red & Green Bell Peppers', points: 10 },
      { text: 'Holly-Shaped Cheese Cutouts', points: 8 },
      { text: 'Cherry Tomatoes & Basil', points: 7 },
      { text: 'Edible Gold Flakes / Stars', points: 5 },
      { text: 'Powdered Sugar "Snow"', points: 4 }
    ]
  },
  {
    id: 'ul-132',
    category: 'Christmas Party Food',
    question: 'Name a filling stuffed inside holiday mushrooms for a Christmas party.',
    answers: [
      { text: 'Cream Cheese', points: 28 },
      { text: 'Garlic & Herbs', points: 20 },
      { text: 'Parmesan Cheese', points: 15 },
      { text: 'Italian Sausage', points: 11 },
      { text: 'Breadcrumbs', points: 9 },
      { text: 'Crab Meat', points: 7 },
      { text: 'Spinach', points: 6 },
      { text: 'Crispy Bacon', points: 4 }
    ]
  },
  {
    id: 'ul-133',
    category: 'Christmas Party Food',
    question: 'Name a fun theme for a DIY holiday food bar at a Christmas party.',
    answers: [
      { text: 'Hot Chocolate Bar', points: 34 },
      { text: 'Cookie Decorating Station', points: 19 },
      { text: 'Charcuterie Grazing Table', points: 14 },
      { text: 'Mashed Potato Martini Bar', points: 10 },
      { text: 'Build-Your-Own Waffle / Pancake Bar', points: 8 },
      { text: 'Chili & Baked Potato Bar', points: 6 },
      { text: 'Mimosa & Cider Bar', points: 5 },
      { text: 'S’mores & Fondue Bar', points: 4 }
    ]
  },
  {
    id: 'ul-134',
    category: 'Traditional Holiday Dishes',
    question: 'Name a popular Christmas dish served in the American South.',
    answers: [
      { text: 'Cornbread Dressing', points: 29 },
      { text: 'Baked Mac & Cheese', points: 21 },
      { text: 'Glazed Ham', points: 14 },
      { text: 'Sweet Potato Pie / Casserole', points: 11 },
      { text: 'Pecan Pie', points: 8 },
      { text: 'Collard Greens', points: 7 },
      { text: 'Ambrosia Salad', points: 6 },
      { text: 'Deviled Eggs', points: 4 }
    ]
  },
  {
    id: 'ul-135',
    category: 'Traditional Holiday Dishes',
    question: 'Name a festive French Christmas Eve (Réveillon) delicacy.',
    answers: [
      { text: 'Bûche de Noël (Yule Log)', points: 32 },
      { text: 'Champagne', points: 20 },
      { text: 'Oysters', points: 14 },
      { text: 'Roast Capon / Goose', points: 10 },
      { text: 'Smoked Salmon', points: 8 },
      { text: 'Foie Gras / Pâté', points: 7 },
      { text: 'Cheese Course', points: 5 },
      { text: 'Roasted Chestnuts', points: 4 }
    ]
  },
  {
    id: 'ul-136',
    category: 'Traditional Holiday Dishes',
    question: 'Name a popular Polish or Eastern European Christmas Eve (Wigilia) food.',
    answers: [
      { text: 'Pierogi', points: 34 },
      { text: 'Borscht (Beet Soup)', points: 19 },
      { text: 'Poppy Seed Roll (Makowiec)', points: 14 },
      { text: 'Sauerkraut & Mushrooms', points: 10 },
      { text: 'Fried Carp / Fish', points: 8 },
      { text: 'Kielbasa', points: 6 },
      { text: 'Honey Spice Cake (Piernik)', points: 5 },
      { text: 'Kompot (Dried Fruit Drink)', points: 4 }
    ]
  },
  {
    id: 'ul-137',
    category: 'Traditional Holiday Dishes',
    question: 'Name a Filipino Christmas Eve (Noche Buena) favorite dish.',
    answers: [
      { text: 'Lechon (Roast Pig)', points: 30 },
      { text: 'Hamón (Sweet Glazed Ham)', points: 21 },
      { text: 'Lumpia (Spring Rolls)', points: 15 },
      { text: 'Queso de Bola (Edam Cheese)', points: 10 },
      { text: 'Bibingka (Rice Cake)', points: 8 },
      { text: 'Pancit (Noodles)', points: 7 },
      { text: 'Fruit Salad / Buko Pandan', points: 5 },
      { text: 'Puto Bumbong', points: 4 }
    ]
  },
  {
    id: 'ul-138',
    category: 'Christmas Food Preparation',
    question: 'Name an appliance running overtime in the kitchen on Christmas morning.',
    answers: [
      { text: 'The Oven', points: 34 },
      { text: 'Coffee Maker / Espresso Machine', points: 20 },
      { text: 'Slow Cooker / Crock-Pot', points: 14 },
      { text: 'Dishwasher', points: 10 },
      { text: 'Stand Mixer', points: 8 },
      { text: 'Waffle Iron / Griddle', points: 6 },
      { text: 'Air Fryer', points: 4 },
      { text: 'Microwave', points: 4 }
    ]
  },
  {
    id: 'ul-139',
    category: 'Christmas Food Preparation',
    question: 'Name a job the head chef assigns to kids or helpers in the Christmas kitchen.',
    answers: [
      { text: 'Setting the Table', points: 30 },
      { text: 'Peeling Potatoes', points: 21 },
      { text: 'Frosting & Sprinkling Cookies', points: 15 },
      { text: 'Stirring the Pot / Gravy', points: 10 },
      { text: 'Washing Vegetables', points: 8 },
      { text: 'Folding Napkins', points: 7 },
      { text: 'Refilling Drinks & Ice', points: 5 },
      { text: 'Taste-Testing!', points: 4 }
    ]
  },
  {
    id: 'ul-140',
    category: 'Christmas Food Preparation',
    question: 'Name something you run out of space for in the refrigerator during Christmas week.',
    answers: [
      { text: 'The Giant Turkey', points: 32 },
      { text: 'Leftover Containers', points: 20 },
      { text: 'Pies & Cakes', points: 14 },
      { text: 'Drinks / Wine / Beer', points: 10 },
      { text: 'Casserole Dishes', points: 8 },
      { text: 'Milk & Eggnog Cartons', points: 7 },
      { text: 'Cookie Dough Bowls', points: 5 },
      { text: 'Charcuterie Platters', points: 4 }
    ]
  },
  {
    id: 'ul-141',
    category: 'Christmas Food Preferences',
    question: 'Name a food people pretend they’re "just taking a tiny sliver of" at Christmas.',
    answers: [
      { text: 'Pie (Apple, Pecan, or Pumpkin)', points: 33 },
      { text: 'Fudge', points: 20 },
      { text: 'Cheesecake / Yule Log', points: 13 },
      { text: 'Baked Brie / Cheese', points: 10 },
      { text: 'Honey-Glazed Ham', points: 8 },
      { text: 'Peppermint Bark', points: 7 },
      { text: 'Christmas Pudding', points: 5 },
      { text: 'Fruitcake', points: 4 }
    ]
  },
  {
    id: 'ul-142',
    category: 'Christmas Food Preferences',
    question: 'Name a store-bought holiday food people stock up on before it disappears in January.',
    answers: [
      { text: 'Eggnog', points: 31 },
      { text: 'Peppermint Bark', points: 20 },
      { text: 'Candy Canes', points: 15 },
      { text: 'Holiday Coffee Creamers', points: 10 },
      { text: 'Panettone / Gingerbread Kits', points: 8 },
      { text: 'Cranberry Sauce / Fresh Cranberries', points: 6 },
      { text: 'Seasonal Ice Cream', points: 6 },
      { text: 'Holiday Chocolates on Sale', points: 4 }
    ]
  },
  {
    id: 'ul-143',
    category: 'Christmas Food Preferences',
    question: 'Name a restaurant or takeout option families pick when nobody wants to cook on Christmas.',
    answers: [
      { text: 'Chinese Food', points: 35 },
      { text: 'Hotel Buffet / Steakhouse', points: 18 },
      { text: 'Indian Cuisine', points: 14 },
      { text: 'Pizza (Pre-Ordered / Frozen)', points: 10 },
      { text: 'Grocery Store Catered Feast', points: 8 },
      { text: 'Japanese / Sushi', points: 6 },
      { text: 'BBQ Smokehouse', points: 5 },
      { text: '24-Hour Diner', points: 4 }
    ]
  },
  {
    id: 'ul-144',
    category: 'Christmas Food Disasters',
    question: 'Name something embarrassing that happens while carving the Christmas turkey or roast.',
    answers: [
      { text: 'Meat Slices Shred Into Chunks', points: 30 },
      { text: 'Turkey Slides Off the Platter', points: 21 },
      { text: 'Knife Is Way Too Dull', points: 15 },
      { text: 'Discovering It’s Still Pink Inside', points: 10 },
      { text: 'Juices Splash Across the Tablecloth', points: 8 },
      { text: 'Electric Knife Breaks or Jams', points: 7 },
      { text: 'Dropping a Drumstick on the Floor', points: 5 },
      { text: 'Everyone Giving Unsolicited Advice', points: 4 }
    ]
  },
  {
    id: 'ul-145',
    category: 'Christmas Food Disasters',
    question: 'Name a kitchen mess that takes forever to clean after Christmas dinner.',
    answers: [
      { text: 'Baked-On Roasting Pan Grease', points: 34 },
      { text: 'Tower of Pots & Mixing Bowls', points: 19 },
      { text: 'Red Wine or Cranberry Stains', points: 14 },
      { text: 'Flour & Icing Sugar Everywhere', points: 10 },
      { text: 'Caked-On Casserole Dishes', points: 8 },
      { text: 'Burnt Pie Drip on the Oven Floor', points: 6 },
      { text: 'Sticky Frosting & Sprinkles', points: 5 },
      { text: 'Overflowing Trash & Recycling', points: 4 }
    ]
  },
  {
    id: 'ul-146',
    category: 'Christmas Food Disasters',
    question: 'Name a reason Christmas dinner ends up being served two hours late.',
    answers: [
      { text: 'Turkey Took Way Longer to Cook', points: 35 },
      { text: 'Not Enough Oven Space', points: 18 },
      { text: 'Waiting for Late Relatives', points: 14 },
      { text: 'Opening Gifts Took Forever', points: 10 },
      { text: 'Last-Minute Grocery Run', points: 8 },
      { text: 'Side Dishes Kept Cooling Down', points: 6 },
      { text: 'Too Much Chatting & Appetizers', points: 5 },
      { text: 'Oven Temperature Set Wrong', points: 4 }
    ]
  },
  {
    id: 'ul-147',
    category: 'Christmas Family Dinner Situations',
    question: 'Name something relatives hover around in the kitchen while waiting for Christmas dinner.',
    answers: [
      { text: 'The Cheese & Charcuterie Board', points: 31 },
      { text: 'The Freshly Carved Turkey / Ham', points: 20 },
      { text: 'The Wine & Drink Counter', points: 15 },
      { text: 'The Cookie Platter', points: 10 },
      { text: 'The Warm Dinner Rolls', points: 8 },
      { text: 'The Dip & Chips Bowl', points: 6 },
      { text: 'The Simmering Gravy Pot', points: 6 },
      { text: 'The Oven Window', points: 4 }
    ]
  },
  {
    id: 'ul-148',
    category: 'Christmas Family Dinner Situations',
    question: 'Name a classic question every host asks halfway through Christmas dinner.',
    answers: [
      { text: '"Does anyone want seconds?"', points: 32 },
      { text: '"Is the turkey moist / how does it taste?"', points: 20 },
      { text: '"Who needs a drink refill?"', points: 14 },
      { text: '"Did you save room for dessert?"', points: 10 },
      { text: '"Has everyone tried the stuffing?"', points: 8 },
      { text: '"Is anyone still hungry?"', points: 7 },
      { text: '"Who wants coffee with pie?"', points: 5 },
      { text: '"Did I forget to bring out the rolls?"', points: 4 }
    ]
  },
  {
    id: 'ul-149',
    category: 'Christmas Family Dinner Situations',
    question: 'Name an activity families do right after clearing the Christmas dinner table.',
    answers: [
      { text: 'Play Board Games or Trivia (FEUD!)', points: 29 },
      { text: 'Watch a Christmas Movie', points: 22 },
      { text: 'Eat Dessert & Drink Coffee', points: 15 },
      { text: 'Take a Post-Dinner Nap', points: 11 },
      { text: 'Go for a Winter Walk / See Lights', points: 8 },
      { text: 'Open More Presents / Stockings', points: 6 },
      { text: 'Do the Dishes Together', points: 5 },
      { text: 'Chat Around the Fireplace', points: 4 }
    ]
  },
  {
    id: 'ul-150',
    category: 'Christmas Family Dinner Situations',
    question: 'Name what makes a Christmas meal feel truly unforgettable.',
    answers: [
      { text: 'Being Surrounded by Family & Friends', points: 33 },
      { text: 'Grandma’s Secret Recipes', points: 20 },
      { text: 'Laughter & Holiday Stories', points: 14 },
      { text: 'Candlelight & Festive Decorations', points: 10 },
      { text: 'Christmas Music Playing Softly', points: 8 },
      { text: 'Warm Homemade Desserts', points: 6 },
      { text: 'Everyone Cooking Together', points: 5 },
      { text: 'Snow Falling Outside the Window', points: 4 }
    ]
  }
];

module.exports = STANDARD_ULTIMATE_EXTRA_ROUNDS;
