export interface MenuItem {
  name: string
  description: string
  price: string
  tags?: ('GF' | 'V' | 'VG')[]
}

export interface MenuSectionData {
  title: string
  titleIt: string
  items: MenuItem[]
}

export const LUNCH_ANTIPASTI: MenuItem[] = [
  { name: 'Bruschetta al Pomodoro', description: 'Toasted sourdough, vine tomatoes, fresh basil, garlic oil — Tomato Bruschetta', price: '$12', tags: ['VG'] },
  { name: 'Burrata con Prosciutto', description: 'Creamy burrata, aged prosciutto di Parma, cherry tomatoes, basil oil — Burrata with Prosciutto', price: '$17', tags: ['GF'] },
  { name: 'Zuppa del Giorno', description: 'Chef\'s soup of the day, house-baked bread — Soup of the Day', price: '$10' },
]

export const LUNCH_PRIMI: MenuItem[] = [
  { name: 'Spaghetti alla Carbonara', description: 'Spaghetti Carbonara — guanciale, egg yolk, Pecorino Romano, black pepper. No cream, ever.', price: '$22' },
  { name: 'Tagliatelle al Ragù', description: 'Beef Bolognese Tagliatelle — slow-braised beef ragù, hand-rolled egg pasta, Parmigiano Reggiano', price: '$24' },
  { name: 'Pappardelle ai Funghi Porcini', description: 'Porcini Mushroom Pappardelle — dried porcini, mascarpone, thyme, truffle oil', price: '$21', tags: ['V'] },
  { name: 'Gnocchi al Gorgonzola', description: 'Potato Gnocchi with Gorgonzola — house-made potato gnocchi, dolce gorgonzola cream, walnuts, sage', price: '$20', tags: ['V'] },
]

export const LUNCH_SECONDI: MenuItem[] = [
  { name: 'Pollo alla Parmigiana', description: 'Chicken Parmigiana — breaded chicken breast, San Marzano marinara, fior di latte mozzarella', price: '$26' },
  { name: 'Salmone alla Griglia', description: 'Grilled Atlantic Salmon — lemon-caper butter, grilled broccolini, roasted potatoes', price: '$28', tags: ['GF'] },
  { name: 'Bistecca ai Ferri', description: 'Grilled Sirloin Steak — 8oz Ontario sirloin, rosemary jus, roasted garlic, seasonal vegetables', price: '$34', tags: ['GF'] },
]

export const DINNER_ANTIPASTI_EXTRA: MenuItem[] = [
  { name: 'Carpaccio di Manzo', description: 'Beef Carpaccio — thinly sliced raw beef tenderloin, capers, arugula, shaved Parmigiano, lemon dressing', price: '$19', tags: ['GF'] },
  { name: 'Polpo alla Griglia', description: 'Grilled Octopus — charred octopus, white bean purée, smoked paprika oil, pickled red onion', price: '$22', tags: ['GF'] },
]

export const DINNER_SECONDI_EXTRA: MenuItem[] = [
  { name: 'Ossobuco alla Milanese', description: 'Braised Veal Shank — slow-braised in white wine and vegetables, served with saffron risotto alla Milanese and gremolata', price: '$42', tags: ['GF'] },
  { name: 'Branzino al Forno', description: 'Oven-Roasted Sea Bass — whole branzino, lemon, capers, cherry tomatoes, Taggiasca olives, roasted fingerling potatoes', price: '$38', tags: ['GF'] },
  { name: 'Filetto di Manzo', description: 'Beef Tenderloin — 7oz centre-cut, red wine reduction, roasted bone marrow, truffle pomme purée, seasonal greens', price: '$52', tags: ['GF'] },
]

export const DOLCI: MenuItem[] = [
  { name: 'Tiramisù della Casa', description: 'House Tiramisù — classic recipe: espresso-soaked savoiardi, mascarpone cream, dark cocoa. Made fresh daily.', price: '$12' },
  { name: 'Panna Cotta ai Frutti di Bosco', description: 'Panna Cotta with Forest Berries — silky vanilla panna cotta, mixed berry compote, fresh mint', price: '$11', tags: ['GF'] },
  { name: 'Cannolo Siciliano', description: 'Sicilian Cannolo — crispy pastry shell, sweetened ricotta, candied orange peel, dark chocolate chips', price: '$10' },
  { name: 'Affogato al Caffè', description: 'Vanilla Gelato with Espresso — house-made vanilla gelato, double ristretto poured tableside', price: '$9', tags: ['GF', 'V'] },
]

export const IL_CAFFE: MenuItem[] = [
  { name: 'Espresso', description: 'Single shot — Illy® Arabica beans from Trieste, Italy', price: '$4' },
  { name: 'Cappuccino', description: 'Espresso, steamed milk, velvety microfoam', price: '$5.50' },
  { name: 'Macchiato', description: 'Espresso "stained" with a touch of steamed milk', price: '$4.50' },
  { name: 'Caffè Americano', description: 'Double espresso, hot water — clean and bold', price: '$4' },
  { name: 'Affogato al Caffè', description: 'Vanilla gelato, double ristretto poured tableside', price: '$9' },
]

export const VINI: MenuItem[] = [
  { name: 'Chianti Classico DOCG', description: 'Toscana — cherry, leather, earthy herbs. Glass / Bottle', price: '$14 / $52' },
  { name: 'Barolo DOCG', description: 'Piemonte — "King of Italian wines." Tar, roses, dark fruit. Glass / Bottle', price: '$18 / $68' },
  { name: 'Pinot Grigio DOC', description: 'Veneto — crisp, light-bodied, apple blossom and stone fruit. Glass / Bottle', price: '$12 / $44' },
  { name: 'Prosecco DOC (Brut)', description: 'Veneto — delicate bubbles, green apple, pear. Glass / Bottle', price: '$13 / $48' },
]

export const CANADIAN_CLASSICS: MenuItem[] = [
  { name: 'Pizza Margherita Canadian-Style', description: 'San Marzano tomato, local Ontario mozzarella from Elmira, fresh basil, extra virgin olive oil — thin crust, baked in our wood-fired oven', price: '$22', tags: ['V'] },
  { name: 'Pasta alla Vodka', description: 'Rigatoni alla Vodka — rigatoni in a blush tomato-vodka cream sauce, pancetta, shallots, fresh basil', price: '$23' },
  { name: 'Lasagna della Nonna', description: 'Nonna\'s Layered Lasagna — slow-braised beef ragù, béchamel, egg pasta sheets, Parmigiano Reggiano. Nonna\'s original recipe since 1978.', price: '$25' },
]

export const MENU_PREVIEW_LUNCH: MenuItem[] = [
  { name: 'Bruschetta al Pomodoro', description: 'Toasted sourdough, vine tomatoes, basil', price: '$12' },
  { name: 'Spaghetti alla Carbonara', description: 'Guanciale, egg yolk, Pecorino Romano', price: '$22' },
  { name: 'Pollo alla Parmigiana', description: 'Breaded chicken, marinara, fior di latte', price: '$26' },
]

export const MENU_PREVIEW_DINNER: MenuItem[] = [
  { name: 'Carpaccio di Manzo', description: 'Beef tenderloin, capers, arugula, Parmigiano', price: '$19' },
  { name: 'Tagliatelle al Ragù', description: 'Slow-braised beef ragù, hand-rolled egg pasta', price: '$24' },
  { name: 'Branzino al Forno', description: 'Whole roasted sea bass, lemon, capers, olives', price: '$38' },
]
