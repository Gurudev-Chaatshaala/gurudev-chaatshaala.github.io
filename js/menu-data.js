/*
  MENU DATA — edit this one file to update the whole menu.
  ---------------------------------------------------------
  IMPORTANT: dish names and prices below are a starting draft.
  Confirm every item and price with the owner before submitting.

  Fields:
    name      – dish name
    desc      – one short line
    price     – rupees (number)
    cat       – category id (must match one in MENU_CATEGORIES)
    popular   – true = shown on the home page "Crowd favourites"
*/

const MENU_CATEGORIES = [
  { id: "puri", label: "Puri Chaat" },
  { id: "chaat", label: "Chaat Specials" },
  { id: "pav", label: "Pav & Snacks" },
  { id: "meals", label: "Hearty Plates" },
  { id: "drinks", label: "Drinks & Desserts" }
];

const MENU_ITEMS = [
  { name: "Pani Puri", desc: "Crisp puris with spicy mint water, sweet chutney and masala potato.", price: 30, cat: "puri", popular: true },
  { name: "Dahi Puri", desc: "Puris filled with potato, chilled curd, chutneys and sev.", price: 50, cat: "puri", popular: true },
  { name: "Sev Puri", desc: "Flat puris topped with potato, onion, chutneys and lots of sev.", price: 50, cat: "puri" },
  { name: "Bhel Puri", desc: "Puffed rice tossed with onion, tomato, chutneys and peanuts.", price: 40, cat: "puri" },

  { name: "Samosa Chaat", desc: "Crushed samosa with chole, curd and tangy chutneys.", price: 50, cat: "chaat", popular: true },
  { name: "Kachori Chaat", desc: "Crisp kachori loaded with curd, chutneys and sev.", price: 50, cat: "chaat" },
  { name: "Aloo Tikki Chaat", desc: "Golden potato tikkis with chole, curd and chutneys.", price: 60, cat: "chaat" },
  { name: "Papdi Chaat", desc: "Crunchy papdi, potato, curd and sweet-spicy chutneys.", price: 60, cat: "chaat" },
  { name: "Dahi Bhalla", desc: "Soft lentil dumplings in sweet curd with chutneys.", price: 70, cat: "chaat" },
  { name: "Raj Kachori", desc: "The king of chaat — a giant kachori filled with everything.", price: 80, cat: "chaat", popular: true },

  { name: "Pav Bhaji", desc: "Buttery mashed-vegetable bhaji with toasted pav.", price: 90, cat: "pav", popular: true },
  { name: "Masala Pav", desc: "Pav tossed in spicy bhaji masala and butter.", price: 50, cat: "pav" },
  { name: "Dabeli", desc: "Sweet-spicy potato filling, pomegranate and peanuts in pav.", price: 30, cat: "pav" },
  { name: "Vada Pav", desc: "Classic potato vada with garlic chutney in soft pav.", price: 25, cat: "pav" },

  { name: "Ragda Pattice", desc: "Potato pattice in hot white-pea ragda with chutneys.", price: 60, cat: "meals" },
  { name: "Chole Bhature", desc: "Fluffy bhature with spicy chole, onion and pickle.", price: 100, cat: "meals" },

  { name: "Sweet Lassi", desc: "Thick, chilled curd lassi.", price: 50, cat: "drinks" },
  { name: "Masala Chaas", desc: "Spiced buttermilk — the perfect cooler after chaat.", price: 25, cat: "drinks" },
  { name: "Kulfi", desc: "Traditional creamy kulfi.", price: 40, cat: "drinks" },
  { name: "Falooda", desc: "Rose milk, vermicelli, sabja and ice cream.", price: 90, cat: "drinks" }
];
