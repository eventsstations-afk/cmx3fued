/**
 * CHRISTMAS FOOD FEUD — CLASSIC EDITION (70 UNIQUE SURVEY ROUNDS)
 * Authoritative server-side question bank. NEVER served directly to players or audience.
 * Every round has 1 unique question, 8 unique ranked answers, and exact total = 100 points.
 */

const STANDARD_CLASSIC_ROUNDS = [
  // === CHRISTMAS DINNER (1-10) ===
  {
    id: 'cl-001',
    category: 'Christmas Dinner',
    question: 'Name a popular food people serve at Christmas dinner.',
    answers: [
      { text: 'Roast Turkey', points: 28 },
      { text: 'Glazed Ham', points: 22 },
      { text: 'Stuffing', points: 14 },
      { text: 'Mashed Potatoes', points: 10 },
      { text: 'Cranberry Sauce', points: 8 },
      { text: 'Green Bean Casserole', points: 7 },
      { text: 'Sweet Potatoes', points: 6 },
      { text: 'Dinner Rolls', points: 5 }
    ]
  },
  {
    id: 'cl-002',
    category: 'Christmas Dinner',
    question: 'Name a main meat or roast people choose for Christmas dinner instead of turkey.',
    answers: [
      { text: 'Honey-Glazed Ham', points: 32 },
      { text: 'Prime Rib / Roast Beef', points: 22 },
      { text: 'Roast Duck', points: 12 },
      { text: 'Roast Goose', points: 10 },
      { text: 'Roast Chicken', points: 9 },
      { text: 'Rack of Lamb', points: 6 },
      { text: 'Pork Loin Roast', points: 5 },
      { text: 'Baked Salmon', points: 4 }
    ]
  },
  {
    id: 'cl-003',
    category: 'Christmas Dinner',
    question: 'Name a side dish that always disappears first from the Christmas table.',
    answers: [
      { text: 'Mashed Potatoes', points: 26 },
      { text: 'Macaroni and Cheese', points: 20 },
      { text: 'Stuffing / Dressing', points: 16 },
      { text: 'Warm Dinner Rolls', points: 12 },
      { text: 'Roasted Brussels Sprouts', points: 9 },
      { text: 'Candied Yams', points: 7 },
      { text: 'Honey-Glazed Carrots', points: 6 },
      { text: 'Scalloped Potatoes', points: 4 }
    ]
  },
  {
    id: 'cl-004',
    category: 'Christmas Dinner',
    question: 'Name a sauce, glaze, or gravy poured generously over Christmas dinner.',
    answers: [
      { text: 'Turkey Gravy', points: 34 },
      { text: 'Cranberry Sauce', points: 19 },
      { text: 'Brown Sugar Ham Glaze', points: 14 },
      { text: 'Horseradish Cream', points: 10 },
      { text: 'Au Jus', points: 8 },
      { text: 'Bread Sauce', points: 6 },
      { text: 'Garlic Herb Butter', points: 5 },
      { text: 'Apple Sauce', points: 4 }
    ]
  },
  {
    id: 'cl-005',
    category: 'Christmas Dinner',
    question: 'Name a vegetable commonly roasted or served on Christmas Day.',
    answers: [
      { text: 'Brussels Sprouts', points: 25 },
      { text: 'Carrots', points: 21 },
      { text: 'Green Beans', points: 16 },
      { text: 'Potatoes', points: 12 },
      { text: 'Parsnips', points: 9 },
      { text: 'Corn', points: 7 },
      { text: 'Asparagus', points: 6 },
      { text: 'Broccoli', points: 4 }
    ]
  },
  {
    id: 'cl-006',
    category: 'Christmas Dinner',
    question: 'Name an ingredient people love to mix into homemade Christmas stuffing.',
    answers: [
      { text: 'Celery', points: 24 },
      { text: 'Onions', points: 20 },
      { text: 'Sage & Fresh Herbs', points: 16 },
      { text: 'Sausage', points: 12 },
      { text: 'Dried Cranberries', points: 10 },
      { text: 'Chestnuts or Pecans', points: 8 },
      { text: 'Apples', points: 6 },
      { text: 'Cornbread', points: 4 }
    ]
  },
  {
    id: 'cl-007',
    category: 'Christmas Dinner',
    question: 'Name a delicious sandwich or meal people make with Christmas dinner leftovers.',
    answers: [
      { text: 'Turkey & Cranberry Sandwich', points: 35 },
      { text: 'Turkey Pot Pie', points: 18 },
      { text: 'Turkey Noodle Soup', points: 14 },
      { text: 'Ham & Cheese Sliders', points: 10 },
      { text: 'Leftover Hash & Eggs', points: 8 },
      { text: 'Hot Open-Faced Turkey Plate', points: 6 },
      { text: 'Stuffing Waffles', points: 5 },
      { text: 'Split Pea & Ham Soup', points: 4 }
    ]
  },
  {
    id: 'cl-008',
    category: 'Christmas Dinner',
    question: 'Name a soup or starter served before the main Christmas feast.',
    answers: [
      { text: 'Butternut Squash Soup', points: 28 },
      { text: 'Shrimp Cocktail', points: 20 },
      { text: 'French Onion Soup', points: 15 },
      { text: 'Cream of Mushroom Soup', points: 11 },
      { text: 'Smoked Salmon Crostini', points: 9 },
      { text: 'Winter Caesar Salad', points: 7 },
      { text: 'Lobster Bisque', points: 6 },
      { text: 'Baked Brie', points: 4 }
    ]
  },
  {
    id: 'cl-009',
    category: 'Christmas Dinner',
    question: 'Name a vegetarian centerpiece dish people serve at Christmas dinner.',
    answers: [
      { text: 'Mushroom Wellington', points: 27 },
      { text: 'Stuffed Acorn Squash', points: 22 },
      { text: 'Nut Roast', points: 15 },
      { text: 'Vegetable Lasagna', points: 11 },
      { text: 'Roasted Cauliflower Steak', points: 8 },
      { text: 'Spinach & Ricotta Tart', points: 7 },
      { text: 'Tofurky Roast', points: 6 },
      { text: 'Stuffed Portobello Mushrooms', points: 4 }
    ]
  },
  {
    id: 'cl-010',
    category: 'Christmas Dinner',
    question: 'Name something people always pass around the Christmas dinner table.',
    answers: [
      { text: 'Gravy Boat', points: 30 },
      { text: 'Basket of Dinner Rolls', points: 21 },
      { text: 'Salt & Pepper Shakers', points: 15 },
      { text: 'Butter Dish', points: 10 },
      { text: 'Cranberry Sauce Bowl', points: 8 },
      { text: 'Mashed Potato Bowl', points: 7 },
      { text: 'Pitcher of Water or Wine', points: 5 },
      { text: 'Napkins', points: 4 }
    ]
  },

  // === CHRISTMAS DESSERTS (11-18) ===
  {
    id: 'cl-011',
    category: 'Christmas Desserts',
    question: 'Name a classic dessert served after Christmas dinner.',
    answers: [
      { text: 'Apple Pie', points: 26 },
      { text: 'Pumpkin Pie', points: 20 },
      { text: 'Christmas Pudding', points: 16 },
      { text: 'Yule Log (Bûche de Noël)', points: 12 },
      { text: 'Pecan Pie', points: 9 },
      { text: 'Gingerbread Cake', points: 7 },
      { text: 'Fruitcake', points: 6 },
      { text: 'Cheesecake', points: 4 }
    ]
  },
  {
    id: 'cl-012',
    category: 'Christmas Desserts',
    question: 'Name a topping people put on Christmas pie or pudding.',
    answers: [
      { text: 'Whipped Cream', points: 33 },
      { text: 'Vanilla Ice Cream', points: 24 },
      { text: 'Brandy Butter / Hard Sauce', points: 13 },
      { text: 'Custard', points: 9 },
      { text: 'Caramel Sauce', points: 7 },
      { text: 'Powdered Sugar', points: 6 },
      { text: 'Cinnamon', points: 4 },
      { text: 'Chocolate Drizzle', points: 4 }
    ]
  },
  {
    id: 'cl-013',
    category: 'Christmas Desserts',
    question: 'Name a Christmas candy or sweet treat people find in stockings.',
    answers: [
      { text: 'Candy Canes', points: 31 },
      { text: 'Chocolate Coins', points: 20 },
      { text: 'Peppermint Bark', points: 15 },
      { text: 'Chocolate Santa', points: 10 },
      { text: 'Chocolate Orange', points: 8 },
      { text: 'Fudge', points: 6 },
      { text: 'Gummy Snowmen / Gumdrops', points: 6 },
      { text: 'Peanut Brittle', points: 4 }
    ]
  },
  {
    id: 'cl-014',
    category: 'Christmas Desserts',
    question: 'Name a flavor that instantly makes any dessert taste like Christmas.',
    answers: [
      { text: 'Peppermint', points: 30 },
      { text: 'Gingerbread', points: 21 },
      { text: 'Cinnamon', points: 15 },
      { text: 'Eggnog', points: 10 },
      { text: 'Cranberry Orange', points: 8 },
      { text: 'Nutmeg & Clove', points: 7 },
      { text: 'Hot Chocolate / Mocha', points: 5 },
      { text: 'Caramelized Apple', points: 4 }
    ]
  },
  {
    id: 'cl-015',
    category: 'Christmas Desserts',
    question: 'Name a festive Christmas dessert that gets decorated to look like a holiday symbol.',
    answers: [
      { text: 'Yule Log Cake', points: 28 },
      { text: 'Gingerbread House', points: 22 },
      { text: 'Christmas Tree Cupcakes', points: 14 },
      { text: 'Snowman Cake Pops', points: 10 },
      { text: 'Wreath Bundt Cake', points: 8 },
      { text: 'Santa Hat Brownies', points: 7 },
      { text: 'Reindeer Cookies', points: 6 },
      { text: 'Ornament Truffles', points: 5 }
    ]
  },
  {
    id: 'cl-016',
    category: 'Christmas Desserts',
    question: 'Name a rich chocolate treat people make or buy for Christmas.',
    answers: [
      { text: 'Chocolate Fudge', points: 29 },
      { text: 'Chocolate Truffles', points: 21 },
      { text: 'Peppermint Chocolate Bark', points: 14 },
      { text: 'Chocolate-Covered Pretzels', points: 11 },
      { text: 'Hot Cocoa Bombs', points: 8 },
      { text: 'Chocolate Crinkle Cookies', points: 7 },
      { text: 'Chocolate Yule Log', points: 6 },
      { text: 'Chocolate-Dipped Strawberries', points: 4 }
    ]
  },
  {
    id: 'cl-017',
    category: 'Christmas Desserts',
    question: 'Name a traditional European Christmas pastry or sweet bread.',
    answers: [
      { text: 'Panettone', points: 30 },
      { text: 'Stollen', points: 21 },
      { text: 'Mince Pies', points: 15 },
      { text: 'Bûche de Noël', points: 10 },
      { text: 'Pfeffernüsse', points: 8 },
      { text: 'Kringla / Kringle', points: 7 },
      { text: 'Pandoro', points: 5 },
      { text: 'Speculoos', points: 4 }
    ]
  },
  {
    id: 'cl-018',
    category: 'Christmas Desserts',
    question: 'Name an ingredient inside a traditional Christmas fruitcake or pudding.',
    answers: [
      { text: 'Raisins', points: 26 },
      { text: 'Candied Cherries', points: 20 },
      { text: 'Pecans or Walnuts', points: 16 },
      { text: 'Brandy or Rum', points: 12 },
      { text: 'Candied Orange Peel', points: 9 },
      { text: 'Cinnamon & Nutmeg', points: 7 },
      { text: 'Dried Cranberries', points: 6 },
      { text: 'Brown Sugar / Molasses', points: 4 }
    ]
  },

  // === CHRISTMAS BREAKFAST (19-24) ===
  {
    id: 'cl-019',
    category: 'Christmas Breakfast',
    question: 'Name a favorite food families eat on Christmas morning.',
    answers: [
      { text: 'Cinnamon Rolls', points: 32 },
      { text: 'Pancakes', points: 20 },
      { text: 'Bacon & Eggs', points: 14 },
      { text: 'French Toast', points: 10 },
      { text: 'Breakfast Casserole', points: 8 },
      { text: 'Waffles', points: 7 },
      { text: 'Sausage Links', points: 5 },
      { text: 'Bagels & Smoked Salmon', points: 4 }
    ]
  },
  {
    id: 'cl-020',
    category: 'Christmas Breakfast',
    question: 'Name something people pour or spread on Christmas morning pancakes or waffles.',
    answers: [
      { text: 'Maple Syrup', points: 35 },
      { text: 'Butter', points: 18 },
      { text: 'Whipped Cream', points: 14 },
      { text: 'Fresh Berries', points: 10 },
      { text: 'Powdered Sugar', points: 8 },
      { text: 'Chocolate Chips', points: 6 },
      { text: 'Nutella', points: 5 },
      { text: 'Cinnamon Sugar', points: 4 }
    ]
  },
  {
    id: 'cl-021',
    category: 'Christmas Breakfast',
    question: 'Name a savory ingredient baked into a Christmas morning breakfast strata or casserole.',
    answers: [
      { text: 'Eggs', points: 28 },
      { text: 'Breakfast Sausage', points: 22 },
      { text: 'Cheddar Cheese', points: 14 },
      { text: 'Bacon', points: 10 },
      { text: 'Hash Browns / Potatoes', points: 8 },
      { text: 'Cubed Bread', points: 7 },
      { text: 'Diced Ham', points: 6 },
      { text: 'Bell Peppers & Spinach', points: 5 }
    ]
  },
  {
    id: 'cl-022',
    category: 'Christmas Breakfast',
    question: 'Name a pastry or sweet bread people serve with coffee on Christmas morning.',
    answers: [
      { text: 'Cinnamon Rolls', points: 31 },
      { text: 'Coffee Cake', points: 20 },
      { text: 'Croissants', points: 15 },
      { text: 'Monkey Bread', points: 10 },
      { text: 'Cranberry Orange Muffins', points: 8 },
      { text: 'Danish Pastry', points: 6 },
      { text: 'Panettone French Toast', points: 6 },
      { text: 'Scones', points: 4 }
    ]
  },
  {
    id: 'cl-023',
    category: 'Christmas Breakfast',
    question: 'Name a drink adults love to sip during Christmas brunch.',
    answers: [
      { text: 'Mimosa', points: 34 },
      { text: 'Spiced Coffee / Latte', points: 19 },
      { text: 'Bloody Mary', points: 14 },
      { text: 'Irish Coffee', points: 10 },
      { text: 'Champagne / Prosecco', points: 8 },
      { text: 'Hot Chocolate', points: 6 },
      { text: 'Orange Juice', points: 5 },
      { text: 'Holiday Tea', points: 4 }
    ]
  },
  {
    id: 'cl-024',
    category: 'Christmas Breakfast',
    question: 'Name a quick bite kids sneak before Christmas breakfast is ready.',
    answers: [
      { text: 'Stocking Candy / Chocolate', points: 33 },
      { text: 'Leftover Santa Cookies', points: 20 },
      { text: 'Candy Cane', points: 13 },
      { text: 'Clementine / Tangerine', points: 10 },
      { text: 'Cinnamon Roll Center', points: 8 },
      { text: 'Crispy Bacon Strip', points: 7 },
      { text: 'Cereal', points: 5 },
      { text: 'Marshmallows', points: 4 }
    ]
  },

  // === CHRISTMAS DRINKS (25-30) ===
  {
    id: 'cl-025',
    category: 'Christmas Drinks',
    question: 'Name a popular drink people enjoy during the Christmas season.',
    answers: [
      { text: 'Hot Chocolate', points: 30 },
      { text: 'Eggnog', points: 21 },
      { text: 'Warm Apple Cider', points: 15 },
      { text: 'Mulled Wine', points: 10 },
      { text: 'Peppermint Mocha', points: 8 },
      { text: 'Christmas Punch', points: 7 },
      { text: 'Champagne', points: 5 },
      { text: 'Spiced Tea', points: 4 }
    ]
  },
  {
    id: 'cl-026',
    category: 'Christmas Drinks',
    question: 'Name something people add on top of a mug of Christmas hot chocolate.',
    answers: [
      { text: 'Mini Marshmallows', points: 34 },
      { text: 'Whipped Cream', points: 22 },
      { text: 'Crushed Candy Cane', points: 13 },
      { text: 'Chocolate Shavings', points: 9 },
      { text: 'Cinnamon Stick', points: 7 },
      { text: 'Caramel Drizzle', points: 6 },
      { text: 'Sprinkles', points: 5 },
      { text: 'Cocoa Powder', points: 4 }
    ]
  },
  {
    id: 'cl-027',
    category: 'Christmas Drinks',
    question: 'Name a spice or garnish floated in mulled wine or hot holiday cider.',
    answers: [
      { text: 'Cinnamon Stick', points: 33 },
      { text: 'Orange Slices', points: 20 },
      { text: 'Whole Cloves', points: 13 },
      { text: 'Star Anise', points: 10 },
      { text: 'Fresh Cranberries', points: 8 },
      { text: 'Nutmeg', points: 7 },
      { text: 'Apple Slices', points: 5 },
      { text: 'Rosemary Sprig', points: 4 }
    ]
  },
  {
    id: 'cl-028',
    category: 'Christmas Drinks',
    question: 'Name a spirit people splash into eggnog or warm holiday drinks.',
    answers: [
      { text: 'Rum', points: 29 },
      { text: 'Bourbon / Whiskey', points: 21 },
      { text: 'Brandy', points: 15 },
      { text: 'Baileys Irish Cream', points: 12 },
      { text: 'Peppermint Schnapps', points: 8 },
      { text: 'Kahlúa', points: 6 },
      { text: 'Amaretto', points: 5 },
      { text: 'Cognac', points: 4 }
    ]
  },
  {
    id: 'cl-029',
    category: 'Christmas Drinks',
    question: 'Name a seasonal holiday drink people order at a coffee shop in December.',
    answers: [
      { text: 'Peppermint Mocha', points: 32 },
      { text: 'Gingerbread Latte', points: 20 },
      { text: 'Caramel Brûlée Latte', points: 14 },
      { text: 'Eggnog Latte', points: 10 },
      { text: 'Sugar Cookie Latte', points: 8 },
      { text: 'Chestnut Praline Latte', points: 7 },
      { text: 'Hot Chocolate', points: 5 },
      { text: 'Spiced Chai Latte', points: 4 }
    ]
  },
  {
    id: 'cl-030',
    category: 'Christmas Drinks',
    question: 'Name an ingredient used to make a sparkling red Christmas party punch.',
    answers: [
      { text: 'Cranberry Juice', points: 31 },
      { text: 'Ginger Ale', points: 20 },
      { text: 'Pineapple Juice', points: 15 },
      { text: 'Orange Juice', points: 10 },
      { text: 'Lemon-Lime Soda', points: 8 },
      { text: 'Pomegranate Juice', points: 6 },
      { text: 'Sherbet Scoop', points: 6 },
      { text: 'Frozen Cranberries', points: 4 }
    ]
  },

  // === CHRISTMAS BAKING (31-37) ===
  {
    id: 'cl-031',
    category: 'Christmas Baking',
    question: 'Name a cookie people bake every December for Christmas.',
    answers: [
      { text: 'Sugar Cookies', points: 28 },
      { text: 'Gingerbread Men', points: 22 },
      { text: 'Snickerdoodles', points: 14 },
      { text: 'Shortbread Cookies', points: 10 },
      { text: 'Peanut Butter Blossoms', points: 8 },
      { text: 'Chocolate Chip Cookies', points: 7 },
      { text: 'Snowball / Wedding Cookies', points: 6 },
      { text: 'Thumbprint Jam Cookies', points: 5 }
    ]
  },
  {
    id: 'cl-032',
    category: 'Christmas Baking',
    question: 'Name a classic Christmas cookie-cutter shape.',
    answers: [
      { text: 'Christmas Tree', points: 29 },
      { text: 'Gingerbread Man', points: 21 },
      { text: 'Star', points: 14 },
      { text: 'Snowflake', points: 11 },
      { text: 'Candy Cane', points: 8 },
      { text: 'Snowman', points: 7 },
      { text: 'Santa Hat / Santa', points: 6 },
      { text: 'Reindeer', points: 4 }
    ]
  },
  {
    id: 'cl-033',
    category: 'Christmas Baking',
    question: 'Name an item used to decorate a gingerbread house.',
    answers: [
      { text: 'White Icing / Frosting', points: 30 },
      { text: 'Gumdrops', points: 21 },
      { text: 'Peppermint Candies', points: 15 },
      { text: 'Mini Candy Canes', points: 10 },
      { text: 'M&Ms / Chocolate Gems', points: 8 },
      { text: 'Sprinkles', points: 7 },
      { text: 'Pretzel Sticks', points: 5 },
      { text: 'Powdered Sugar Snow', points: 4 }
    ]
  },
  {
    id: 'cl-034',
    category: 'Christmas Baking',
    question: 'Name a baking staple you always run out of right in the middle of Christmas baking.',
    answers: [
      { text: 'Butter', points: 31 },
      { text: 'Eggs', points: 20 },
      { text: 'Brown Sugar', points: 15 },
      { text: 'Vanilla Extract', points: 10 },
      { text: 'All-Purpose Flour', points: 8 },
      { text: 'Powdered Sugar', points: 6 },
      { text: 'Parchment Paper', points: 6 },
      { text: 'Chocolate Chips', points: 4 }
    ]
  },
  {
    id: 'cl-035',
    category: 'Christmas Baking',
    question: 'Name a warm spice essential for Christmas baking.',
    answers: [
      { text: 'Cinnamon', points: 34 },
      { text: 'Nutmeg', points: 19 },
      { text: 'Ground Ginger', points: 14 },
      { text: 'Cloves', points: 10 },
      { text: 'Allspice', points: 8 },
      { text: 'Cardamom', points: 6 },
      { text: 'Anise', points: 5 },
      { text: 'Vanilla Bean', points: 4 }
    ]
  },
  {
    id: 'cl-036',
    category: 'Christmas Baking',
    question: 'Name something people leave out on Christmas Eve for Santa and his reindeer.',
    answers: [
      { text: 'Chocolate Chip Cookies', points: 30 },
      { text: 'Glass of Cold Milk', points: 24 },
      { text: 'Carrots for the Reindeer', points: 16 },
      { text: 'Frosted Sugar Cookies', points: 10 },
      { text: 'Gingerbread Cookies', points: 7 },
      { text: 'Mince Pie', points: 5 },
      { text: 'Apple Slices', points: 4 },
      { text: 'Hot Cocoa or Eggnog', points: 4 }
    ]
  },
  {
    id: 'cl-037',
    category: 'Christmas Baking',
    question: 'Name a homemade food gift people wrap in tins or jars for neighbors at Christmas.',
    answers: [
      { text: 'Assorted Cookie Tin', points: 32 },
      { text: 'Homemade Fudge', points: 20 },
      { text: 'Hot Cocoa Mix in a Jar', points: 14 },
      { text: 'Banana or Pumpkin Bread', points: 10 },
      { text: 'Peppermint Bark', points: 8 },
      { text: 'Spiced Roasted Nuts', points: 7 },
      { text: 'Cookie Mix in a Jar', points: 5 },
      { text: 'Homemade Jam or Preserves', points: 4 }
    ]
  },

  // === CHRISTMAS SNACKS (38-42) ===
  {
    id: 'cl-038',
    category: 'Christmas Snacks',
    question: 'Name a crunchy or salty snack served in bowls while watching Christmas movies.',
    answers: [
      { text: 'Caramel & Cheese Popcorn Tin', points: 28 },
      { text: 'Mixed Roasted Nuts', points: 20 },
      { text: 'Chocolate-Covered Pretzels', points: 15 },
      { text: 'Holiday Chex Mix', points: 11 },
      { text: 'Cheese & Crackers', points: 9 },
      { text: 'Kettle Corn', points: 7 },
      { text: 'Candied Pecans', points: 6 },
      { text: 'Pita Chips & Dip', points: 4 }
    ]
  },
  {
    id: 'cl-039',
    category: 'Christmas Snacks',
    question: 'Name a nut people roast or crack open at Christmas.',
    answers: [
      { text: 'Chestnuts', points: 32 },
      { text: 'Walnuts', points: 20 },
      { text: 'Pecans', points: 14 },
      { text: 'Almonds', points: 10 },
      { text: 'Peanuts', points: 8 },
      { text: 'Hazelnuts', points: 7 },
      { text: 'Pistachios', points: 5 },
      { text: 'Cashews', points: 4 }
    ]
  },
  {
    id: 'cl-040',
    category: 'Christmas Snacks',
    question: 'Name a fruit people associate with winter and Christmas stockings.',
    answers: [
      { text: 'Oranges / Clementines', points: 34 },
      { text: 'Cranberries', points: 19 },
      { text: 'Pears', points: 14 },
      { text: 'Apples', points: 10 },
      { text: 'Pomegranates', points: 8 },
      { text: 'Figs', points: 6 },
      { text: 'Cherries', points: 5 },
      { text: 'Dates', points: 4 }
    ]
  },
  {
    id: 'cl-041',
    category: 'Christmas Snacks',
    question: 'Name an item always found in a store-bought Christmas holiday gift basket.',
    answers: [
      { text: 'Summer Sausage', points: 26 },
      { text: 'Block of Cheddar Cheese', points: 20 },
      { text: 'Box of Crackers', points: 16 },
      { text: 'Chocolate Truffles', points: 12 },
      { text: 'Shortbread Cookies', points: 9 },
      { text: 'Mixed Nuts', points: 7 },
      { text: 'Jar of Mustard or Jam', points: 6 },
      { text: 'Hot Cocoa Packets', points: 4 }
    ]
  },
  {
    id: 'cl-042',
    category: 'Christmas Snacks',
    question: 'Name a sweet snack people keep in a candy dish on the coffee table all December.',
    answers: [
      { text: 'Peppermint Starlight Mints', points: 28 },
      { text: 'Red & Green M&Ms', points: 22 },
      { text: 'Hershey’s Kisses', points: 14 },
      { text: 'Mini Candy Canes', points: 10 },
      { text: 'Chocolate Lindt Truffles', points: 8 },
      { text: 'Ribbon Candy', points: 7 },
      { text: 'Caramels', points: 6 },
      { text: 'Chocolate-Covered Almonds', points: 5 }
    ]
  },

  // === CHRISTMAS PARTY FOOD (43-48) ===
  {
    id: 'cl-043',
    category: 'Christmas Party Food',
    question: 'Name a crowd-pleasing appetizer served at a Christmas cocktail party.',
    answers: [
      { text: 'Charcuterie Board', points: 27 },
      { text: 'Pigs in a Blanket', points: 22 },
      { text: 'Cranberry Glazed Meatballs', points: 15 },
      { text: 'Baked Brie with Jam', points: 11 },
      { text: 'Deviled Eggs', points: 8 },
      { text: 'Shrimp Cocktail', points: 7 },
      { text: 'Spinach Artichoke Dip', points: 6 },
      { text: 'Stuffed Mushrooms', points: 4 }
    ]
  },
  {
    id: 'cl-044',
    category: 'Christmas Party Food',
    question: 'Name an item arranged on a festive Christmas wreath charcuterie board.',
    answers: [
      { text: 'Brie or Cheddar Cubes', points: 26 },
      { text: 'Salami / Prosciutto Roses', points: 20 },
      { text: 'Rosemary Sprigs', points: 16 },
      { text: 'Crackers', points: 12 },
      { text: 'Red & Green Grapes', points: 9 },
      { text: 'Cranberries or Pomegranate', points: 7 },
      { text: 'Olives', points: 6 },
      { text: 'Fig Jam or Honey', points: 4 }
    ]
  },
  {
    id: 'cl-045',
    category: 'Christmas Party Food',
    question: 'Name a warm dip people scoop with chips or bread at a holiday party.',
    answers: [
      { text: 'Spinach & Artichoke Dip', points: 32 },
      { text: 'Buffalo Chicken Dip', points: 20 },
      { text: 'Baked Cheese / Queso Dip', points: 14 },
      { text: 'Hot Crab Dip', points: 10 },
      { text: 'French Onion Dip', points: 8 },
      { text: 'Cranberry Jalapeño Cream Cheese', points: 7 },
      { text: 'Bacon Cheddar Dip', points: 5 },
      { text: 'Chocolate Fondue', points: 4 }
    ]
  },
  {
    id: 'cl-046',
    category: 'Christmas Party Food',
    question: 'Name a bite-sized finger food guests can eat without a fork at a holiday gathering.',
    answers: [
      { text: 'Pigs in a Blanket', points: 28 },
      { text: 'Caprese Skewers', points: 20 },
      { text: 'Mini Quiches', points: 15 },
      { text: 'Cheese & Cracker Bites', points: 11 },
      { text: 'Bacon-Wrapped Dates / Scallops', points: 9 },
      { text: 'Cocktail Meatballs on Toothpicks', points: 7 },
      { text: 'Bruschetta', points: 6 },
      { text: 'Mini Sliders', points: 4 }
    ]
  },
  {
    id: 'cl-047',
    category: 'Christmas Party Food',
    question: 'Name a food people love to bring to an office Christmas potluck.',
    answers: [
      { text: 'Cookies / Brownies Platter', points: 30 },
      { text: 'Slow-Cooker Meatballs', points: 21 },
      { text: 'Veggie Tray with Ranch', points: 15 },
      { text: 'Macaroni and Cheese', points: 10 },
      { text: 'Chips & Dip', points: 8 },
      { text: 'Cheese Ball & Crackers', points: 7 },
      { text: 'Mini Sandwiches / Pinwheels', points: 5 },
      { text: 'Holiday Cupcakes', points: 4 }
    ]
  },
  {
    id: 'cl-048',
    category: 'Christmas Party Food',
    question: 'Name a food commonly served at a Christmas Eve open house.',
    answers: [
      { text: 'Chili or Soup Bar', points: 25 },
      { text: 'Tamales', points: 21 },
      { text: 'Ham Sliders', points: 16 },
      { text: 'Lasagna', points: 12 },
      { text: 'Shrimp & Seafood Platter', points: 9 },
      { text: 'Cheese & Meat Board', points: 7 },
      { text: 'Fondue', points: 6 },
      { text: 'Cookie & Cocoa Bar', points: 4 }
    ]
  },

  // === TRADITIONAL HOLIDAY DISHES (49-54) ===
  {
    id: 'cl-049',
    category: 'Traditional Holiday Dishes',
    question: 'Name a traditional Christmas dish from around the world.',
    answers: [
      { text: 'Tamales (Mexico)', points: 26 },
      { text: 'Roast Turkey & Pudding (UK/US)', points: 20 },
      { text: 'Feast of the Seven Fishes (Italy)', points: 16 },
      { text: 'Panettone (Italy)', points: 12 },
      { text: 'Bûche de Noël (France)', points: 9 },
      { text: 'Stollen (Germany)', points: 7 },
      { text: 'Pavlova (Australia/NZ)', points: 6 },
      { text: 'KFC Christmas Dinner (Japan)', points: 4 }
    ]
  },
  {
    id: 'cl-050',
    category: 'Traditional Holiday Dishes',
    question: 'Name a classic British Christmas dinner trimmings item.',
    answers: [
      { text: 'Pigs in Blankets', points: 29 },
      { text: 'Roast Potatoes', points: 21 },
      { text: 'Yorkshire Pudding', points: 14 },
      { text: 'Brussels Sprouts', points: 11 },
      { text: 'Sage & Onion Stuffing', points: 8 },
      { text: 'Honey-Roast Parsnips', points: 7 },
      { text: 'Bread Sauce', points: 6 },
      { text: 'Cranberry Sauce', points: 4 }
    ]
  },
  {
    id: 'cl-051',
    category: 'Traditional Holiday Dishes',
    question: 'Name a seafood item served at an Italian Feast of the Seven Fishes.',
    answers: [
      { text: 'Shrimp', points: 28 },
      { text: 'Calamari / Squid', points: 22 },
      { text: 'Baccalà (Salted Cod)', points: 14 },
      { text: 'Clams', points: 10 },
      { text: 'Mussels', points: 8 },
      { text: 'Lobster', points: 7 },
      { text: 'Scallops', points: 6 },
      { text: 'Octopus or Anchovies', points: 5 }
    ]
  },
  {
    id: 'cl-052',
    category: 'Traditional Holiday Dishes',
    question: 'Name a holiday dish traditionally served on Christmas Eve rather than Christmas Day.',
    answers: [
      { text: 'Tamales', points: 27 },
      { text: 'Seafood / Seven Fishes', points: 22 },
      { text: 'Lasagna / Baked Ziti', points: 15 },
      { text: 'Tourtière (Meat Pie)', points: 11 },
      { text: 'Oyster Stew / Clam Chowder', points: 8 },
      { text: 'Fondue', points: 7 },
      { text: 'Chinese Takeout', points: 6 },
      { text: 'Pierogi & Borscht', points: 4 }
    ]
  },
  {
    id: 'cl-053',
    category: 'Traditional Holiday Dishes',
    question: 'Name a food traditionally made with cranberries at Christmas.',
    answers: [
      { text: 'Cranberry Sauce', points: 35 },
      { text: 'Cranberry Orange Bread', points: 18 },
      { text: 'Cranberry Relish', points: 14 },
      { text: 'Cranberry Brie Bites', points: 10 },
      { text: 'Cranberry Stuffing', points: 8 },
      { text: 'Cranberry Punch', points: 6 },
      { text: 'Cranberry Bliss Bars', points: 5 },
      { text: 'Sugared Cranberries', points: 4 }
    ]
  },
  {
    id: 'cl-054',
    category: 'Traditional Holiday Dishes',
    question: 'Name a cozy winter soup or stew families make during Christmas week.',
    answers: [
      { text: 'Beef Stew', points: 28 },
      { text: 'Potato Leek / Baked Potato Soup', points: 20 },
      { text: 'Chicken & Dumplings', points: 15 },
      { text: 'Chili', points: 11 },
      { text: 'Butternut Squash Soup', points: 9 },
      { text: 'Ham & Bean Soup', points: 7 },
      { text: 'Clam Chowder', points: 6 },
      { text: 'French Onion Soup', points: 4 }
    ]
  },

  // === CHRISTMAS FOOD PREPARATION (55-58) ===
  {
    id: 'cl-055',
    category: 'Christmas Food Preparation',
    question: 'Name a kitchen tool you absolutely cannot survive Christmas cooking without.',
    answers: [
      { text: 'Meat Thermometer', points: 28 },
      { text: 'Roasting Pan', points: 22 },
      { text: 'Sharp Carving Knife', points: 14 },
      { text: 'Stand / Hand Mixer', points: 10 },
      { text: 'Turkey Baster', points: 8 },
      { text: 'Aluminum Foil', points: 7 },
      { text: 'Potato Masher', points: 6 },
      { text: 'Baking Sheets', points: 5 }
    ]
  },
  {
    id: 'cl-056',
    category: 'Christmas Food Preparation',
    question: 'Name a Christmas cooking task that takes the longest time.',
    answers: [
      { text: 'Roasting the Turkey', points: 33 },
      { text: 'Thawing the Turkey', points: 20 },
      { text: 'Peeling Potatoes', points: 13 },
      { text: 'Decorating Sugar Cookies', points: 10 },
      { text: 'Washing All the Dishes', points: 8 },
      { text: 'Making Pies from Scratch', points: 7 },
      { text: 'Simmering Homemade Gravy', points: 5 },
      { text: 'Chopping Vegetables for Stuffing', points: 4 }
    ]
  },
  {
    id: 'cl-057',
    category: 'Christmas Food Preparation',
    question: 'Name a shortcut cooks secretly use for Christmas dinner.',
    answers: [
      { text: 'Store-Bought Pie Crust / Pies', points: 30 },
      { text: 'Canned Cranberry Sauce', points: 21 },
      { text: 'Boxed Stuffing Mix', points: 15 },
      { text: 'Pre-Cooked Spiral Ham', points: 10 },
      { text: 'Frozen Dinner Rolls', points: 8 },
      { text: 'Jarred or Packet Gravy', points: 7 },
      { text: 'Refrigerated Cookie Dough', points: 5 },
      { text: 'Pre-Cut Vegetables', points: 4 }
    ]
  },
  {
    id: 'cl-058',
    category: 'Christmas Food Preparation',
    question: 'Name something people always forget to buy until Christmas Eve.',
    answers: [
      { text: 'Heavy Cream / Whipping Cream', points: 26 },
      { text: 'Butter', points: 20 },
      { text: 'Dinner Rolls', points: 16 },
      { text: 'Cranberry Sauce', points: 12 },
      { text: 'Ice / Drinks', points: 9 },
      { text: 'Aluminum Foil', points: 7 },
      { text: 'Fresh Herbs', points: 6 },
      { text: 'Batteries or Napkins', points: 4 }
    ]
  },

  // === CHRISTMAS FOOD PREFERENCES (59-62) ===
  {
    id: 'cl-059',
    category: 'Christmas Food Preferences',
    question: 'Name a polarizing Christmas food that people either love or refuse to touch.',
    answers: [
      { text: 'Fruitcake', points: 34 },
      { text: 'Eggnog', points: 19 },
      { text: 'Brussels Sprouts', points: 14 },
      { text: 'Canned Jellied Cranberry Sauce', points: 10 },
      { text: 'Mincemeat Pie', points: 8 },
      { text: 'Christmas Pudding', points: 6 },
      { text: 'Candy Canes', points: 5 },
      { text: 'Sweet Potato Marshmallow Bake', points: 4 }
    ]
  },
  {
    id: 'cl-060',
    category: 'Christmas Food Preferences',
    question: 'Name the one Christmas food people secretly wish they could eat year-round.',
    answers: [
      { text: 'Stuffing', points: 28 },
      { text: 'Eggnog', points: 20 },
      { text: 'Peppermint Bark', points: 15 },
      { text: 'Glazed Holiday Ham', points: 11 },
      { text: 'Gingerbread Cookies', points: 9 },
      { text: 'Peppermint Mocha', points: 7 },
      { text: 'Homemade Pies', points: 6 },
      { text: 'Yule Log Cake', points: 4 }
    ]
  },
  {
    id: 'cl-061',
    category: 'Christmas Food Preferences',
    question: 'Name a Christmas dinner item kids usually pile highest on their plate.',
    answers: [
      { text: 'Dinner Rolls', points: 31 },
      { text: 'Mashed Potatoes', points: 20 },
      { text: 'Macaroni and Cheese', points: 15 },
      { text: 'Cookies & Dessert', points: 10 },
      { text: 'Ham Slices', points: 8 },
      { text: 'Corn', points: 6 },
      { text: 'Turkey', points: 6 },
      { text: 'Candied Marshmallows on Yams', points: 4 }
    ]
  },
  {
    id: 'cl-062',
    category: 'Christmas Food Preferences',
    question: 'Name a Christmas food aroma that makes the whole house smell amazing.',
    answers: [
      { text: 'Baking Gingerbread Cookies', points: 29 },
      { text: 'Roasting Turkey', points: 21 },
      { text: 'Cinnamon Rolls in the Oven', points: 14 },
      { text: 'Simmering Mulled Cider', points: 11 },
      { text: 'Glazed Ham with Cloves', points: 8 },
      { text: 'Fresh Apple Pie', points: 7 },
      { text: 'Peppermint & Hot Cocoa', points: 6 },
      { text: 'Roasted Chestnuts', points: 4 }
    ]
  },

  // === CHRISTMAS FOOD DISASTERS (63-66) ===
  {
    id: 'cl-063',
    category: 'Christmas Food Disasters',
    question: 'Name a classic Christmas dinner cooking disaster.',
    answers: [
      { text: 'Dry or Burnt Turkey', points: 32 },
      { text: 'Turkey Still Frozen Inside', points: 20 },
      { text: 'Burnt Dinner Rolls', points: 14 },
      { text: 'Lumpy or Burnt Gravy', points: 10 },
      { text: 'Dropping a Dish on the Floor', points: 8 },
      { text: 'Forgetting to Turn Oven On', points: 7 },
      { text: 'Setting Off the Smoke Alarm', points: 5 },
      { text: 'Running Out of Oven Space', points: 4 }
    ]
  },
  {
    id: 'cl-064',
    category: 'Christmas Food Disasters',
    question: 'Name something that goes hilariously wrong when building a gingerbread house.',
    answers: [
      { text: 'The Roof Slides Off / Collapses', points: 35 },
      { text: 'Walls Break in Half', points: 18 },
      { text: 'Icing Won’t Stick', points: 14 },
      { text: 'Kids Eat All the Candy First', points: 10 },
      { text: 'Running Out of Frosting', points: 8 },
      { text: 'Crooked / Leaning Walls', points: 6 },
      { text: 'Pet Eats the House', points: 5 },
      { text: 'Sticky Mess Everywhere', points: 4 }
    ]
  },
  {
    id: 'cl-065',
    category: 'Christmas Food Disasters',
    question: 'Name a baking mistake that ruins a batch of Christmas cookies.',
    answers: [
      { text: 'Burning the Bottoms', points: 33 },
      { text: 'Using Salt Instead of Sugar', points: 20 },
      { text: 'Cookies Spread Into One Giant Blob', points: 13 },
      { text: 'Forgetting Baking Powder / Soda', points: 10 },
      { text: 'Frosting While Cookies Are Still Hot', points: 8 },
      { text: 'Sticking to the Pan', points: 7 },
      { text: 'Rock-Hard Overbaked Dough', points: 5 },
      { text: 'Dropping the Baking Tray', points: 4 }
    ]
  },
  {
    id: 'cl-066',
    category: 'Christmas Food Disasters',
    question: 'Name what happens when the family dog sneaks near the Christmas dinner table.',
    answers: [
      { text: 'Steals Turkey or Ham Off Counter', points: 31 },
      { text: 'Begs Under the Table', points: 20 },
      { text: 'Snatches a Dropped Roll', points: 15 },
      { text: 'Licks the Gravy / Plates', points: 10 },
      { text: 'Knocks Over a Drink', points: 8 },
      { text: 'Eats Cookies Left for Santa', points: 6 },
      { text: 'Gets Forbidden Chocolate Scare', points: 6 },
      { text: 'Trips the Person Carrying Food', points: 4 }
    ]
  },

  // === CHRISTMAS FAMILY DINNER SITUATIONS (67-70) ===
  {
    id: 'cl-067',
    category: 'Christmas Family Dinner Situations',
    question: 'Name something someone ALWAYS says right after eating Christmas dinner.',
    answers: [
      { text: '"I’m so stuffed / I ate too much!"', points: 34 },
      { text: '"That was delicious!"', points: 19 },
      { text: '"What’s for dessert?"', points: 14 },
      { text: '"I need a nap."', points: 10 },
      { text: '"Who wants leftovers?"', points: 8 },
      { text: '"Time to unbutton my pants."', points: 6 },
      { text: '"Who’s doing the dishes?"', points: 5 },
      { text: '"Pass the coffee."', points: 4 }
    ]
  },
  {
    id: 'cl-068',
    category: 'Christmas Family Dinner Situations',
    question: 'Name an excuse relatives use to skip helping with the Christmas dishes.',
    answers: [
      { text: 'Falling Asleep on the Couch', points: 30 },
      { text: '"I Cooked, So I Don’t Clean!"', points: 21 },
      { text: 'Watching the Game / Movie', points: 15 },
      { text: 'Disappearing to the Bathroom', points: 10 },
      { text: 'Playing with the Kids / Toys', points: 8 },
      { text: '"There’s No Room in the Kitchen"', points: 7 },
      { text: 'Walking the Dog', points: 5 },
      { text: 'Having to Leave Early', points: 4 }
    ]
  },
  {
    id: 'cl-069',
    category: 'Christmas Family Dinner Situations',
    question: 'Name a friendly argument families have over Christmas dinner food.',
    answers: [
      { text: 'Turkey vs. Ham', points: 28 },
      { text: 'Canned vs. Homemade Cranberry Sauce', points: 22 },
      { text: 'Who Gets the Crispy Skin / Drumstick', points: 14 },
      { text: 'Real Whipped Cream vs. Cool Whip', points: 10 },
      { text: 'Dinner Time (Afternoon vs. Evening)', points: 8 },
      { text: 'Stuffing Inside vs. Outside the Bird', points: 7 },
      { text: 'Marshmallows on Sweet Potatoes or Not', points: 6 },
      { text: 'Who Makes the Best Pie', points: 5 }
    ]
  },
  {
    id: 'cl-070',
    category: 'Christmas Family Dinner Situations',
    question: 'Name something that happens right before everyone digs into Christmas dinner.',
    answers: [
      { text: 'Saying Grace / A Holiday Toast', points: 31 },
      { text: 'Taking Photos of the Food', points: 20 },
      { text: 'Carving the Turkey or Ham', points: 15 },
      { text: 'Pulling Christmas Crackers', points: 10 },
      { text: 'Waiting for One Late Relative', points: 8 },
      { text: 'Finding Extra Chairs', points: 6 },
      { text: 'Pouring Wine & Drinks', points: 6 },
      { text: 'Someone Shouting "Don’t Let It Get Cold!"', points: 4 }
    ]
  }
];

module.exports = STANDARD_CLASSIC_ROUNDS;
