export const translations = {
  en: {
    // Navigation
    home: "Home",
    addItem: "Add Item",
    messages: "Messages",
    profile: "Profile",

    // Landing Page
    appName: "Jaettavat",
    tagline: "Share More, Own Less.",
    howItWorks: "How It Works",
    search: "Search",
    searchDesc: "Find what you need from neighbors nearby",
    rent: "Rent",
    rentDesc: "Book items for days you need them",
    earn: "Earn",
    earnDesc: "Share your own items to make extra money",
    safeSecure: "Safe & Secure",
    trustedCommunity: "Trusted Community",
    trustedDesc: "All users are verified with ratings and reviews",
    damageProtection: "Damage Protection",
    damageDesc: "Items are protected up to €1,000 in case of damage",
    login: "Login",
    getStarted: "Get Started",

    // Auth
    loginToAccount: "Login to your account",
    createAccount: "Create a new account",
    register: "Register",
    fullName: "Full Name",
    email: "Email",
    emailOrPhone: "Email or Phone",
    phone: "Phone Number",
    password: "Password",
    createPassword: "Create Password",
    forgotPassword: "Forgot Password?",
    agreeToTerms: "I agree to the Terms of Service and Privacy Policy",

    // Home
    searchItems: "Search items to rent...",
    categories: "Categories",
    nearYou: "Near You",
    popularThisWeek: "Popular This Week",

    // Profile
    settings: "Settings",
    totalEarned: "Total Earned",
    itemsListed: "Items Listed",
    myItems: "My Items",
    myRentals: "My Rentals",
    available: "Available",
    rented: "Rented",
    active: "Active",
    completed: "Completed",

    // Settings
    account: "Account",
    editProfile: "Edit Profile",
    paymentMethods: "Payment Methods",
    notifications: "Notifications",
    appSettings: "App Settings",
    language: "Language",
    darkMode: "Dark Mode",
    support: "Support",
    helpCenter: "Help Center",
    contactUs: "Contact Us",
    termsPrivacy: "Terms & Privacy",
    logOut: "Log Out",

    // Add Item
    addNewItem: "Add New Item",
    itemPhotos: "Item Photos",
    clickToUpload: "Click to upload photos",
    maxPhotos: "Max 5 photos",
    itemDetails: "Item Details",
    title: "Title",
    category: "Category",
    pricePerDay: "Price per day (€)",
    description: "Description",
    submitListing: "Submit Listing",
  },
  fi: {
    // Navigation
    home: "Koti",
    addItem: "Lisää Tuote",
    messages: "Viestit",
    profile: "Profiili",

    // Landing Page
    appName: "Jaettavat",
    tagline: "Jaa Enemmän, Omista Vähemmän.",
    howItWorks: "Näin Se Toimii",
    search: "Etsi",
    searchDesc: "Löydä tarvitsemasi naapureiltasi",
    rent: "Vuokraa",
    rentDesc: "Varaa tuotteet tarvitsemiksesi päiviksi",
    earn: "Ansaitse",
    earnDesc: "Jaa omia tavaroitasi ja ansaitse lisärahaa",
    safeSecure: "Turvallinen & Varma",
    trustedCommunity: "Luotettu Yhteisö",
    trustedDesc: "Kaikki käyttäjät on vahvistettu arvioilla ja arvosteluilla",
    damageProtection: "Vahingonkorvaus",
    damageDesc: "Tuotteet on suojattu 1000€ asti vahingon varalta",
    login: "Kirjaudu",
    getStarted: "Aloita",

    // Auth
    loginToAccount: "Kirjaudu tilillesi",
    createAccount: "Luo uusi tili",
    register: "Rekisteröidy",
    fullName: "Koko Nimi",
    email: "Sähköposti",
    emailOrPhone: "Sähköposti tai Puhelin",
    phone: "Puhelinnumero",
    password: "Salasana",
    createPassword: "Luo Salasana",
    forgotPassword: "Unohditko Salasanan?",
    agreeToTerms: "Hyväksyn Käyttöehdot ja Tietosuojakäytännön",

    // Home
    searchItems: "Etsi vuokrattavia tuotteita...",
    categories: "Kategoriat",
    nearYou: "Läheltäsi",
    popularThisWeek: "Suosittua Tällä Viikolla",

    // Profile
    settings: "Asetukset",
    totalEarned: "Ansaittu Yhteensä",
    itemsListed: "Listattuja Tuotteita",
    myItems: "Omat Tuotteet",
    myRentals: "Omat Vuokraukset",
    available: "Saatavilla",
    rented: "Vuokrattu",
    active: "Aktiivinen",
    completed: "Valmis",

    // Settings
    account: "Tili",
    editProfile: "Muokkaa Profiilia",
    paymentMethods: "Maksutavat",
    notifications: "Ilmoitukset",
    appSettings: "Sovelluksen Asetukset",
    language: "Kieli",
    darkMode: "Tumma Tila",
    support: "Tuki",
    helpCenter: "Tukikeskus",
    contactUs: "Ota Yhteyttä",
    termsPrivacy: "Ehdot & Tietosuoja",
    logOut: "Kirjaudu Ulos",

    // Add Item
    addNewItem: "Lisää Uusi Tuote",
    itemPhotos: "Tuotteen Kuvat",
    clickToUpload: "Klikkaa ladataksesi kuvia",
    maxPhotos: "Maksimi 5 kuvaa",
    itemDetails: "Tuotteen Tiedot",
    title: "Otsikko",
    category: "Kategoria",
    pricePerDay: "Hinta per päivä (€)",
    description: "Kuvaus",
    submitListing: "Lähetä Listaus",
  },
}

export type Language = keyof typeof translations
export type TranslationKey = keyof typeof translations.en
