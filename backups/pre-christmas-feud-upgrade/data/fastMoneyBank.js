/**
 * CHRISTMAS FOOD FEUD — FAST MONEY QUESTION BANK (30 UNIQUE QUESTIONS)
 * Authoritative server-side Fast Money bank with 6–8 accepted answers,
 * point values, synonyms, and alternative phrases for intelligent matching.
 * NEVER exposed to Players or Audience clients.
 */

const FAST_MONEY_QUESTIONS = [
  // SET 1 (Default 5)
  {
    id: 'fm-001',
    set: 1,
    question: 'Name something people drink during Christmas.',
    acceptedAnswers: [
      { text: 'Hot Chocolate', points: 34, synonyms: ['hot cocoa', 'cocoa', 'chocolate milk', 'warm cocoa', 'swiss miss'] },
      { text: 'Eggnog', points: 26, synonyms: ['nog', 'egg nog', 'spiked eggnog', 'coquito'] },
      { text: 'Apple Cider', points: 15, synonyms: ['cider', 'hot cider', 'mulled cider', 'warm cider', 'spiced cider'] },
      { text: 'Mulled Wine', points: 11, synonyms: ['wine', 'red wine', 'gluhwein', 'glogg', 'spiced wine', 'warm wine'] },
      { text: 'Coffee', points: 7, synonyms: ['latte', 'peppermint mocha', 'mocha', 'irish coffee', 'espresso'] },
      { text: 'Tea', points: 4, synonyms: ['christmas tea', 'spiced tea', 'chai', 'peppermint tea', 'hot tea'] },
      { text: 'Champagne', points: 3, synonyms: ['prosecco', 'sparkling wine', 'mimosa', 'bubbly'] }
    ]
  },
  {
    id: 'fm-002',
    set: 1,
    question: 'Name a holiday dessert people often make at Christmas.',
    acceptedAnswers: [
      { text: 'Cookies', points: 32, synonyms: ['christmas cookies', 'sugar cookies', 'gingerbread cookies', 'shortbread', 'snickerdoodles'] },
      { text: 'Apple or Pumpkin Pie', points: 24, synonyms: ['pie', 'apple pie', 'pumpkin pie', 'pecan pie', 'mince pie', 'pies'] },
      { text: 'Gingerbread House / Cake', points: 16, synonyms: ['gingerbread', 'gingerbread cake', 'gingerbread house', 'gingerbread men'] },
      { text: 'Yule Log Cake', points: 11, synonyms: ['yule log', 'buche de noel', 'chocolate log', 'christmas cake', 'cake'] },
      { text: 'Christmas Pudding', points: 8, synonyms: ['figgy pudding', 'plum pudding', 'pudding'] },
      { text: 'Fudge', points: 5, synonyms: ['chocolate fudge', 'peppermint fudge', 'peanut butter fudge'] },
      { text: 'Fruitcake', points: 4, synonyms: ['fruit cake', 'panettone', 'stollen'] }
    ]
  },
  {
    id: 'fm-003',
    set: 1,
    question: 'Name a main food served at Christmas dinner.',
    acceptedAnswers: [
      { text: 'Roast Turkey', points: 38, synonyms: ['turkey', 'roasted turkey', 'baked turkey', 'bird'] },
      { text: 'Glazed Ham', points: 29, synonyms: ['ham', 'honey ham', 'christmas ham', 'spiral ham', 'baked ham'] },
      { text: 'Roast Beef / Prime Rib', points: 15, synonyms: ['roast beef', 'prime rib', 'beef', 'standing rib roast', 'beef wellington'] },
      { text: 'Roast Chicken', points: 7, synonyms: ['chicken', 'baked chicken'] },
      { text: 'Roast Duck / Goose', points: 5, synonyms: ['duck', 'goose', 'roast goose', 'roast duck'] },
      { text: 'Tamales / Lasagna', points: 4, synonyms: ['tamales', 'lasagna', 'pasta'] },
      { text: 'Seafood / Salmon', points: 2, synonyms: ['fish', 'salmon', 'shrimp', 'seafood', 'lamb'] }
    ]
  },
  {
    id: 'fm-004',
    set: 1,
    question: 'Name a sweet treat found in a Christmas stocking.',
    acceptedAnswers: [
      { text: 'Candy Cane', points: 36, synonyms: ['candy canes', 'peppermint stick', 'peppermint'] },
      { text: 'Chocolate Coins / Santa', points: 25, synonyms: ['chocolate', 'chocolates', 'chocolate santa', 'chocolate coins', 'hershey kisses', 'kisses', 'lindt', 'truffles'] },
      { text: 'Chocolate Orange', points: 13, synonyms: ['terrys chocolate orange', 'orange chocolate', 'orange', 'tangerine', 'clementine'] },
      { text: 'Peppermint Bark', points: 10, synonyms: ['bark', 'chocolate bark'] },
      { text: 'Fudge / Caramels', points: 7, synonyms: ['fudge', 'caramel', 'caramels', 'toffee'] },
      { text: 'M&Ms / Gumdrops', points: 5, synonyms: ['m&ms', 'mms', 'gumdrops', 'gummies', 'jelly beans'] },
      { text: 'Peanut Brittle / Nuts', points: 4, synonyms: ['brittle', 'peanut brittle', 'nuts', 'almonds', 'walnuts'] }
    ]
  },
  {
    id: 'fm-005',
    set: 1,
    question: 'Name a spice that smells like Christmas baking.',
    acceptedAnswers: [
      { text: 'Cinnamon', points: 42, synonyms: ['cinnamon sticks', 'ground cinnamon', 'cassia'] },
      { text: 'Nutmeg', points: 22, synonyms: ['ground nutmeg', 'whole nutmeg'] },
      { text: 'Ginger', points: 15, synonyms: ['ground ginger', 'gingerbread spice'] },
      { text: 'Cloves', points: 10, synonyms: ['clove', 'whole cloves', 'ground cloves'] },
      { text: 'Allspice', points: 5, synonyms: ['all spice', 'pumpkin pie spice', 'mixed spice'] },
      { text: 'Peppermint / Vanilla', points: 4, synonyms: ['peppermint', 'mint', 'vanilla', 'vanilla bean'] },
      { text: 'Cardamom / Anise', points: 2, synonyms: ['cardamom', 'star anise', 'anise'] }
    ]
  },

  // SET 2 (Alternative Set A)
  {
    id: 'fm-006',
    set: 2,
    question: 'Name a classic side dish served at Christmas dinner.',
    acceptedAnswers: [
      { text: 'Mashed Potatoes', points: 33, synonyms: ['potatoes', 'roast potatoes', 'potato'] },
      { text: 'Stuffing', points: 25, synonyms: ['dressing', 'cornbread stuffing', 'sage stuffing'] },
      { text: 'Cranberry Sauce', points: 15, synonyms: ['cranberries', 'cranberry'] },
      { text: 'Green Bean Casserole', points: 11, synonyms: ['green beans', 'beans'] },
      { text: 'Sweet Potatoes / Yams', points: 8, synonyms: ['sweet potatoes', 'yams', 'candied yams'] },
      { text: 'Mac and Cheese', points: 5, synonyms: ['macaroni and cheese', 'mac & cheese', 'macaroni'] },
      { text: 'Dinner Rolls / Brussels Sprouts', points: 3, synonyms: ['rolls', 'bread', 'brussels sprouts', 'carrots'] }
    ]
  },
  {
    id: 'fm-007',
    set: 2,
    question: 'Name something people eat on Christmas morning for breakfast.',
    acceptedAnswers: [
      { text: 'Cinnamon Rolls', points: 35, synonyms: ['cinnamon buns', 'sticky buns', 'pastry'] },
      { text: 'Pancakes', points: 23, synonyms: ['hotcakes', 'flapjacks'] },
      { text: 'Bacon and Eggs', points: 17, synonyms: ['eggs', 'bacon', 'scrambled eggs', 'omelette'] },
      { text: 'French Toast', points: 11, synonyms: ['eggnog french toast', 'toast'] },
      { text: 'Breakfast Casserole', points: 7, synonyms: ['strata', 'egg bake', 'quiche'] },
      { text: 'Waffles', points: 4, synonyms: ['belgian waffles'] },
      { text: 'Coffee Cake / Bagels', points: 3, synonyms: ['coffee cake', 'bagels', 'muffins', 'croissants', 'sausage'] }
    ]
  },
  {
    id: 'fm-008',
    set: 2,
    question: 'Name something people put on top of hot chocolate.',
    acceptedAnswers: [
      { text: 'Marshmallows', points: 43, synonyms: ['mini marshmallows', 'marshmallow', 'toasted marshmallows'] },
      { text: 'Whipped Cream', points: 28, synonyms: ['cool whip', 'cream', 'whip cream'] },
      { text: 'Candy Cane / Peppermint', points: 12, synonyms: ['candy cane', 'crushed candy cane', 'peppermint', 'peppermint stick'] },
      { text: 'Chocolate Shavings / Syrup', points: 7, synonyms: ['chocolate', 'chocolate syrup', 'chocolate chips', 'cocoa powder'] },
      { text: 'Cinnamon', points: 5, synonyms: ['cinnamon stick', 'nutmeg'] },
      { text: 'Caramel', points: 3, synonyms: ['caramel drizzle', 'caramel sauce'] },
      { text: 'Sprinkles', points: 2, synonyms: ['holiday sprinkles', 'jimmies'] }
    ]
  },
  {
    id: 'fm-009',
    set: 2,
    question: 'Name a cookie people leave out for Santa on Christmas Eve.',
    acceptedAnswers: [
      { text: 'Chocolate Chip', points: 37, synonyms: ['chocolate chip cookies', 'choc chip'] },
      { text: 'Sugar Cookies', points: 29, synonyms: ['frosted sugar cookies', 'sugar', 'iced cookies'] },
      { text: 'Gingerbread', points: 16, synonyms: ['gingerbread men', 'gingerbread cookies', 'ginger snaps'] },
      { text: 'Snickerdoodles', points: 7, synonyms: ['snickerdoodle', 'cinnamon cookies'] },
      { text: 'Peanut Butter', points: 5, synonyms: ['peanut butter blossoms', 'pb cookies'] },
      { text: 'Shortbread', points: 4, synonyms: ['butter cookies', 'spritz'] },
      { text: 'Oatmeal Raisin', points: 2, synonyms: ['oatmeal', 'molasses cookies'] }
    ]
  },
  {
    id: 'fm-010',
    set: 2,
    question: 'Name a popular appetizer at a Christmas party.',
    acceptedAnswers: [
      { text: 'Charcuterie / Cheese Board', points: 31, synonyms: ['cheese', 'cheese board', 'charcuterie', 'cheese and crackers', 'meat and cheese'] },
      { text: 'Pigs in a Blanket', points: 23, synonyms: ['sausage rolls', 'little smokies', 'mini hot dogs'] },
      { text: 'Meatballs', points: 16, synonyms: ['cranberry meatballs', 'cocktail meatballs', 'swedish meatballs'] },
      { text: 'Shrimp Cocktail', points: 11, synonyms: ['shrimp', 'prawns'] },
      { text: 'Baked Brie', points: 8, synonyms: ['brie', 'cranberry brie', 'brie bites'] },
      { text: 'Spinach Dip / Queso', points: 6, synonyms: ['dip', 'spinach artichoke dip', 'chips and dip', 'buffalo dip'] },
      { text: 'Deviled Eggs / Stuffed Mushrooms', points: 5, synonyms: ['deviled eggs', 'stuffed mushrooms', 'mushrooms', 'bruschetta'] }
    ]
  },

  // SET 3 (Alternative Set B)
  {
    id: 'fm-011',
    set: 3,
    question: 'Name a food people strongly dislike or avoid at Christmas.',
    acceptedAnswers: [
      { text: 'Fruitcake', points: 41, synonyms: ['fruit cake'] },
      { text: 'Eggnog', points: 21, synonyms: ['nog', 'egg nog'] },
      { text: 'Brussels Sprouts', points: 16, synonyms: ['brussel sprouts', 'sprouts'] },
      { text: 'Cranberry Sauce', points: 9, synonyms: ['canned cranberry', 'jellied cranberry', 'cranberries'] },
      { text: 'Mincemeat Pie', points: 6, synonyms: ['mince pie', 'mincemeat'] },
      { text: 'Christmas Pudding', points: 4, synonyms: ['figgy pudding', 'plum pudding'] },
      { text: 'Sweet Potatoes / Candy Canes', points: 3, synonyms: ['yams', 'sweet potatoes', 'candy canes', 'turkey'] }
    ]
  },
  {
    id: 'fm-012',
    set: 3,
    question: 'Name something people use to decorate a gingerbread house.',
    acceptedAnswers: [
      { text: 'Icing / Frosting', points: 32, synonyms: ['icing', 'frosting', 'royal icing', 'white icing'] },
      { text: 'Gumdrops', points: 24, synonyms: ['gum drops', 'gummies', 'spice drops'] },
      { text: 'Peppermint / Candy Canes', points: 18, synonyms: ['candy canes', 'peppermints', 'mints', 'starlight mints'] },
      { text: 'M&Ms / Skittles', points: 11, synonyms: ['m&ms', 'mms', 'chocolate candies', 'skittles', 'smarties'] },
      { text: 'Sprinkles', points: 7, synonyms: ['jimmies', 'sugar pearls', 'edible glitter'] },
      { text: 'Pretzels', points: 5, synonyms: ['pretzel sticks', 'pretzel rods'] },
      { text: 'Marshmallows / Powdered Sugar', points: 3, synonyms: ['marshmallows', 'powdered sugar', 'coconut', 'licorice'] }
    ]
  },
  {
    id: 'fm-013',
    set: 3,
    question: 'Name a vegetable roasted or served on Christmas Day.',
    acceptedAnswers: [
      { text: 'Brussels Sprouts', points: 29, synonyms: ['brussel sprouts', 'sprouts'] },
      { text: 'Potatoes', points: 23, synonyms: ['mashed potatoes', 'roast potatoes', 'sweet potatoes'] },
      { text: 'Carrots', points: 18, synonyms: ['glazed carrots', 'honey carrots', 'roasted carrots'] },
      { text: 'Green Beans', points: 14, synonyms: ['string beans', 'green bean casserole'] },
      { text: 'Corn', points: 7, synonyms: ['creamed corn', 'sweet corn'] },
      { text: 'Parsnips', points: 5, synonyms: ['roast parsnips'] },
      { text: 'Broccoli / Asparagus', points: 4, synonyms: ['broccoli', 'asparagus', 'peas', 'squash'] }
    ]
  },
  {
    id: 'fm-014',
    set: 3,
    question: 'Name a classic flavor associated with Christmas treats.',
    acceptedAnswers: [
      { text: 'Peppermint', points: 36, synonyms: ['mint', 'candy cane'] },
      { text: 'Gingerbread', points: 25, synonyms: ['ginger', 'molasses'] },
      { text: 'Cinnamon', points: 15, synonyms: ['cinnamon spice', 'snickerdoodle'] },
      { text: 'Eggnog', points: 10, synonyms: ['nutmeg'] },
      { text: 'Cranberry', points: 6, synonyms: ['cranberry orange'] },
      { text: 'Chocolate', points: 5, synonyms: ['hot cocoa', 'mocha'] },
      { text: 'Sugar Cookie / Caramel', points: 3, synonyms: ['sugar cookie', 'caramel', 'chestnut', 'vanilla', 'apple'] }
    ]
  },
  {
    id: 'fm-015',
    set: 3,
    question: 'Name a nut people eat or bake with at Christmas.',
    acceptedAnswers: [
      { text: 'Chestnuts', points: 33, synonyms: ['chestnut', 'roasted chestnuts'] },
      { text: 'Pecans', points: 24, synonyms: ['pecan', 'candied pecans'] },
      { text: 'Walnuts', points: 18, synonyms: ['walnut'] },
      { text: 'Almonds', points: 11, synonyms: ['almond', 'roasted almonds'] },
      { text: 'Peanuts', points: 6, synonyms: ['peanut'] },
      { text: 'Pistachios', points: 5, synonyms: ['pistachio'] },
      { text: 'Hazelnuts / Cashews', points: 3, synonyms: ['hazelnuts', 'cashews', 'macadamia'] }
    ]
  },

  // SET 4 (Alternative Set C — Bonus 15 questions for maximum studio variety!)
  {
    id: 'fm-016',
    set: 4,
    question: 'Name a sauce or gravy served with Christmas dinner.',
    acceptedAnswers: [
      { text: 'Turkey Gravy', points: 41, synonyms: ['gravy', 'brown gravy', 'giblet gravy'] },
      { text: 'Cranberry Sauce', points: 27, synonyms: ['cranberry', 'cranberry relish'] },
      { text: 'Ham Glaze', points: 12, synonyms: ['brown sugar glaze', 'pineapple glaze', 'honey glaze'] },
      { text: 'Horseradish', points: 8, synonyms: ['horseradish sauce', 'horseradish cream'] },
      { text: 'Au Jus', points: 5, synonyms: ['beef jus', 'pan drippings'] },
      { text: 'Bread Sauce', points: 4, synonyms: ['white sauce'] },
      { text: 'Apple Sauce / Butter', points: 3, synonyms: ['applesauce', 'apple sauce', 'herb butter', 'mustard'] }
    ]
  },
  {
    id: 'fm-017',
    set: 4,
    question: 'Name a topping people put on Christmas pie.',
    acceptedAnswers: [
      { text: 'Whipped Cream', points: 42, synonyms: ['cool whip', 'whip cream', 'cream'] },
      { text: 'Vanilla Ice Cream', points: 31, synonyms: ['ice cream', 'a la mode'] },
      { text: 'Caramel Sauce', points: 9, synonyms: ['caramel'] },
      { text: 'Brandy Butter / Custard', points: 7, synonyms: ['custard', 'brandy butter', 'hard sauce'] },
      { text: 'Cinnamon / Powdered Sugar', points: 5, synonyms: ['cinnamon', 'powdered sugar', 'sugar'] },
      { text: 'Cheddar Cheese', points: 4, synonyms: ['cheese'] },
      { text: 'Chocolate Sauce', points: 2, synonyms: ['chocolate', 'fudge sauce'] }
    ]
  },
  {
    id: 'fm-018',
    set: 4,
    question: 'Name a classic Christmas cookie-cutter shape.',
    acceptedAnswers: [
      { text: 'Christmas Tree', points: 34, synonyms: ['tree', 'pine tree'] },
      { text: 'Gingerbread Man', points: 24, synonyms: ['gingerbread', 'gingerbread person'] },
      { text: 'Star', points: 15, synonyms: ['shooting star'] },
      { text: 'Snowflake', points: 10, synonyms: ['snow flake'] },
      { text: 'Candy Cane', points: 7, synonyms: ['cane'] },
      { text: 'Snowman', points: 6, synonyms: ['frosty'] },
      { text: 'Santa / Bell / Reindeer', points: 4, synonyms: ['santa', 'santa hat', 'bell', 'reindeer', 'angel', 'stocking'] }
    ]
  },
  {
    id: 'fm-019',
    set: 4,
    question: 'Name a food people make with Christmas turkey leftovers.',
    acceptedAnswers: [
      { text: 'Turkey Sandwich', points: 43, synonyms: ['sandwich', 'sandwiches', 'cranberry sandwich', 'club sandwich', 'sliders'] },
      { text: 'Turkey Soup', points: 21, synonyms: ['soup', 'turkey noodle soup', 'stew', 'chili'] },
      { text: 'Turkey Pot Pie', points: 16, synonyms: ['pot pie', 'pie'] },
      { text: 'Turkey Casserole / Tetrazzini', points: 8, synonyms: ['casserole', 'tetrazzini', 'pasta'] },
      { text: 'Hot Turkey Plate', points: 5, synonyms: ['open faced sandwich', 'reheated dinner', 'leftover plate'] },
      { text: 'Turkey Salad', points: 4, synonyms: ['salad', 'wraps'] },
      { text: 'Turkey Hash / Tacos', points: 3, synonyms: ['hash', 'tacos', 'enchiladas', 'quesadilla'] }
    ]
  },
  {
    id: 'fm-020',
    set: 4,
    question: 'Name a fruit associated with Christmas.',
    acceptedAnswers: [
      { text: 'Cranberry', points: 34, synonyms: ['cranberries'] },
      { text: 'Orange / Clementine', points: 28, synonyms: ['orange', 'oranges', 'clementine', 'tangerine', 'mandarin'] },
      { text: 'Apple', points: 14, synonyms: ['apples'] },
      { text: 'Pear', points: 9, synonyms: ['pears'] },
      { text: 'Pomegranate', points: 7, synonyms: ['pomegranates'] },
      { text: 'Cherry', points: 5, synonyms: ['cherries', 'candied cherries'] },
      { text: 'Fig / Raisin / Plum', points: 3, synonyms: ['figs', 'fig', 'raisins', 'plum', 'dates'] }
    ]
  },

  // SET 5 (Alternative Set D)
  {
    id: 'fm-021',
    set: 5,
    question: 'Name a baking ingredient you use a lot of in December.',
    acceptedAnswers: [
      { text: 'Butter', points: 31, synonyms: ['unsalted butter', 'salted butter'] },
      { text: 'Sugar', points: 25, synonyms: ['brown sugar', 'powdered sugar', 'white sugar', 'icing sugar'] },
      { text: 'Flour', points: 18, synonyms: ['all purpose flour'] },
      { text: 'Eggs', points: 11, synonyms: ['egg'] },
      { text: 'Chocolate Chips', points: 7, synonyms: ['chocolate', 'cocoa'] },
      { text: 'Vanilla Extract', points: 5, synonyms: ['vanilla'] },
      { text: 'Cinnamon / Cream', points: 3, synonyms: ['cinnamon', 'heavy cream', 'milk', 'baking soda'] }
    ]
  },
  {
    id: 'fm-022',
    set: 5,
    question: 'Name a snack people eat while watching Christmas movies.',
    acceptedAnswers: [
      { text: 'Popcorn', points: 36, synonyms: ['caramel corn', 'popcorn tin', 'kettle corn'] },
      { text: 'Christmas Cookies', points: 25, synonyms: ['cookies', 'gingerbread', 'sugar cookies'] },
      { text: 'Candy / Chocolate', points: 15, synonyms: ['candy', 'chocolate', 'm&ms', 'candy canes', 'peppermint bark'] },
      { text: 'Pretzels', points: 9, synonyms: ['chocolate pretzels', 'chex mix'] },
      { text: 'Nuts', points: 6, synonyms: ['mixed nuts', 'chestnuts', 'pecans'] },
      { text: 'Cheese and Crackers', points: 5, synonyms: ['cheese', 'crackers', 'charcuterie'] },
      { text: 'Fudge / Brownies', points: 4, synonyms: ['fudge', 'brownies', 'chips'] }
    ]
  },
  {
    id: 'fm-023',
    set: 5,
    question: 'Name a common Christmas dinner cooking disaster.',
    acceptedAnswers: [
      { text: 'Burnt / Dry Turkey', points: 40, synonyms: ['burnt turkey', 'dry turkey', 'overcooked turkey', 'burnt food'] },
      { text: 'Frozen / Raw Turkey', points: 20, synonyms: ['frozen turkey', 'undercooked turkey', 'raw turkey', 'forgot to thaw'] },
      { text: 'Burnt Rolls / Pie', points: 13, synonyms: ['burnt rolls', 'burnt pie', 'burnt cookies'] },
      { text: 'Dropping Food', points: 10, synonyms: ['dropped turkey', 'dropped dish', 'spilled gravy'] },
      { text: 'Smoke Alarm / Fire', points: 7, synonyms: ['fire', 'oven fire', 'smoke alarm', 'smoke'] },
      { text: 'Lumpy Gravy', points: 6, synonyms: ['bad gravy', 'ruined gravy', 'burnt gravy'] },
      { text: 'Forgetting Oven / Ingredients', points: 4, synonyms: ['forgot oven', 'forgot ingredient', 'salt instead of sugar'] }
    ]
  },
  {
    id: 'fm-024',
    set: 5,
    question: 'Name a spirit people add to eggnog or holiday drinks.',
    acceptedAnswers: [
      { text: 'Rum', points: 34, synonyms: ['spiced rum', 'dark rum'] },
      { text: 'Bourbon / Whiskey', points: 26, synonyms: ['bourbon', 'whiskey', 'whisky', 'scotch'] },
      { text: 'Brandy', points: 17, synonyms: ['cognac'] },
      { text: 'Baileys / Irish Cream', points: 10, synonyms: ['baileys', 'irish cream', 'kahlua'] },
      { text: 'Peppermint Schnapps', points: 7, synonyms: ['schnapps', 'vodka'] },
      { text: 'Amaretto / Grand Marnier', points: 4, synonyms: ['amaretto', 'grand marnier', 'cointreau'] },
      { text: 'Champagne / Wine', points: 2, synonyms: ['champagne', 'wine', 'gin'] }
    ]
  },
  {
    id: 'fm-025',
    set: 5,
    question: 'Name an essential kitchen tool for making Christmas dinner.',
    acceptedAnswers: [
      { text: 'Meat Thermometer', points: 29, synonyms: ['thermometer'] },
      { text: 'Roasting Pan', points: 24, synonyms: ['pan', 'turkey pan', 'baking pan'] },
      { text: 'Carving Knife', points: 18, synonyms: ['knife', 'electric knife', 'knives'] },
      { text: 'Mixer', points: 10, synonyms: ['stand mixer', 'hand mixer', 'kitchenaid'] },
      { text: 'Turkey Baster', points: 8, synonyms: ['baster'] },
      { text: 'Potato Masher', points: 6, synonyms: ['masher', 'peeler'] },
      { text: 'Oven / Foil / Tongs', points: 5, synonyms: ['oven', 'foil', 'aluminum foil', 'baking sheet', 'whisk', 'spatula'] }
    ]
  },

  // SET 6 (Alternative Set E)
  {
    id: 'fm-026',
    set: 6,
    question: 'Name a homemade food gift people give neighbors at Christmas.',
    acceptedAnswers: [
      { text: 'Cookies', points: 42, synonyms: ['cookie tin', 'christmas cookies', 'cookie box'] },
      { text: 'Fudge', points: 19, synonyms: ['chocolate fudge'] },
      { text: 'Bread / Loaf', points: 14, synonyms: ['banana bread', 'pumpkin bread', 'cranberry bread', 'quick bread'] },
      { text: 'Hot Cocoa Mix', points: 9, synonyms: ['hot chocolate jar', 'cocoa mix', 'cocoa bombs'] },
      { text: 'Peppermint Bark', points: 7, synonyms: ['bark', 'brittle', 'toffee'] },
      { text: 'Spiced Nuts', points: 5, synonyms: ['candied pecans', 'roasted nuts', 'nuts'] },
      { text: 'Jam / Pie / Cake', points: 4, synonyms: ['jam', 'pie', 'cake', 'brownies', 'cheesecake'] }
    ]
  },
  {
    id: 'fm-027',
    set: 6,
    question: 'Name a holiday drink people order at a coffee shop in December.',
    acceptedAnswers: [
      { text: 'Peppermint Mocha', points: 39, synonyms: ['peppermint mocha latte', 'peppermint latte'] },
      { text: 'Gingerbread Latte', points: 21, synonyms: ['gingerbread coffee', 'gingerbread'] },
      { text: 'Hot Chocolate', points: 15, synonyms: ['hot cocoa', 'peppermint hot chocolate'] },
      { text: 'Eggnog Latte', points: 10, synonyms: ['eggnog'] },
      { text: 'Caramel Brûlée Latte', points: 7, synonyms: ['caramel brulee', 'caramel latte'] },
      { text: 'Sugar Cookie Latte', points: 5, synonyms: ['sugar cookie'] },
      { text: 'Chai / Chestnut Praline', points: 3, synonyms: ['chai', 'chai latte', 'chestnut praline', 'apple cider'] }
    ]
  },
  {
    id: 'fm-028',
    set: 6,
    question: 'Name a European Christmas sweet bread or pastry.',
    acceptedAnswers: [
      { text: 'Panettone', points: 35, synonyms: ['italian christmas bread'] },
      { text: 'Stollen', points: 23, synonyms: ['christstollen', 'german bread'] },
      { text: 'Mince Pie', points: 16, synonyms: ['mince pies', 'mincemeat pie'] },
      { text: 'Yule Log (Bûche de Noël)', points: 11, synonyms: ['buche de noel', 'yule log'] },
      { text: 'Shortbread / Biscotti', points: 6, synonyms: ['shortbread', 'biscotti', 'pizzelle'] },
      { text: 'Pandoro', points: 5, synonyms: ['kringle', 'kringla'] },
      { text: 'Lebkuchen / Pfeffernüsse', points: 4, synonyms: ['lebkuchen', 'pfeffernusse', 'speculoos', 'churros'] }
    ]
  },
  {
    id: 'fm-029',
    set: 6,
    question: 'Name a food kids love most at Christmas dinner.',
    acceptedAnswers: [
      { text: 'Dinner Rolls', points: 29, synonyms: ['rolls', 'bread', 'biscuits', 'hawaiian rolls'] },
      { text: 'Mashed Potatoes', points: 23, synonyms: ['potatoes'] },
      { text: 'Mac and Cheese', points: 18, synonyms: ['macaroni and cheese', 'mac & cheese'] },
      { text: 'Cookies / Dessert', points: 13, synonyms: ['cookies', 'pie', 'cake', 'dessert', 'candy'] },
      { text: 'Ham / Turkey', points: 8, synonyms: ['ham', 'turkey', 'drumstick'] },
      { text: 'Corn', points: 5, synonyms: ['sweet corn'] },
      { text: 'Sweet Potato Marshmallows', points: 4, synonyms: ['marshmallows', 'yams', 'pigs in a blanket'] }
    ]
  },
  {
    id: 'fm-030',
    set: 6,
    question: 'Name something people always say right after Christmas dinner.',
    acceptedAnswers: [
      { text: 'I’m So Stuffed / Full', points: 42, synonyms: ['stuffed', 'im full', 'so full', 'ate too much', 'full'] },
      { text: 'That Was Delicious', points: 20, synonyms: ['delicious', 'yummy', 'amazing', 'thank you', 'great meal'] },
      { text: 'What’s for Dessert?', points: 15, synonyms: ['dessert', 'pie', 'time for dessert', 'wheres the pie'] },
      { text: 'I Need a Nap', points: 10, synonyms: ['nap', 'sleepy', 'tired', 'food coma'] },
      { text: 'Who’s Doing Dishes?', points: 6, synonyms: ['dishes', 'clean up', 'cleanup'] },
      { text: 'Time for Leftovers / Coffee', points: 4, synonyms: ['leftovers', 'coffee', 'drink'] },
      { text: 'Merry Christmas!', points: 3, synonyms: ['merry christmas', 'happy holidays', 'unbutton pants'] }
    ]
  }
];

module.exports = FAST_MONEY_QUESTIONS;
