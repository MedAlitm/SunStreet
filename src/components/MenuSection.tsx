import { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, Coffee, Sun, IceCreamCone, UtensilsCrossed, Beef, ChevronRight, Plus, Pizza, CakeSlice, Sandwich, Fish, Wine, ChefHat } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

/* ═══════════════════════════════════════════════════════════════
   📝 HOW TO EDIT THIS MENU:
   
   ➜ To ADD a new ITEM: find the right section & subsection below,
     then add a new object like:
     { name: 'Item Name', price: '10 DT', description: 'Short description', badges: ['New'] }
   
   ➜ To ADD a new SUBSECTION: add a new { title: '...', items: [...] }
     inside the subsections array of any category.
   
   ➜ To ADD a new CATEGORY/TAB: add a new object to menuData[] with:
     { id: 'unique-id', name: 'Tab Name', icon: <IconComponent />, subsections: [...] }
   
   ➜ Badge options: 'Best Seller' | 'New' | 'Veg' | 'Spicy'
   
   ➜ Prices: just write the price as a string like '12 DT'
   ═══════════════════════════════════════════════════════════════ */

/* ─────────────────── TYPES ─────────────────── */
type Badge = 'Best Seller' | 'New' | 'Veg' | 'Spicy';

interface MenuItem {
  name: string;
  price: string;
  description: string;
  badges?: Badge[];
}

interface SubSection {
  title: string;
  items: MenuItem[];
}

interface MenuCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  subsections: SubSection[];
}

/* ═══════════════════════════════════════════════════════════════
   🍽️ MENU DATA - EDIT PRICES AND ITEMS HERE
   ═══════════════════════════════════════════════════════════════ */
const menuData: MenuCategory[] = [

  /* ══════════════════════════════════════════════════════════════
     ☕ 1. BOISSONS (DRINKS)
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'boissons',
    name: 'Boissons',
    icon: <Coffee className="w-4 h-4" />,
    subsections: [

      /* ───────── HOT DRINKS ───────── */
      {
        title: 'Les Boissons Chaudes / Hot Drinks',
        items: [
          { name: 'Express', price: '4.500 DT', description: 'Rich and bold single shot espresso' },
          { name: 'Américain', price: '4.700 DT', description: 'Espresso with hot water for a smooth taste' },
          { name: 'Capucin', price: '4.800 DT', description: 'Espresso with a touch of milk foam' },
          { name: 'Capucin Grande Tasse', price: '5.100 DT', description: 'Large cup capucin for a longer moment' },
          { name: 'Crème', price: '5.500 DT', description: 'Coffee with creamy steamed milk' },
          { name: 'Grande Crème', price: '5.800 DT', description: 'Large cup of coffee with creamy milk' },
          { name: 'Cappuccino', price: '6.200 DT', description: 'Espresso with steamed milk foam & cocoa', badges: ['Best Seller'] },
          { name: 'Cappuccino Tiramisu', price: '7.200 DT', description: 'Cappuccino with tiramisu flavor twist', badges: ['New'] },
          { name: 'Nescafé', price: '5.000 DT', description: 'Classic instant coffee' },
          { name: 'Chocolat au Lait', price: '4.500 DT', description: 'Warm chocolate milk' },
          { name: 'Tasse de Lait', price: '2.500 DT', description: 'A cup of fresh warm milk' },
          { name: 'Nestlé', price: '7.000 DT', description: 'Classic Nestlé hot drink' },
          { name: 'Affogato', price: '8.500 DT', description: 'Vanilla gelato drowned in a hot shot of espresso', badges: ['Best Seller'] },
        ],
      },

      /* ───────── HOT CHOCOLATE ───────── */
      {
        title: 'Hot Chocolate',
        items: [
          { name: 'Hot Chocolat Classique', price: '9.000 DT', description: 'Rich Belgian hot chocolate' },
          { name: 'Hot Chocolat Tiramisu', price: '11.500 DT', description: 'Hot chocolate with tiramisu flavor', badges: ['New'] },
          { name: 'Hot Spéculos', price: '10.500 DT', description: 'Warm spiced biscuit flavored chocolate' },
          { name: 'Hot Nutella', price: '10.500 DT', description: 'Indulgent Nutella melted into hot milk', badges: ['Best Seller'] },
          { name: 'Hot Kinder', price: '10.500 DT', description: 'Creamy Kinder-inspired hot chocolate', badges: ['Best Seller'] },
          { name: 'Hot Pistache', price: '11.500 DT', description: 'Rich pistachio hot chocolate' },
          { name: 'Hot SunStreet', price: '18.500 DT', description: 'Spéculoos, Kinder, Ferrero Rocher — the ultimate hot chocolate', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── CAFÉ AROMATISÉ ───────── */
      {
        title: 'Café Aromatisé',
        items: [
          { name: 'Aromatisé Classique', price: '7.700 DT', description: 'Vanille ou Noisette ou Caramel' },
          { name: 'Spanish', price: '8.000 DT', description: 'Spanish style flavored coffee' },
          { name: 'Aromatisé Premium', price: '10.500 DT', description: 'Nutella ou Spéculoos ou Pistache', badges: ['Best Seller'] },
        ],
      },

      /* ───────── CAFÉ TURC ───────── */
      {
        title: 'Café Turc / Turkish Coffee',
        items: [
          { name: 'Classique', price: '7.500 DT', description: 'Traditional finely ground Turkish coffee, rich & strong' },
          { name: 'Caramel', price: '8.500 DT', description: 'Turkish coffee with caramel notes' },
          { name: 'Noisette', price: '8.500 DT', description: 'Turkish coffee with hazelnut flavor' },
        ],
      },

      /* ───────── NESPRESSO ───────── */
      {
        title: 'Nespresso',
        items: [
          { name: 'Express', price: '5.700 DT', description: 'Premium Nespresso espresso shot' },
          { name: 'Américain', price: '5.800 DT', description: 'Nespresso with hot water' },
          { name: 'Capucin', price: '5.900 DT', description: 'Nespresso with a touch of foam' },
          { name: 'Capucin Grande Tasse', price: '6.000 DT', description: 'Large cup Nespresso capucin' },
          { name: 'Crème', price: '6.000 DT', description: 'Nespresso with creamy steamed milk' },
          { name: 'Grande Crème', price: '6.600 DT', description: 'Large cup Nespresso crème' },
          { name: 'Cappuccino', price: '7.000 DT', description: 'Nespresso cappuccino with foamed milk' },
        ],
      },

      /* ───────── THÉ - TEA ───────── */
      {
        title: 'Thé - Tea',
        items: [
          { name: 'Thé Vert', price: '4.200 DT', description: 'Green Tea', badges: ['Veg'] },
          { name: 'Thé Infusion', price: '4.500 DT', description: 'Infusion of Tea', badges: ['Veg'] },
          { name: 'Verveine Arbi', price: '5.000 DT', description: 'Traditional Tunisian verbena tea', badges: ['Veg'] },
          { name: 'English Tea', price: '6.200 DT', description: 'Classic English black tea', badges: ['Veg'] },
          { name: 'Thé Amandes', price: '10.500 DT', description: 'Almond Tea', badges: ['Veg'] },
          { name: 'Thé Pignons', price: '12.500 DT', description: 'Tea with Pine Nuts', badges: ['Veg', 'Best Seller'] },
          { name: 'Thé SunStreet', price: '18.000 DT', description: 'Thé, Amande, Pignons, Noix, Amuse Bouche', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── FRAPPUCCINO ───────── */
      {
        title: 'Frappuccino',
        items: [
          { name: 'Moka aux choix', price: '11.500 DT', description: 'Caramel ou Vanille ou Noisette', badges: ['Best Seller'] },
          { name: 'Dark Chocolat', price: '12.000 DT', description: 'Rich dark chocolate frappuccino' },
          { name: 'Crunchy Crème', price: '12.500 DT', description: 'Creamy frappuccino with crunchy topping' },
          { name: 'Matcha Crème', price: '13.500 DT', description: 'Premium Japanese matcha with creamy blend', badges: ['Veg'] },
          { name: 'Matcha Strawberry', price: '14.500 DT', description: 'Matcha blended with sweet strawberry', badges: ['New'] },
          { name: 'Caramel Spéculoos', price: '15.000 DT', description: 'Ultimate caramel & biscoff frappuccino', badges: ['Best Seller'] },
        ],
      },

      /* ───────── GRANIT ───────── */
      {
        title: 'Granit',
        items: [
          { name: 'Fraise', price: '10.500 DT', description: 'Refreshing strawberry granita', badges: ['Veg'] },
          { name: 'Fruits', price: '11.500 DT', description: 'Mixed fruits granita', badges: ['Veg'] },
          { name: 'Mojito', price: '11.500 DT', description: 'Mojito flavored icy granita' },
          { name: 'Pina Colada', price: '12.000 DT', description: 'Pineapple & coconut granita', badges: ['Best Seller'] },
        ],
      },

      /* ───────── SMOOTHIES ───────── */
      {
        title: 'Smoothies',
        items: [
          { name: 'Strawberry Crème', price: '11.500 DT', description: 'Creamy strawberry smoothie blend', badges: ['Veg'] },
          { name: 'Pina Colada', price: '12.500 DT', description: 'Pineapple & coconut tropical smoothie', badges: ['Best Seller'] },
          { name: 'Mangue Ananas', price: '12.500 DT', description: 'Sweet mango meets tangy pineapple', badges: ['Veg'] },
          { name: 'Hawai', price: '12.500 DT', description: 'Fruits de Passion - Ananas', badges: ['Veg'] },
          { name: 'Tropical', price: '13.500 DT', description: 'Mango, passion fruit & pineapple mix', badges: ['Veg'] },
          { name: 'Le goût du Voyage', price: '13.500 DT', description: 'Degla - Fruits de Passion', badges: ['New'] },
          { name: 'Bowl', price: '15.000 DT', description: 'Banane - Strawberry - Garniture', badges: ['Veg', 'Best Seller'] },
        ],
      },

      /* ───────── MOJITOS ───────── */
      {
        title: 'Mojitos',
        items: [
          { name: 'Virgin', price: '11.500 DT', description: 'Classic lime, mint & soda refresher', badges: ['Best Seller', 'Veg'] },
          { name: 'Blue', price: '13.000 DT', description: 'Blue curaçao tropical vibes', badges: ['New', 'Veg'] },
          { name: 'Red', price: '13.000 DT', description: 'Red berry twist on the classic', badges: ['Veg'] },
          { name: 'Black', price: '14.000 DT', description: 'Bold dark mojito with a mysterious twist' },
          { name: 'Hawai', price: '14.500 DT', description: 'Hawaiian mojito with tropical fruits' },
          { name: 'Tropical', price: '14.500 DT', description: 'Tropical fruit mojito blend' },
          { name: 'Mojito Energétique', price: '16.500 DT', description: 'Mojito with an energy boost', badges: ['New'] },
        ],
      },

      /* ───────── MILK-SHAKE ───────── */
      {
        title: 'Milk-Shake',
        items: [
          { name: 'Aux Choix', price: '12.000 DT', description: 'Caramel ou Vanille ou Dark Chocolat ou Pistache ou Noisette ou Moka' },
          { name: 'Pina Colada', price: '14.000 DT', description: 'Pineapple & coconut milkshake' },
          { name: 'Kinder Nutella', price: '15.000 DT', description: 'Ultimate Kinder & Nutella milkshake', badges: ['Best Seller'] },
          { name: 'Kinder Pistache', price: '15.000 DT', description: 'Kinder & pistachio creamy shake', badges: ['New'] },
          { name: 'Spéculoos - Caramel', price: '15.000 DT', description: 'Biscoff & caramel milkshake perfection', badges: ['Best Seller'] },
          { name: 'Banoffee', price: '16.000 DT', description: 'Banane - Caramel', badges: ['New'] },
        ],
      },

      /* ───────── ICE COFFEE LATTE ───────── */
      {
        title: 'Ice Coffee Latte',
        items: [
          { name: 'Ice Américano', price: '9.000 DT', description: 'Chilled espresso with cold water' },
          { name: 'Ice Latté', price: '10.500 DT', description: 'Classic iced latté' },
          { name: 'Ice Spanish', price: '11.500 DT', description: 'Spanish style iced coffee' },
          { name: 'Ice Latté Aromatisé', price: '13.500 DT', description: 'Caramel ou Vanille ou Noisette', badges: ['Best Seller'] },
          { name: 'Ice Pistachio', price: '14.000 DT', description: 'Iced pistachio latté', badges: ['New'] },
          { name: 'Ice Latté Tiramisu', price: '15.000 DT', description: 'Iced latté with tiramisu twist' },
          { name: 'Ice Matcha Strawberry', price: '16.000 DT', description: 'Iced matcha blended with strawberry', badges: ['New'] },
          { name: 'Ice Crème Spéculoos', price: '16.500 DT', description: 'Iced creamy speculoos coffee', badges: ['Best Seller'] },
        ],
      },

      /* ───────── ICE TEA ───────── */
      {
        title: 'Ice Tea',
        items: [
          { name: 'Pêche', price: '11.000 DT', description: 'Classic peach iced tea', badges: ['Best Seller', 'Veg'] },
          { name: 'Pina Colada', price: '11.500 DT', description: 'Pineapple coconut iced tea', badges: ['Veg'] },
          { name: 'Red', price: '13.000 DT', description: 'Red berry infused iced tea', badges: ['Veg'] },
          { name: 'Tropical', price: '13.000 DT', description: 'Tropical fruits iced tea', badges: ['Veg'] },
        ],
      },

      /* ───────── JUS - JUICE ───────── */
      {
        title: 'Jus - Juice',
        items: [
          { name: 'Citronnade', price: '7.500 DT', description: 'Fresh homemade lemonade', badges: ['Veg'] },
          { name: 'Orange', price: '7.500 DT', description: 'Freshly squeezed oranges', badges: ['Veg', 'Best Seller'] },
          { name: 'Fraise', price: '9.000 DT', description: 'Fresh strawberry juice', badges: ['Veg'] },
          { name: 'Citron Frappé', price: '10.500 DT', description: 'Iced blended lemon juice', badges: ['Veg'] },
          { name: 'Ananas', price: '11.000 DT', description: 'Sweet tropical pineapple juice', badges: ['Veg'] },
          { name: 'Banane', price: '12.000 DT', description: 'Creamy banana juice', badges: ['Veg'] },
          { name: 'Fraise Banane', price: '13.000 DT', description: 'Strawberry & banana blend', badges: ['Veg'] },
          { name: 'Citron Amande', price: '13.000 DT', description: 'Lemon & almond refresher', badges: ['Veg'] },
          { name: 'Datte Banane', price: '13.000 DT', description: 'Dates & banana energy juice', badges: ['Veg'] },
          { name: 'Fruits', price: '13.500 DT', description: 'Mixed seasonal fresh fruits', badges: ['Veg'] },
        ],
      },

      /* ───────── COCKTAILS ───────── */
      {
        title: 'Cocktails',
        items: [
          { name: 'Le goût du Voyage', price: '13.000 DT', description: 'Fruits de passion - Dattes', badges: ['New'] },
          { name: 'Appel Green', price: '13.000 DT', description: 'Green apple refreshing cocktail' },
          { name: 'Tropical', price: '13.500 DT', description: 'Ananas - Mangue - Orange', badges: ['Best Seller'] },
          { name: 'Pina Colada', price: '13.500 DT', description: 'Ananas - Noix de Coco', badges: ['Best Seller'] },
          { name: 'Lady Red', price: '14.500 DT', description: 'Fruits Rouge - Litchi - Pêche' },
          { name: 'Soltan', price: '17.000 DT', description: 'Dattes, Banane, Fruits Secs', badges: ['New'] },
          { name: 'Blue Ice Crush', price: '17.500 DT', description: 'Boisson Energétique, Citron, Blue Curacao', badges: ['New'] },
        ],
      },

      /* ───────── JWEJEM ───────── */
      {
        title: 'Jwejem',
        items: [
          { name: 'Big Jwejem', price: '18.000 DT', description: 'Traditional Tunisian mixed drink', badges: ['Best Seller'] },
          { name: 'Big Jwejem SunStreet', price: '21.000 DT', description: 'Special SunStreet signature jwejem', badges: ['Best Seller', 'New'] },
          { name: 'Big Jwejem Chocolat Dubai', price: '26.000 DT', description: 'Luxurious Dubai chocolate jwejem', badges: ['New'] },
        ],
      },

      /* ───────── SODA ───────── */
      {
        title: 'Soda',
        items: [
          { name: 'Eau Minérale 1/2', price: '2.500 DT', description: 'Half liter mineral water' },
          { name: 'Eau Minérale', price: '4.300 DT', description: 'Full liter mineral water' },
          { name: 'Eau Gazeuse', price: '4.500 DT', description: 'Carbonated sparkling water' },
          { name: 'Soda', price: '5.200 DT', description: 'Classic soda drink' },
          { name: 'Coca Cola 0%', price: '5.800 DT', description: 'Sugar free Coca Cola' },
          { name: 'Orangina', price: '5.800 DT', description: 'Sparkling citrus drink' },
          { name: 'Bière sans Alcool', price: '7.000 DT', description: 'Non-Alcoholic Beer' },
          { name: 'Energy Drink', price: '11.000 DT', description: 'Classic energy drink' },
          { name: 'Energy Drink Red Bull', price: '12.500 DT', description: 'Premium Red Bull energy drink' },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🌅 2. BREAKFAST (PETIT DÉJEUNER)
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'breakfast',
    name: 'Petit Déjeuner',
    icon: <Sun className="w-4 h-4" />,
    subsections: [

      /* ───────── PETIT DÉJEUNER ───────── */
      {
        title: 'Petit Déjeuner / Breakfast',
        items: [
          { name: 'Bonjour', price: '12.000 DT', description: 'Café au choix, Jus, Viennoiserie, Œuf Brouillé, Eau 1/2cl', badges: ['Best Seller'] },
          { name: 'Kids', price: '14.000 DT', description: 'Tasse de Lait, Pancake Chocolat, Nuggets, Croissant Farcie, Sucrée, Surprise', badges: ['New'] },
          { name: 'Healthy', price: '33.000 DT', description: 'Café aux Choix, Detox, Smoothie Bowl, Assortiment de Fruits, Toast Bresaola, Pain Complet, Omelette Ricotta Épinard, Assiette de Fromages, Fromage Blanc, Miel, Ricotta, Beurre de Cacahuète', badges: ['Veg', 'New'] },
          { name: 'Zemni', price: '33.000 DT', description: 'Café au choix, Cake, Brownies, Degla Farcie, Mlaoui, Bsissa, Glacé, Assiette Charcuterie, Omelette Brouillée, Assortiment de Fruits, Tahinet-Homos, Tastira Haya, Oja Merguez, Ricotta, Miel, Olive, Harissa Arbi, Chamia', badges: ['Best Seller'] },
          { name: 'Brunch', price: '53.000 DT', description: '2 Café aux Choix, Pain au Chocolat, Croissant Farcie Salé, Toast Jambon Fumé, Oja Fumé, 2 Mini Jus, Assortiment de Fruits, Omelette, Assiette Charcuterie, Tastira Haya, Oja Marguez, Tahinet-Homos, Brochette de Poulet, Nuggets, San Sebastian, Cupcake, Fondant, Crêpe Sucrée, Mlaoui, Sauce à l\'ail, Miel, Huile d\'Olive, Beurre, Confiture, Chamia, Chocolat, Harissa, Olive Vert', badges: ['Best Seller'] },
        ],
      },

      /* ───────── OMELETTES ───────── */
      {
        title: 'Omelettes',
        items: [
          { name: 'Brouillée', price: '12.000 DT', description: 'Classic scrambled eggs' },
          { name: 'Végétarienne', price: '13.000 DT', description: 'Vegetarian omelette with fresh veggies', badges: ['Veg'] },
          { name: 'Jambon Fromage', price: '14.000 DT', description: 'Ham & cheese omelette' },
          { name: 'Thon Fromage', price: '15.000 DT', description: 'Tuna & cheese omelette' },
          { name: 'Healthy', price: '16.500 DT', description: 'Ricotta, Épinard, Blanc d\'Œuf, Champignons', badges: ['Veg', 'New'] },
          { name: 'Sun Street', price: '18.500 DT', description: 'Jambon, Thon, Fromage, Ricotta', badges: ['Best Seller'] },
        ],
      },

      /* ───────── FRENCH TOAST ───────── */
      {
        title: 'French Toast',
        items: [
          { name: 'Tiramisu', price: '15.000 DT', description: 'French toast with tiramisu topping', badges: ['Best Seller'] },
          { name: 'Framboise Pistache', price: '18.000 DT', description: 'French toast with raspberry & pistachio' },
          { name: 'Banane caramélisée', price: '19.000 DT', description: 'French toast with caramelized banana', badges: ['New'] },
        ],
      },

      /* ───────── CROISSANT FARCIE ───────── */
      {
        title: 'Croissant Farcie',
        items: [
          { name: 'Breakfast', price: '10.500 DT', description: 'Jambon Fumé, Oignon Caramélisé, Fromage Blanc, Œuf, Roquette, Tomate', badges: ['Best Seller'] },
          { name: 'La Luna', price: '10.500 DT', description: 'Tiramisu, Boule de Glace, Cacao, Garniture', badges: ['New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🥪 3. LES TOASTS
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'toasts',
    name: 'Les Toasts',
    icon: <Sandwich className="w-4 h-4" />,
    subsections: [
      {
        title: 'Les Toasts',
        items: [
          { name: 'Toast Bresaola', price: '21.000 DT', description: 'Fromage Blanc, Bresaola, Roquette, Tomate Cerise, Parmesan, Noix', badges: ['Best Seller'] },
          { name: 'Toast Burrata', price: '23.000 DT', description: 'Pâte Avocat, Tomate Cerise, Roquette, Pain Compagne, Fromage Cerise, Parmesan, Noix', badges: ['Veg', 'Best Seller'] },
          { name: 'Toast Chevrettes', price: '25.000 DT', description: 'Pâte Avocat, Chevrettes, Oignon Caramélisés, Roquette, Tomate Cerise, Parmesan, Noix', badges: ['New'] },
          { name: 'Toast Saumon', price: '26.000 DT', description: 'Slice Avocat, Saumon Fumé, Fromage Blanc, Roquette, Pain Compagne, Tomate Cerise, Noix', badges: ['Best Seller'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🍽️ 4. LUNCH & MAINS
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'lunch',
    name: 'Lunch & Mains',
    icon: <UtensilsCrossed className="w-4 h-4" />,
    subsections: [

      /* ───────── SALADES ───────── */
      {
        title: 'Salade - Salads',
        items: [
          { name: 'Salade César', price: '19.000 DT', description: 'Romaine, parmesan, croutons, grilled chicken & caesar dressing', badges: ['Best Seller'] },
          { name: 'Salade Crispy', price: '20.000 DT', description: 'Fresh salad with crispy chicken pieces' },
          { name: 'Salade Burrata', price: '25.000 DT', description: 'Fresh burrata with tomatoes and greens', badges: ['Veg', 'Best Seller'] },
          { name: 'Salade Fruits de Mer', price: '30.000 DT', description: 'Seafood salad with mixed greens' },
          { name: 'Salade Saumon Fumé', price: '33.000 DT', description: 'Smoked salmon salad with fresh greens' },
          { name: 'Salade Sun Street', price: '38.000 DT', description: 'Crevettes, Poulpe, Avocat, Ananas', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── BURGERS ───────── */
      {
        title: 'Burgers',
        items: [
          { name: 'Crispy', price: '17.000 DT', description: 'Crispy fried chicken burger with fresh toppings', badges: ['Best Seller'] },
          { name: 'Classic', price: '18.000 DT', description: 'Classic beef burger with cheese and fresh vegetables' },
          { name: 'Burger De Chef', price: '24.000 DT', description: 'Double Beef, Œuf, Extra Cheese', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── LES PÂTES - PASTA ───────── */
      {
        title: 'Les Pâtes - Pasta',
        items: [
          { name: 'Pasta Carbonara', price: '17.000 DT', description: 'Classic carbonara with pancetta, egg & parmesan', badges: ['Best Seller'] },
          { name: 'Pasta Aglio Olio Peperoncino', price: '18.000 DT', description: 'Garlic, olive oil & chili pepper pasta', badges: ['Spicy', 'Veg'] },
          { name: 'Puttanesca', price: '18.500 DT', description: 'Bold tomato pasta with olives, capers & anchovies' },
          { name: 'Pasta 5 Fromages', price: '23.000 DT', description: 'Creamy five cheese pasta', badges: ['Veg', 'Best Seller'] },
          { name: 'Pasta Alfredo', price: '24.000 DT', description: 'Creamy alfredo pasta with parmesan', badges: ['Veg'] },
          { name: 'Pasta Bolognaise', price: '25.000 DT', description: 'Classic Italian bolognaise pasta', badges: ['Best Seller'] },
          { name: 'Pasta Crispy', price: '25.000 DT', description: 'Pasta with crispy chicken pieces' },
          { name: 'Pasta Chevrettes', price: '28.000 DT', description: 'Shrimps pasta in creamy sauce' },
          { name: 'Pasta Fruits de Mer', price: '32.000 DT', description: 'Seafood pasta with garlic sauce', badges: ['Best Seller'] },
          { name: 'Pasta Saumon Fumé', price: '38.000 DT', description: 'Salmon pasta in creamy sauce' },
          { name: 'Pasta Boeuf Émincé', price: '38.000 DT', description: 'Pasta with sliced tender beef' },
          { name: 'Pasta Grandi (2 pax)', price: '59.000 DT', description: 'Sèche, Chevrettes, Moules, Crevettes, Crabe, Poulpe', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── RISOTTO ───────── */
      {
        title: 'Risotto',
        items: [
          { name: 'Poulet Champignons', price: '28.000 DT', description: 'Chicken & Fungi creamy risotto', badges: ['Best Seller'] },
          { name: 'Encre de Seiche', price: '29.000 DT', description: 'Cuttlefish Ink risotto with a rich sea flavor', badges: ['New'] },
          { name: 'Chevrettes', price: '30.000 DT', description: 'Shrimps risotto in creamy sauce' },
          { name: 'Fruits de Mer', price: '34.000 DT', description: 'Seafood risotto with mixed treasures of the sea', badges: ['Best Seller'] },
          { name: 'Paella 2 Pax', price: '59.000 DT', description: '30min preparation — Spanish rice dish for 2', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── TEPPANYAKI ───────── */
      {
        title: 'Teppanyaki 鉄板焼き',
        items: [
          { name: 'Poulet', price: '30.000 DT', description: 'Chicken teppanyaki grilled on iron plate', badges: ['New'] },
          { name: 'Crevettes', price: '35.000 DT', description: 'Shrimps teppanyaki style', badges: ['New'] },
          { name: 'Boeuf', price: '40.000 DT', description: 'Beef teppanyaki grilled to perfection', badges: ['Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🇹🇳 5. SPÉCIALITÉ TUNISIENNE
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'tunisienne',
    name: 'Spécialité Tunisienne',
    icon: <ChefHat className="w-4 h-4" />,
    subsections: [

      /* ───────── PÂTES TUNISIENNE ───────── */
      {
        title: 'Pâtes Tunisienne / Tunisian Pasta',
        items: [
          { name: 'Pâtes Ghrab', price: '27.000 DT', description: 'مقرونة بالغراب — Traditional Tunisian pasta with crab', badges: ['Best Seller'] },
          { name: 'Pâtes Dorade', price: '27.000 DT', description: 'مقرونة بالوراطة — Tunisian pasta with fresh dorade fish' },
          { name: 'Pâtes Loup', price: '28.000 DT', description: 'مقرونة بالقاروص — Tunisian pasta with sea bass', badges: ['Best Seller'] },
          { name: 'Pâtes Allouch', price: '31.000 DT', description: 'مقرونة بالعلوش — Tunisian pasta with tender lamb', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── KAMOUNIA ───────── */
      {
        title: 'Kamounia',
        items: [
          { name: 'Kamounia Kebda Lham', price: '28.000 DT', description: 'Traditional Tunisian cumin liver & meat stew', badges: ['Spicy', 'Best Seller'] },
          { name: 'Kamounia Poulpe', price: '29.000 DT', description: 'Seasonal (saisonnière) — Kamounia with tender octopus', badges: ['Spicy', 'New'] },
        ],
      },

      /* ───────── OJJA ───────── */
      {
        title: 'Ojja',
        items: [
          { name: 'Merguez', price: '19.000 DT', description: 'Traditional Tunisian spicy egg dish with merguez sausage', badges: ['Spicy', 'Best Seller'] },
          { name: 'Escalope', price: '20.000 DT', description: 'Spicy tomato & egg dish with tender chicken escalope', badges: ['Spicy'] },
          { name: 'Fruits de Mer', price: '30.000 DT', description: 'Ojja with mixed seafood in spiced tomato sauce', badges: ['Spicy', 'Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🍕 6. PIZZA
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'pizza',
    name: 'Pizza',
    icon: <Pizza className="w-4 h-4" />,
    subsections: [
      {
        title: 'Pizza',
        items: [
          { name: 'Margherita', price: '16.000 DT', description: 'Classic tomato sauce, mozzarella & fresh basil', badges: ['Veg'] },
          { name: 'Fungi', price: '17.000 DT', description: 'Mozzarella with fresh mushrooms', badges: ['Veg'] },
          { name: 'Végétarienne', price: '18.000 DT', description: 'Fresh vegetable pizza', badges: ['Veg'] },
          { name: 'Pepperoni', price: '18.000 DT', description: 'Tomato sauce, mozzarella & spicy pepperoni', badges: ['Spicy', 'Best Seller'] },
          { name: '4 Saisons', price: '19.000 DT', description: 'Four seasons pizza with different toppings' },
          { name: 'Neptune', price: '20.000 DT', description: 'Seafood inspired pizza' },
          { name: '5 Fromages', price: '23.000 DT', description: 'Five cheese blend pizza', badges: ['Veg', 'Best Seller'] },
          { name: 'Alfredo', price: '24.000 DT', description: 'Creamy alfredo sauce pizza with tender toppings' },
          { name: 'Burrata', price: '25.000 DT', description: 'Pizza topped with fresh burrata cheese', badges: ['Veg', 'New'] },
          { name: 'Fruits de Mer', price: '32.000 DT', description: 'Pizza topped with mixed seafood', badges: ['Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🥞 7. CRÊPES & GAUFRES
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'crepes',
    name: 'Crêpes & Gaufres',
    icon: <CakeSlice className="w-4 h-4" />,
    subsections: [

      /* ───────── CRÊPES SUCRÉES ───────── */
      {
        title: 'Crêpes Sucrées - Sweet Crepes',
        items: [
          { name: 'Crêpe Classique', price: '15.000 DT', description: 'Nutella ou Lotus ou Pistache ou Oreo', badges: ['Best Seller'] },
          { name: 'Nutella & Banane', price: '17.000 DT', description: 'Nutella crepe with fresh banana slices', badges: ['Best Seller'] },
          { name: 'Nutella & Fruits Secs', price: '18.000 DT', description: 'Nutella crepe with mixed dried fruits & nuts' },
          { name: 'Nutella Choco Brownies', price: '18.000 DT', description: 'Nutella crepe with chocolate brownies' },
          { name: 'Nutella & Banane & Fruits Secs', price: '19.000 DT', description: 'Ultimate combo crepe' },
          { name: 'Sun Street', price: '22.000 DT', description: 'Miel, Fruits Secs, Ice Cream, Spéculoos ou Oreo', badges: ['Best Seller', 'New'] },
          { name: 'Pancake Sun Street', price: '22.000 DT', description: 'Nutella, Banane, Fruits Secs, Ice Crème, Fruits Séchés', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── CRÊPES SALÉES ───────── */
      {
        title: 'Crêpes Salées - Salty Crepes',
        items: [
          { name: 'Jambon', price: '13.500 DT', description: 'Ham savory crepe' },
          { name: 'Thon', price: '15.000 DT', description: 'Tuna savory crepe' },
          { name: 'Alfredo', price: '17.000 DT', description: 'Alfredo creamy chicken crepe' },
          { name: 'Sun Street', price: '18.000 DT', description: 'Thon, Jambon, Œuf, Champignons', badges: ['Best Seller'] },
        ],
      },

      /* ───────── CRÊPES FOURRÉES ───────── */
      {
        title: 'Crêpes Fourrées - Filled Crepes',
        items: [
          { name: 'Poulet Champignons', price: '18.000 DT', description: 'Chicken & Fungi filled crepe', badges: ['Best Seller'] },
          { name: 'Viande Hachée', price: '20.000 DT', description: 'Minced Meat filled crepe' },
          { name: 'Chevrette', price: '23.000 DT', description: 'Shrimps filled crepe', badges: ['New'] },
        ],
      },

      /* ───────── GAUFRES & BUBBLES ───────── */
      {
        title: 'Gaufres & Bubbles Sucrées / Sweet Bubbles & Waffles',
        items: [
          { name: 'Gaufre Classique', price: '15.500 DT', description: 'Nutella ou Lotus ou Oreo ou Pistache', badges: ['Best Seller'] },
          { name: 'Nutella Banane', price: '17.500 DT', description: 'Waffle with Nutella & fresh banana slices' },
          { name: 'Nutella Fruits Secs', price: '18.500 DT', description: 'Waffle with Nutella & mixed dried fruits' },
          { name: 'Nutella Banane Fruits Secs', price: '19.500 DT', description: 'Ultimate combo waffle' },
          { name: 'Sun Street', price: '22.000 DT', description: 'Nutella, Banane, Fruits Secs, Ice Cream, Oreo ou Spéculoos', badges: ['Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🥩 8. LES VOLAILLES & VIANDES
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'meats',
    name: 'Volailles & Viandes',
    icon: <Beef className="w-4 h-4" />,
    subsections: [

      /* ───────── LES VOLAILLES ───────── */
      {
        title: 'Les Volailles - Poultry',
        items: [
          { name: 'Poulet Grillé', price: '25.000 DT', description: 'Herb-marinated grilled chicken', badges: ['Best Seller'] },
          { name: 'Poulet Désossée', price: '25.000 DT', description: 'Boneless grilled chicken' },
          { name: 'Poulet Pané', price: '25.000 DT', description: 'Breaded fried chicken with crispy crust' },
          { name: 'Poulet Émincée', price: '25.000 DT', description: 'Thinly sliced chicken in savory sauce' },
          { name: 'Cordon Bleu', price: '27.000 DT', description: 'Chicken stuffed with ham & cheese, breaded & fried', badges: ['Best Seller'] },
          { name: 'Brochettes de Poulet', price: '28.000 DT', description: 'Grilled chicken skewers' },
          { name: 'Brochettes Royale', price: '26.000 DT', description: 'Royal mixed chicken skewers' },
          { name: 'Poulet Farcie Ricotta Épinards', price: '26.000 DT', description: 'Chicken stuffed with ricotta & spinach', badges: ['New'] },
          { name: 'Poulet à la Crème', price: '28.000 DT', description: 'Parmesan ou Rockfort ou Champignons ou Citron', badges: ['Best Seller'] },
        ],
      },

      /* ───────── LES VIANDES ───────── */
      {
        title: 'Les Viandes - Meat',
        items: [
          { name: 'Émincé de Boeuf Thaï', price: '38.000 DT', description: 'Thai style sliced beef', badges: ['Spicy', 'New'] },
          { name: 'Faux-Filet de Boeuf', price: '38.000 DT', description: 'Sirloin beef steak — 400g', badges: ['Best Seller'] },
          { name: 'Filet de Boeuf', price: '41.000 DT', description: 'Premium beef filet mignon' },
          { name: 'Grillade Mixte', price: '49.000 DT', description: 'Mixed grill platter with various meats', badges: ['Best Seller'] },
          { name: 'Côte à l\'OS', price: '59.000 DT', description: 'Bone-in ribeye steak — 450g', badges: ['Best Seller'] },
          { name: 'Souris d\'Agneaux', price: '69.000 DT', description: 'Slow-cooked lamb shank — 500g', badges: ['New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🐟 9. LES POISSONS - FISH
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'fish',
    name: 'Poissons & Fruits de Mer',
    icon: <Fish className="w-4 h-4" />,
    subsections: [
      {
        title: 'Les Poissons - Fish',
        items: [
          { name: 'Poissons Grillée', price: '28.000 DT', description: 'Loup ou Daurade ou Ghrab — grilled fresh fish', badges: ['Best Seller'] },
          { name: 'Crevettes à la crème', price: '35.000 DT', description: 'Shrimps with cream sauce' },
          { name: 'Mixtes de Fruits de Mer Sautés à l\'ail', price: '55.000 DT', description: 'Mixed seafood sautéed with garlic', badges: ['Best Seller'] },
          { name: 'Mixtes Fruits de Mer grillés (2 Pax)', price: '120.000 DT', description: 'Loup ou Dorade, Ghrab, Rouget, Crevettes, Moules, Sèche, Poulpe — grilled seafood platter for 2', badges: ['Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     🍨 10. DESSERTS
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'desserts',
    name: 'Desserts',
    icon: <IceCreamCone className="w-4 h-4" />,
    subsections: [

      /* ───────── DESSERT ───────── */
      {
        title: 'Dessert',
        items: [
          { name: 'Viennoiserie', price: '2.500 DT', description: 'Fresh French pastry' },
          { name: 'Brownies', price: '4.300 DT', description: 'Rich chocolate brownies' },
          { name: 'Fondant Pistache', price: '4.500 DT', description: 'Warm pistachio fondant with molten center', badges: ['New'] },
          { name: 'Tiramisu Nutella Spéculoos', price: '5.200 DT', description: 'Fusion tiramisu with Nutella & Biscoff', badges: ['Best Seller'] },
          { name: 'Boule de Tiramisu', price: '5.800 DT', description: 'Ball of creamy tiramisu' },
          { name: 'Cheesecake', price: '5.800 DT', description: 'Pistache ou Kinder ou Framboise ou Nutella Caramel', badges: ['Best Seller'] },
          { name: 'Cheesecake San Sebastian', price: '7.000 DT', description: 'Nutella ou Spéculoos — Basque-style burnt cheesecake', badges: ['Best Seller', 'New'] },
        ],
      },

      /* ───────── NOS DOUCEURS ───────── */
      {
        title: 'Nos Douceurs',
        items: [
          { name: 'Viennoiserie', price: '2.500 DT', description: 'Fresh French pastry' },
          { name: 'Brownies', price: '10.500 DT', description: 'Large indulgent chocolate brownies plate' },
          { name: 'Fondant Pistache', price: '11.000 DT', description: 'Warm pistachio fondant — dessert plate', badges: ['New'] },
          { name: 'Tiramisu Nutella Spéculoos', price: '12.500 DT', description: 'Fusion tiramisu — full portion', badges: ['Best Seller'] },
          { name: 'Boule de Tiramisu', price: '13.000 DT', description: 'Large creamy tiramisu ball' },
          { name: 'Cheesecake', price: '16.000 DT', description: 'Premium cheesecake portion', badges: ['Best Seller'] },
          { name: 'Cheesecake San Sebastian', price: '14.000 DT', description: 'Basque-style burnt cheesecake', badges: ['New'] },
        ],
      },

      /* ───────── ICE CREAM ───────── */
      {
        title: 'Ice Cream',
        items: [
          { name: 'Duo', price: '9.000 DT', description: '2 Boules aux Choix', badges: ['Veg'] },
          { name: 'Trio', price: '12.000 DT', description: '3 Boules aux Choix', badges: ['Veg'] },
          { name: 'Sorbet Citron', price: '12.000 DT', description: '3 Boules aux Choix — lemon sorbet', badges: ['Veg'] },
          { name: 'Banane Slipt', price: '16.000 DT', description: '3 Boules aux Choix, Banane', badges: ['Best Seller'] },
          { name: 'SunStreet', price: '19.000 DT', description: 'Glace Roulé: 4 Rolls - Fruits Saison - Garniture: Nutella, Fruits Secs, Snickers, Twix', badges: ['Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     💨 11. CHICHA
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'chicha',
    name: 'Chicha',
    icon: <Wine className="w-4 h-4" />,
    subsections: [
      {
        title: 'Chicha',
        items: [
          { name: 'Chicha Parfumée au choix', price: '15.000 DT', description: 'Menthe, Raisin, Pomme, Raisin Menthe', badges: ['Best Seller'] },
          { name: 'Chicha Adalya', price: '15.000 DT', description: 'Love / Sheik Money / Mia More', badges: ['Best Seller'] },
          { name: 'Chicha Sun Street glacée', price: '25.000 DT', description: 'Thé, Mini Mojito, Assiette de Fruits', badges: ['Best Seller', 'New'] },
        ],
      },
    ],
  },

  /* ══════════════════════════════════════════════════════════════
     ➕ 12. SUPPLÉMENTS
     ══════════════════════════════════════════════════════════════ */
  {
    id: 'supplements',
    name: 'Suppléments',
    icon: <Plus className="w-4 h-4" />,
    subsections: [
      {
        title: 'Les Suppléments (Extras)',
        items: [
          { name: 'Arôme', price: '3.000 DT', description: 'Choice of aroma / flavor syrup' },
          { name: 'Nutella', price: '4.000 DT', description: 'Extra Nutella spread' },
          { name: 'Boule de glace', price: '4.500 DT', description: 'Ball of Ice Cream — choice of flavor' },
          { name: 'Cake Nature', price: '4.500 DT', description: 'Plain cake slice' },
          { name: 'Amande', price: '6.000 DT', description: 'Extra almonds' },
          { name: 'Pignons', price: '6.000 DT', description: 'Extra pine kernels' },
          { name: 'Fruits Secs', price: '6.000 DT', description: 'Selection of dried fruits' },
          { name: 'Plat Frites', price: '8.000 DT', description: 'Side plate of golden fries' },
          { name: 'Œuf', price: '1.000 DT', description: 'Extra egg' },
          { name: 'Parmesan', price: '5.000 DT', description: 'Extra parmesan cheese' },
          { name: 'Gruyère', price: '4.000 DT', description: 'Extra gruyère cheese' },
        ],
      },
    ],
  },
];

/* ─────────────────── BADGE COMPONENT ─────────────────── */
function BadgeTag({ badge }: { badge: Badge }) {
  const styles: Record<Badge, string> = {
    'Best Seller': 'bg-gold/15 text-gold-dark border-gold/30',
    'New': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Veg': 'bg-teal-50 text-teal-700 border-teal-200',
    'Spicy': 'bg-coral/10 text-coral border-coral/30',
  };
  const icons: Record<Badge, string> = {
    'Best Seller': '⭐',
    'New': '✨',
    'Veg': '🌿',
    'Spicy': '🌶️',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${styles[badge]}`}>
      <span className="text-xs">{icons[badge]}</span>
      {badge}
    </span>
  );
}

/* ─────────────────── MAIN COMPONENT ─────────────────── */
export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const tabs = [
    { id: 'all', name: t('menu.all'), emoji: '🍽️' },
    ...menuData.map((c) => ({ id: c.id, name: c.name, emoji: '' })),
  ];

  /* ── Search + Tab Filtering ── */
  const filteredData = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let categories = activeTab === 'all' ? menuData : menuData.filter((c) => c.id === activeTab);

    if (!q) return categories;

    return categories
      .map((cat) => ({
        ...cat,
        subsections: cat.subsections
          .map((sub) => ({
            ...sub,
            items: sub.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                item.price.toLowerCase().includes(q) ||
                item.badges?.some((b) => b.toLowerCase().includes(q))
            ),
          }))
          .filter((sub) => sub.items.length > 0),
      }))
      .filter((cat) => cat.subsections.length > 0);
  }, [activeTab, searchQuery]);

  const totalItems = filteredData.reduce(
    (acc, cat) => acc + cat.subsections.reduce((a, sub) => a + sub.items.length, 0), 0
  );

  return (
    <section id="menu" ref={sectionRef} className="py-20 md:py-28 bg-warm relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-royal/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Section Header ── */}
        <div className={`text-center mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-dancing text-coral text-2xl">{t('menu.subtitle')}</span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mt-2 mb-3">
            {t('menu.title')}
          </h2>
          <div className="section-divider mb-4" />
          <p className="text-navy/50 max-w-xl mx-auto text-sm">
            {t('menu.description')}
          </p>
        </div>

        {/* ── Search Bar ── */}
        <div className={`max-w-md mx-auto mb-8 transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-royal/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('menu.searchPlaceholder')}
              className="w-full pl-11 pr-10 py-3 bg-white border border-royal/15 rounded-full text-sm text-navy placeholder:text-navy/30 focus:outline-none focus:border-bright focus:ring-2 focus:ring-bright/15 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-navy/10 hover:bg-coral/20 flex items-center justify-center transition-colors"
              >
                <X className="w-3 h-3 text-navy/60" />
              </button>
            )}
          </div>
        </div>

        {/* ── Category Tabs ── */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {tabs.map((tab) => {
            const cat = menuData.find((c) => c.id === tab.id);
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSearchQuery(''); }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-royal to-bright text-white shadow-lg shadow-royal/25 scale-105'
                    : 'bg-white text-navy/55 hover:bg-royal/5 hover:text-royal border border-royal/10 shadow-sm'
                }`}
              >
                {tab.id === 'all' ? (
                  <span className="text-base">{tab.emoji}</span>
                ) : cat ? (
                  <span className={isActive ? 'text-gold-light' : 'text-royal/60'}>{cat.icon}</span>
                ) : null}
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* ── Menu Content ── */}
        {filteredData.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto bg-royal/10 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-royal/30" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-navy/70 mb-2">
              {t('menu.noItems')}
            </h3>
            <p className="text-navy/40 text-sm mb-4">
              {t('menu.noItemsDesc')} "<span className="text-coral font-medium">{searchQuery}</span>"
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveTab('all'); }}
              className="px-5 py-2.5 bg-gradient-to-r from-royal to-bright text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-royal/25 transition-all"
            >
              {t('menu.viewFullMenu')}
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredData.map((category) => (
              <div key={category.id}>
                {/* Category Header (shown in "All" view) */}
                {activeTab === 'all' && (
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal/10 to-bright/10 flex items-center justify-center text-royal">
                      {category.icon}
                    </div>
                    <h3 className="font-playfair text-2xl font-bold text-navy">
                      {category.name}
                    </h3>
                    <div className="flex-grow h-px bg-gradient-to-r from-royal/15 to-transparent" />
                    <span className="text-xs text-navy/30 font-medium bg-royal/5 px-3 py-1 rounded-full">
                      {category.subsections.reduce((a, s) => a + s.items.length, 0)} items
                    </span>
                  </div>
                )}

                {/* Subsections */}
                <div className="space-y-8">
                  {category.subsections.map((sub) => (
                    <div key={sub.title}>
                      {/* Subsection Title */}
                      <div className="flex items-center gap-2 mb-4 pl-1">
                        <ChevronRight className="w-4 h-4 text-coral" />
                        <h4 className="font-playfair text-lg font-semibold text-navy/75">
                          {sub.title}
                        </h4>
                        <div className="flex-grow h-px bg-coral/10 ml-2" />
                      </div>

                      {/* Items Grid */}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {sub.items.map((item) => (
                          <div
                            key={item.name}
                            className="group bg-white rounded-xl p-4 border border-royal/6 hover:border-gold/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-royal/8 transition-all duration-300 cursor-default"
                          >
                            {/* Name + Price */}
                            <div className="flex items-start justify-between gap-3 mb-1.5">
                              <h5 className="font-semibold text-navy text-sm leading-tight group-hover:text-royal transition-colors">
                                {item.name}
                              </h5>
                              <span className="text-gold font-bold text-sm whitespace-nowrap flex-shrink-0">
                                {item.price}
                              </span>
                            </div>

                            {/* Description */}
                            <p className="text-navy/40 text-xs leading-relaxed mb-2.5">
                              {item.description}
                            </p>

                            {/* Badges */}
                            {item.badges && item.badges.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {item.badges.map((badge) => (
                                  <BadgeTag key={badge} badge={badge} />
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Footer: Item Count + Instagram CTA ── */}
        {filteredData.length > 0 && (
          <div className={`mt-12 flex flex-col items-center gap-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-navy/25 text-xs font-medium">
              {t('menu.showing')} {totalItems} {totalItems !== 1 ? t('menu.items') : t('menu.item')}{searchQuery ? ` ${t('menu.matching')} "${searchQuery}"` : ''}
            </p>
            <a
              href="https://www.instagram.com/sunstreetcoffeeresto/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-royal text-royal font-semibold rounded-full hover:bg-royal hover:text-white transition-all duration-300 text-sm"
            >
              {t('menu.seeMoreIG')}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}