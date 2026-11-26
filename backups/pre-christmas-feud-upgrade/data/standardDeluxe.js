/**
 * CHRISTMAS FOOD FEUD — DELUXE EXPANSION (30 ADDITIONAL UNIQUE SURVEY ROUNDS: #71–#100)
 * Combined with Classic (70), Deluxe Edition provides 100 unique Christmas food rounds.
 * Every round has 1 unique question, 8 unique ranked answers, and exact total = 100 points.
 */

const STANDARD_DELUXE_EXTRA_ROUNDS = [
  {
    id: 'dl-071',
    category: 'Christmas Dinner',
    question: 'Name a herb or aromatic stuffed inside a roast Christmas turkey or chicken.',
    answers: [
      { text: 'Rosemary', points: 28 },
      { text: 'Garlic Cloves', points: 22 },
      { text: 'Thyme', points: 14 },
      { text: 'Sage', points: 10 },
      { text: 'Lemon or Orange Halves', points: 8 },
      { text: 'Onions', points: 7 },
      { text: 'Celery Stalks', points: 6 },
      { text: 'Butter & Parsley', points: 5 }
    ]
  },
  {
    id: 'dl-072',
    category: 'Christmas Dinner',
    question: 'Name a delicious way people prepare potatoes for Christmas dinner.',
    answers: [
      { text: 'Creamy Mashed Potatoes', points: 32 },
      { text: 'Crispy Roast Potatoes', points: 20 },
      { text: 'Scalloped / Au Gratin Potatoes', points: 14 },
      { text: 'Sweet Potato Casserole', points: 10 },
      { text: 'Twice-Baked Potatoes', points: 8 },
      { text: 'Garlic Smashed Potatoes', points: 7 },
      { text: 'Hasselback Potatoes', points: 5 },
      { text: 'Duchess Potatoes', points: 4 }
    ]
  },
  {
    id: 'dl-073',
    category: 'Christmas Dinner',
    question: 'Name a glaze ingredient brushed onto a Christmas ham.',
    answers: [
      { text: 'Brown Sugar', points: 30 },
      { text: 'Honey', points: 21 },
      { text: 'Pineapple Juice / Rings', points: 15 },
      { text: 'Dijon Mustard', points: 10 },
      { text: 'Maple Syrup', points: 8 },
      { text: 'Whole Cloves', points: 7 },
      { text: 'Orange Marmalade', points: 5 },
      { text: 'Bourbon or Apple Cider', points: 4 }
    ]
  },
  {
    id: 'dl-074',
    category: 'Christmas Desserts',
    question: 'Name a frozen or chilled dessert served during warm-weather Christmas celebrations.',
    answers: [
      { text: 'Pavlova with Berries', points: 28 },
      { text: 'Peppermint Ice Cream', points: 20 },
      { text: 'Christmas Trifle', points: 15 },
      { text: 'Ice Cream Cake / Yule Roll', points: 11 },
      { text: 'No-Bake Cheesecake', points: 9 },
      { text: 'Tiramisu', points: 7 },
      { text: 'Gelato / Sorbet', points: 6 },
      { text: 'Chocolate Mousse', points: 4 }
    ]
  },
  {
    id: 'dl-075',
    category: 'Christmas Desserts',
    question: 'Name a pie filling besides pumpkin that appears on the Christmas dessert table.',
    answers: [
      { text: 'Apple', points: 31 },
      { text: 'Pecan', points: 20 },
      { text: 'Cherry', points: 15 },
      { text: 'Chocolate Cream / French Silk', points: 10 },
      { text: 'Sweet Potato', points: 8 },
      { text: 'Mincemeat', points: 6 },
      { text: 'Cranberry Pear', points: 6 },
      { text: 'Lemon Meringue', points: 4 }
    ]
  },
  {
    id: 'dl-076',
    category: 'Christmas Desserts',
    question: 'Name a candy people crush up to sprinkle over holiday desserts.',
    answers: [
      { text: 'Candy Canes / Peppermints', points: 35 },
      { text: 'Toffee Bits (Heath)', points: 18 },
      { text: 'Oreos / Chocolate Cookies', points: 14 },
      { text: 'Peanut Brittle', points: 10 },
      { text: 'M&Ms', points: 8 },
      { text: 'Butterscotch / Caramel Bits', points: 6 },
      { text: 'Ginger Snaps', points: 5 },
      { text: 'Malt Balls', points: 4 }
    ]
  },
  {
    id: 'dl-077',
    category: 'Christmas Breakfast',
    question: 'Name an add-in folded into festive Christmas morning pancake batter.',
    answers: [
      { text: 'Chocolate Chips', points: 29 },
      { text: 'Blueberries', points: 21 },
      { text: 'Cinnamon & Nutmeg', points: 14 },
      { text: 'Gingerbread Spices', points: 11 },
      { text: 'Crushed Peppermint', points: 8 },
      { text: 'Eggnog', points: 7 },
      { text: 'Chopped Pecans', points: 6 },
      { text: 'Cranberries', points: 4 }
    ]
  },
  {
    id: 'dl-078',
    category: 'Christmas Breakfast',
    question: 'Name a topping served at a Christmas morning bagel and lox bar.',
    answers: [
      { text: 'Cream Cheese', points: 33 },
      { text: 'Smoked Salmon', points: 20 },
      { text: 'Capers', points: 13 },
      { text: 'Thinly Sliced Red Onion', points: 10 },
      { text: 'Fresh Dill', points: 8 },
      { text: 'Tomato Slices', points: 7 },
      { text: 'Lemon Wedges', points: 5 },
      { text: 'Cucumber Slices', points: 4 }
    ]
  },
  {
    id: 'dl-079',
    category: 'Christmas Drinks',
    question: 'Name a non-alcoholic festive mocktail ingredient used at family Christmas parties.',
    answers: [
      { text: 'Sparkling Apple Cider', points: 30 },
      { text: 'Cranberry Juice', points: 21 },
      { text: 'Ginger Beer / Ginger Ale', points: 15 },
      { text: 'Pomegranate Seeds & Juice', points: 10 },
      { text: 'Club Soda / Prosecco Zero', points: 8 },
      { text: 'Fresh Rosemary & Mint', points: 7 },
      { text: 'Cinnamon Simple Syrup', points: 5 },
      { text: 'Orange & Lime Slices', points: 4 }
    ]
  },
  {
    id: 'dl-080',
    category: 'Christmas Drinks',
    question: 'Name a type of wine people open to pair with Christmas dinner.',
    answers: [
      { text: 'Cabernet Sauvignon', points: 26 },
      { text: 'Pinot Noir', points: 20 },
      { text: 'Champagne / Sparkling Wine', points: 16 },
      { text: 'Chardonnay', points: 12 },
      { text: 'Merlot', points: 9 },
      { text: 'Riesling', points: 7 },
      { text: 'Mulled Red Blend', points: 6 },
      { text: 'Port Wine', points: 4 }
    ]
  },
  {
    id: 'dl-081',
    category: 'Christmas Baking',
    question: 'Name a festive icing or glaze color people pipe onto Christmas cookies.',
    answers: [
      { text: 'Snow White', points: 30 },
      { text: 'Christmas Red', points: 22 },
      { text: 'Evergreen Green', points: 18 },
      { text: 'Metallic / Shimmer Gold', points: 10 },
      { text: 'Icy Winter Blue', points: 7 },
      { text: 'Silver', points: 5 },
      { text: 'Chocolate Brown', points: 4 },
      { text: 'Warm Yellow (Stars)', points: 4 }
    ]
  },
  {
    id: 'dl-082',
    category: 'Christmas Baking',
    question: 'Name a type of loaf or quick bread people bake in December.',
    answers: [
      { text: 'Cranberry Orange Bread', points: 28 },
      { text: 'Gingerbread Loaf', points: 22 },
      { text: 'Pumpkin Spice Bread', points: 14 },
      { text: 'Banana Nut Bread', points: 10 },
      { text: 'Eggnog Quick Bread', points: 8 },
      { text: 'Cinnamon Swirl Bread', points: 7 },
      { text: 'Zucchini Bread', points: 6 },
      { text: 'Chocolate Peppermint Loaf', points: 5 }
    ]
  },
  {
    id: 'dl-083',
    category: 'Christmas Baking',
    question: 'Name a chocolate or candy pressed into the center of a Christmas blossom cookie.',
    answers: [
      { text: 'Hershey’s Milk Chocolate Kiss', points: 35 },
      { text: 'Hugs / Candy Cane Kiss', points: 18 },
      { text: 'Reese’s Mini Peanut Butter Cup', points: 14 },
      { text: 'Rolo Caramel', points: 10 },
      { text: 'Raspberry or Apricot Jam', points: 8 },
      { text: 'Chocolate Ganache', points: 6 },
      { text: 'Andes Mint', points: 5 },
      { text: 'M&M Candy', points: 4 }
    ]
  },
  {
    id: 'dl-084',
    category: 'Christmas Snacks',
    question: 'Name a sweet flavor coated onto festive holiday popcorn.',
    answers: [
      { text: 'Caramel', points: 32 },
      { text: 'White Chocolate & Peppermint', points: 20 },
      { text: 'Dark Chocolate Drizzle', points: 14 },
      { text: 'Cinnamon Sugar / Churro', points: 10 },
      { text: 'Kettle Corn', points: 8 },
      { text: 'Gingerbread Spice', points: 7 },
      { text: 'Marshmallow Glaze', points: 5 },
      { text: 'Red & Green Candy Melts', points: 4 }
    ]
  },
  {
    id: 'dl-085',
    category: 'Christmas Snacks',
    question: 'Name a dip people serve alongside a fresh Christmas fruit or veggie tray.',
    answers: [
      { text: 'Ranch Dressing', points: 31 },
      { text: 'Cream Cheese Marshmallow Fruit Dip', points: 20 },
      { text: 'Hummus', points: 15 },
      { text: 'Caramel Dip (for Apples)', points: 10 },
      { text: 'French Onion Dip', points: 8 },
      { text: 'Dill Dip', points: 6 },
      { text: 'Chocolate Sauce', points: 6 },
      { text: 'Tzatziki', points: 4 }
    ]
  },
  {
    id: 'dl-086',
    category: 'Christmas Party Food',
    question: 'Name a type of cheese commonly showcased on a Christmas cheese board.',
    answers: [
      { text: 'Brie', points: 29 },
      { text: 'Aged Cheddar', points: 21 },
      { text: 'Gouda', points: 14 },
      { text: 'Goat Cheese with Cranberries', points: 11 },
      { text: 'Manchego', points: 8 },
      { text: 'Blue Cheese / Stilton', points: 7 },
      { text: 'Gruyère', points: 6 },
      { text: 'Boursin Herb Cheese', points: 4 }
    ]
  },
  {
    id: 'dl-087',
    category: 'Christmas Party Food',
    question: 'Name a holiday dish people keep warm in a slow cooker at a Christmas party.',
    answers: [
      { text: 'Cocktail Meatballs', points: 33 },
      { text: 'Mulled Apple Cider', points: 20 },
      { text: 'Hot Chocolate', points: 13 },
      { text: 'Spinach Artichoke / Queso Dip', points: 10 },
      { text: 'Little Smokies in BBQ Sauce', points: 8 },
      { text: 'Mashed Potatoes', points: 7 },
      { text: 'Chili', points: 5 },
      { text: 'Spiced Mulled Wine', points: 4 }
    ]
  },
  {
    id: 'dl-088',
    category: 'Christmas Party Food',
    question: 'Name a skewered appetizer served on toothpicks at a Christmas reception.',
    answers: [
      { text: 'Mozzarella, Tomato & Basil (Caprese)', points: 28 },
      { text: 'Meatball & Cranberry', points: 20 },
      { text: 'Cheese & Olive', points: 15 },
      { text: 'Antipasto Tortellini Skewer', points: 11 },
      { text: 'Bacon-Wrapped Water Chestnut / Date', points: 9 },
      { text: 'Shrimp & Lemon', points: 7 },
      { text: 'Fruit & Marshmallow Grinch Skewer', points: 6 },
      { text: 'Prosciutto & Melon', points: 4 }
    ]
  },
  {
    id: 'dl-089',
    category: 'Traditional Holiday Dishes',
    question: 'Name a festive Christmas food popular in Latin American households.',
    answers: [
      { text: 'Tamales', points: 32 },
      { text: 'Pernil (Roast Pork)', points: 20 },
      { text: 'Coquito (Coconut Eggnog)', points: 14 },
      { text: 'Buñuelos', points: 10 },
      { text: 'Arroz con Gandules', points: 8 },
      { text: 'Ponche Navideño', points: 7 },
      { text: 'Pozole', points: 5 },
      { text: 'Hallacas', points: 4 }
    ]
  },
  {
    id: 'dl-090',
    category: 'Traditional Holiday Dishes',
    question: 'Name a popular German Christmas market food or drink.',
    answers: [
      { text: 'Glühwein (Mulled Wine)', points: 30 },
      { text: 'Bratwurst', points: 21 },
      { text: 'Lebkuchen (Gingerbread)', points: 15 },
      { text: 'Stollen', points: 10 },
      { text: 'Roasted Candied Almonds', points: 8 },
      { text: 'Soft Pretzels', points: 7 },
      { text: 'Potato Pancakes (Kartoffelpuffer)', points: 5 },
      { text: 'Roasted Chestnuts', points: 4 }
    ]
  },
  {
    id: 'dl-091',
    category: 'Traditional Holiday Dishes',
    question: 'Name a traditional Scandinavian Christmas table dish.',
    answers: [
      { text: 'Swedish Meatballs', points: 31 },
      { text: 'Glögg (Spiced Wine)', points: 20 },
      { text: 'Rice Pudding (Risalamande)', points: 15 },
      { text: 'Christmas Ham (Julskinka)', points: 10 },
      { text: 'Pickled Herring', points: 8 },
      { text: 'Gravlax (Cured Salmon)', points: 6 },
      { text: 'Pepparkakor (Ginger Snaps)', points: 6 },
      { text: 'Saffron Buns (Lussekatter)', points: 4 }
    ]
  },
  {
    id: 'dl-092',
    category: 'Christmas Food Preparation',
    question: 'Name something cooks do the night before Christmas to save time on Christmas Day.',
    answers: [
      { text: 'Bake the Pies & Desserts', points: 28 },
      { text: 'Chop Vegetables for Stuffing', points: 22 },
      { text: 'Brine or Season the Turkey', points: 14 },
      { text: 'Set the Dining Table', points: 10 },
      { text: 'Prep Breakfast Casserole', points: 8 },
      { text: 'Make Cranberry Sauce', points: 7 },
      { text: 'Chill Wine & Drinks', points: 6 },
      { text: 'Assemble Side Casseroles', points: 5 }
    ]
  },
  {
    id: 'dl-093',
    category: 'Christmas Food Preparation',
    question: 'Name a trick chefs recommend to keep a Christmas turkey juicy.',
    answers: [
      { text: 'Brining Overnight', points: 31 },
      { text: 'Rubbing Herb Butter Under the Skin', points: 20 },
      { text: 'Basting Regularly', points: 15 },
      { text: 'Resting Before Carving', points: 10 },
      { text: 'Using a Meat Thermometer', points: 8 },
      { text: 'Tenting with Foil', points: 6 },
      { text: 'Roasting in an Oven Bag', points: 6 },
      { text: 'Spatchcocking the Bird', points: 4 }
    ]
  },
  {
    id: 'dl-094',
    category: 'Christmas Food Preferences',
    question: 'Name a food people feel totally justified eating for breakfast on December 26th.',
    answers: [
      { text: 'Leftover Pie', points: 34 },
      { text: 'Christmas Cookies', points: 19 },
      { text: 'Cold Ham or Turkey', points: 14 },
      { text: 'Cinnamon Rolls', points: 10 },
      { text: 'Leftover Stuffing', points: 8 },
      { text: 'Stocking Chocolate', points: 6 },
      { text: 'Cheesecake or Yule Log', points: 5 },
      { text: 'Leftover Dinner Rolls', points: 4 }
    ]
  },
  {
    id: 'dl-095',
    category: 'Christmas Food Preferences',
    question: 'Name the best part of a Christmas turkey or roast ham.',
    answers: [
      { text: 'Crispy Golden Skin / Glazed Crust', points: 30 },
      { text: 'Tender Breast / White Meat', points: 21 },
      { text: 'Drumstick / Leg', points: 15 },
      { text: 'Juicy Dark Meat / Thigh', points: 10 },
      { text: 'Caramelized End Pieces', points: 8 },
      { text: 'The Bone for Soup', points: 7 },
      { text: 'Wings', points: 5 },
      { text: 'Drippings for Gravy', points: 4 }
    ]
  },
  {
    id: 'dl-096',
    category: 'Christmas Food Disasters',
    question: 'Name a disaster that happens when transporting Christmas food to a relative’s house.',
    answers: [
      { text: 'Gravy or Casserole Spills in Car', points: 33 },
      { text: 'Pie Slides Into the Seat', points: 20 },
      { text: 'Food Arrives Ice Cold', points: 13 },
      { text: 'Forgetting the Serving Spoon', points: 10 },
      { text: 'Leaving a Dish on the Kitchen Counter', points: 8 },
      { text: 'Glass Baking Dish Cracks', points: 7 },
      { text: 'Frosting Smushes Against the Lid', points: 5 },
      { text: 'Lid Pops Off on a Sharp Turn', points: 4 }
    ]
  },
  {
    id: 'dl-097',
    category: 'Christmas Food Disasters',
    question: 'Name something people accidentally leave inside the turkey before roasting it.',
    answers: [
      { text: 'The Bag of Giblets', points: 35 },
      { text: 'The Turkey Neck', points: 20 },
      { text: 'Plastic Pop-Up Timer / Leg Clamp', points: 14 },
      { text: 'Paper Gravy Packet', points: 10 },
      { text: 'Ice Chunks (Not Fully Thawed)', points: 8 },
      { text: 'Paper Towels', points: 5 },
      { text: 'Plastic Wrap', points: 4 },
      { text: 'Metal Skewers', points: 4 }
    ]
  },
  {
    id: 'dl-098',
    category: 'Christmas Family Dinner Situations',
    question: 'Name a seat everyone tries to avoid — or fight for — at Christmas dinner.',
    answers: [
      { text: 'The Kids’ Table', points: 32 },
      { text: 'The Head of the Table', points: 20 },
      { text: 'Right Next to the Food / Gravy', points: 14 },
      { text: 'The Wobbly Folding Chair', points: 10 },
      { text: 'Next to the Chatty Uncle', points: 8 },
      { text: 'Closest to the Kitchen Door', points: 7 },
      { text: 'The Squeaky Corner Spot', points: 5 },
      { text: 'Near the Fireplace', points: 4 }
    ]
  },
  {
    id: 'dl-099',
    category: 'Christmas Family Dinner Situations',
    question: 'Name something Grandma or Mom insists on sending home with every Christmas guest.',
    answers: [
      { text: 'Tupperware Full of Leftovers', points: 34 },
      { text: 'A Tin of Homemade Cookies', points: 19 },
      { text: 'Half a Pie', points: 14 },
      { text: 'Extra Dinner Rolls', points: 10 },
      { text: 'Slices of Turkey & Ham', points: 8 },
      { text: 'A Jar of Gravy', points: 6 },
      { text: 'Candy & Nuts', points: 5 },
      { text: 'Her Serving Dish ("Bring It Back!")', points: 4 }
    ]
  },
  {
    id: 'dl-100',
    category: 'Christmas Family Dinner Situations',
    question: 'Name something people wear at the Christmas dinner table for fun.',
    answers: [
      { text: 'Paper Crown from a Christmas Cracker', points: 31 },
      { text: 'Ugly Christmas Sweater', points: 22 },
      { text: 'Santa Hat', points: 15 },
      { text: 'Festive Holiday Apron', points: 10 },
      { text: 'Matching Family Pajamas', points: 8 },
      { text: 'Reindeer Antler Headband', points: 6 },
      { text: 'Stretchy "Eating Pants"', points: 4 },
      { text: 'Light-Up Necklace', points: 4 }
    ]
  }
];

module.exports = STANDARD_DELUXE_EXTRA_ROUNDS;
