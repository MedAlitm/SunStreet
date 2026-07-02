export type Lang = 'en' | 'fr';

const translations = {
  /* ═══════════════════ NAVBAR ═══════════════════ */
  nav: {
    home: { en: 'Home', fr: 'Accueil' },
    about: { en: 'About', fr: 'À propos' },
    menu: { en: 'Menu', fr: 'Menu' },
    gallery: { en: 'Gallery', fr: 'Galerie' },
    reviews: { en: 'Reviews', fr: 'Avis' },
    contact: { en: 'Contact', fr: 'Contact' },
    reserve: { en: 'Reserve a Table', fr: 'Réserver une table' },
    followUs: { en: 'Follow us', fr: 'Suivez-nous' },
  },

  /* ═══════════════════ HERO ═══════════════════ */
  hero: {
    welcome: { en: 'Welcome to', fr: 'Bienvenue à' },
    subtitle: {
      en: 'Where every cup tells a story and every dish is a masterpiece. Experience the perfect blend of artisan coffee, gourmet cuisine, and warm hospitality.',
      fr: 'Où chaque tasse raconte une histoire et chaque plat est un chef-d\'œuvre. Découvrez le mélange parfait de café artisanal, cuisine gastronomique et hospitalité chaleureuse.',
    },
    hours: { en: 'Open Daily 08:00 – 00:00', fr: 'Ouvert tous les jours 08:00 – 00:00' },
    exploreMenu: { en: 'Explore Our Menu', fr: 'Découvrir le Menu' },
    bookTable: { en: 'Book a Table', fr: 'Réserver une table' },
    scroll: { en: 'Scroll', fr: 'Défiler' },
  },

  /* ═══════════════════ ABOUT ═══════════════════ */
  about: {
    subtitle: { en: 'Our Story', fr: 'Notre Histoire' },
    title: { en: 'About SunStreet', fr: 'À propos de SunStreet' },
    heading: {
      en: 'A Place Where Coffee Meets',
      fr: 'Un lieu où le café rencontre',
    },
    headingAccent: { en: ' Culinary Art', fr: ' l\'Art Culinaire' },
    p1: {
      en: 'Born from a passion for exceptional coffee and unforgettable dining experiences, SunStreet Café & Resto has been a beloved gathering place since its inception. Our story began with a simple dream — to create a space where every visitor feels like family, where every sip of coffee brings warmth, and every meal sparks joy.',
      fr: 'Né d\'une passion pour le café exceptionnel et les expériences culinaires inoubliables, SunStreet Café & Resto est un lieu de rassemblement apprécié depuis sa création. Notre histoire a commencé avec un rêve simple — créer un espace où chaque visiteur se sent en famille, où chaque gorgée de café apporte de la chaleur, et chaque repas suscite de la joie.',
    },
    p2: {
      en: 'We source our coffee beans from the world\'s finest regions, roast them to perfection, and pair them with dishes crafted from locally-sourced, fresh ingredients. Our chefs blend traditional recipes with modern creativity, delivering a menu that surprises and delights with every visit.',
      fr: 'Nous sélectionnons nos grains de café des meilleures régions du monde, les torréfions à la perfection et les associons à des plats élaborés à partir d\'ingrédients frais et locaux. Nos chefs mélangent recettes traditionnelles et créativité moderne, offrant un menu qui surprend et ravit à chaque visite.',
    },
    features: {
      artisanCoffee: { en: 'Artisan Coffee', fr: 'Café Artisanal' },
      freshIngredients: { en: 'Fresh Ingredients', fr: 'Ingrédients Frais' },
      cozyAtmosphere: { en: 'Cozy Atmosphere', fr: 'Ambiance Chaleureuse' },
      friendlyStaff: { en: 'Friendly Staff', fr: 'Personnel Aimable' },
    },
    followJourney: { en: 'Follow Our Journey', fr: 'Suivez Notre Parcours' },
    coffeeVarieties: { en: 'Coffee Varieties', fr: 'Variétés de Café' },
    happyCustomers: { en: 'Happy Customers', fr: 'Clients Satisfaits' },
    yearsExcellence: { en: 'Years of Excellence', fr: 'Ans d\'Excellence' },
    madeWithLove: { en: 'Made with Love', fr: 'Fait avec Amour' },
    yearsServing: { en: 'Years serving happiness', fr: 'Années de bonheur servi' },
  },

  /* ═══════════════════ MENU ═══════════════════ */
  menu: {
    subtitle: { en: 'Delicious Choices', fr: 'Délicieux Choix' },
    title: { en: 'Our Menu', fr: 'Notre Menu' },
    description: {
      en: 'Crafted with passion using the freshest ingredients. Every dish tells a story of tradition, innovation & love.',
      fr: 'Élaboré avec passion en utilisant les ingrédients les plus frais. Chaque plat raconte une histoire de tradition, d\'innovation et d\'amour.',
    },
    searchPlaceholder: { en: 'Search by name, description or badge...', fr: 'Rechercher par nom, description ou badge...' },
    all: { en: 'All', fr: 'Tout' },
    noItems: { en: 'No items found', fr: 'Aucun article trouvé' },
    noItemsDesc: { en: 'We couldn\'t find any menu items matching', fr: 'Nous n\'avons trouvé aucun article correspondant à' },
    viewFullMenu: { en: 'View Full Menu', fr: 'Voir le Menu Complet' },
    items: { en: 'items', fr: 'articles' },
    showing: { en: 'Showing', fr: 'Affichage de' },
    item: { en: 'item', fr: 'article' },
    matching: { en: 'matching', fr: 'correspondant à' },
    seeMoreIG: { en: 'See More on Instagram', fr: 'Voir plus sur Instagram' },
  },

  /* ═══════════════════ SPECIAL OFFER ═══════════════════ */
  special: {
    dailySpecial: { en: 'Daily Special', fr: 'Spécial du Jour' },
    title: { en: 'Day Special Dish', fr: 'Plat Spécial du Jour' },
    time: { en: '1 PM – 4 PM', fr: '13h – 16h' },
    description: {
      en: 'Every day from 13:00 to 16:00, discover our',
      fr: 'Chaque jour de 13h à 16h, découvrez notre',
    },
    descriptionHighlight: {
      en: 'Tunisian specialty of the day',
      fr: 'spécialité tunisienne du jour',
    },
    descriptionEnd: {
      en: ' authentic recipes prepared with love, bringing the rich flavors of Tunisia straight to your table.',
      fr: ' des recettes authentiques préparées avec amour, apportant les riches saveurs de la Tunisie directement à votre table.',
    },
    viewMenu: { en: 'View Menu', fr: 'Voir le Menu' },
    reserveNow: { en: 'Reserve Now', fr: 'Réserver' },
  },

  /* ═══════════════════ GALLERY ═══════════════════ */
  gallery: {
    subtitle: { en: 'Visual Journey', fr: 'Voyage Visuel' },
    title: { en: 'Our Gallery', fr: 'Notre Galerie' },
    description: {
      en: 'A glimpse into the SunStreet experience — from our carefully crafted dishes to the warm ambiance that makes every visit special.',
      fr: 'Un aperçu de l\'expérience SunStreet — de nos plats soigneusement élaborés à l\'ambiance chaleureuse qui rend chaque visite spéciale.',
    },
    follow: { en: 'Follow @sunstreetcoffeeresto', fr: 'Suivre @sunstreetcoffeeresto' },
  },

  /* ═══════════════════ REVIEWS ═══════════════════ */
  reviews: {
    subtitle: { en: 'Testimonials', fr: 'Témoignages' },
    title: { en: 'What Our Guests Say', fr: 'Ce que disent nos clients' },
    description: {
      en: "Don't just take our word for it hear from our happy customers who keep coming back",
      fr: 'Ne nous croyez pas sur parole écoutez nos clients satisfaits qui reviennent sans cesse',
    },
    basedOn: { en: 'based on 500+ reviews', fr: 'basé sur plus de 500 avis' },
  },

  /* ═══════════════════ CONTACT ═══════════════════ */
  contact: {
    subtitle: { en: 'Get in Touch', fr: 'Contactez-nous' },
    title: { en: 'Contact & Reservations', fr: 'Contact & Réservations' },
    description: {
      en: "We'd love to hear from you! Make a reservation or simply reach out with any questions.",
      fr: 'Nous serions ravis de vous entendre ! Faites une réservation ou contactez-nous pour toute question.',
    },
    visitUs: { en: 'Visit Us', fr: 'Visitez-nous' },
    callUs: { en: 'Call Us', fr: 'Appelez-nous' },
    openingHours: { en: 'Opening Hours', fr: 'Horaires d\'ouverture' },
    emailUs: { en: 'Email Us', fr: 'Envoyez-nous un email' },
    followUs: { en: 'Follow Us', fr: 'Suivez-nous' },
    getDirections: { en: 'Get Directions →', fr: 'Obtenir l\'itinéraire →' },
    makeReservation: { en: 'Make a Reservation', fr: 'Faire une Réservation' },
    reservationDesc: {
      en: "Book your table and we'll prepare an unforgettable experience for you.",
      fr: 'Réservez votre table et nous vous préparerons une expérience inoubliable.',
    },
    fullName: { en: 'Full Name', fr: 'Nom Complet' },
    phone: { en: 'Phone Number', fr: 'Numéro de téléphone' },
    email: { en: 'Email', fr: 'Email' },
    date: { en: 'Date', fr: 'Date' },
    time: { en: 'Time', fr: 'Heure' },
    guests: { en: 'Number of Guests', fr: 'Nombre de convives' },
    selectGuests: { en: 'Select guests', fr: 'Choisir le nombre' },
    guest: { en: 'Guest', fr: 'Convive' },
    guestsLabel: { en: 'Guests', fr: 'Convives' },
    specialRequests: { en: 'Special Requests', fr: 'Demandes spéciales' },
    specialRequestsPlaceholder: {
      en: 'Any dietary requirements, occasion, or preferences...',
      fr: 'Régime alimentaire, occasion ou préférences...',
    },
    reserveMyTable: { en: 'Reserve My Table', fr: 'Réserver Ma Table' },
    sending: { en: 'Sending Reservation...', fr: 'Envoi de la réservation...' },
    confirmed: { en: 'Reservation Confirmed!', fr: 'Réservation Confirmée !' },
    confirmedDesc: {
      en: "We'll contact you shortly to confirm the details.",
      fr: 'Nous vous contacterons sous peu pour confirmer les détails.',
    },
    errorTitle: { en: 'Oops! Something went wrong', fr: 'Oups ! Quelque chose s\'est mal passé' },
    tryAgain: { en: 'Try Again', fr: 'Réessayer' },
  },

  /* ═══════════════════ FOOTER ═══════════════════ */
  footer: {
    description: {
      en: 'Where every cup tells a story and every dish is crafted with love. Your neighborhood café-restaurant for all occasions.',
      fr: 'Où chaque tasse raconte une histoire et chaque plat est préparé avec amour. Votre café-restaurant de quartier pour toutes les occasions.',
    },
    quickLinks: { en: 'Quick Links', fr: 'Liens Rapides' },
    ourMenu: { en: 'Our Menu', fr: 'Notre Menu' },
    contactTitle: { en: 'Contact', fr: 'Contact' },
    address: { en: 'Address', fr: 'Adresse' },
    phoneLabel: { en: 'Phone', fr: 'Téléphone' },
    emailLabel: { en: 'Email', fr: 'Email' },
    hoursLabel: { en: 'Hours', fr: 'Horaires' },
    newsletter: { en: 'Subscribe to our Newsletter', fr: 'Abonnez-vous à notre Newsletter' },
    newsletterDesc: {
      en: 'Get updates on new menu items, events & offers',
      fr: 'Recevez les nouveautés, événements et offres',
    },
    enterEmail: { en: 'Enter your email', fr: 'Entrez votre email' },
    subscribe: { en: 'Subscribe', fr: 'S\'abonner' },
    madeWith: { en: 'Made with', fr: 'Fait avec' },
    privacy: { en: 'Privacy Policy', fr: 'Politique de confidentialité' },
    terms: { en: 'Terms of Service', fr: 'Conditions d\'utilisation' },
    sitemap: { en: 'Sitemap', fr: 'Plan du site' },
  },

  /* ═══════════════════ GALLERY IMAGE ALTS ═══════════════════ */
  galleryAlts: {
    interior: { en: 'Cozy café interior', fr: 'Intérieur chaleureux du café' },
    coffee: { en: 'Varity in breakfast', fr: 'La varité de petit-déjeuner' },
    pasta: { en: 'Gourmet pasta dish', fr: 'Plat de pâtes gastronomique' },
    steak: { en: 'Best Pizza quality', fr: 'Meilleur qalité de pizza' },
    dessert: { en: 'Unique dessert', fr: 'Dessert unique' },
    salad: { en: 'Fresh salad bowl', fr: 'Salade fraîche' },
    drinks: { en: 'Specialty drinks', fr: 'Boissons spécialisées' },
    ambiance: { en: 'Restaurant ambiance', fr: 'Ambiance du restaurant' },
  },

  /* ═══════════════════ WHATSAPP ═══════════════════ */
  whatsapp: {
    copied: { en: 'Number copied: 26 503 502', fr: 'Numéro copié : 26 503 502' },
  },
};

export default translations;
