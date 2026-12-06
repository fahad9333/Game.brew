export const IMAGES = {
    logo: "/assets/images/logo.jpeg",
    pc: "/assets/images/pc.jpeg",
    racing: "/assets/images/racing.jpeg",
    ps5: "/assets/images/ps5.jpeg",
    pool: "/assets/images/pool.jpeg",
    ps5Rooms: "/assets/images/ps5-rooms.jpeg",
    skullPc: "/assets/images/skull-pc.jpeg",
    gta6: "/assets/images/gta6.jpg",
};

export const SERVICE_IMAGES = {
    pc: IMAGES.ps5,
    ps5: IMAGES.pc,
    racing: IMAGES.racing,
    pool: IMAGES.pool,
};

export const DEFAULT_SERVICES = [
    {
        id: "pc",
        name: "PC Gaming",
        tagline: "High-end rigs. Zero lag.",
        price_per_hour: 90,
        price_label: "₹90/hour",
        resource_count: 14,
        icon: "monitor",
        description: "14 high-performance gaming PCs with RTX 5060 GPUs, mechanical keyboards, and 200Hz displays.",
    },
    {
        id: "ps5",
        name: "PS5 Private Rooms",
        tagline: "Private cinematic gaming.",
        price_per_hour: 150,
        extra_fee: 50,
        price_label: "₹150/hour + ₹50 controller",
        resource_count: 4,
        icon: "gamepad-2",
        description: "4 private PS5 rooms with 4K TVs, Comfortable sofa's, and full surround sound.",
    },
    {
        id: "racing",
        name: "Sim Racing",
        tagline: "Full-motion racing rigs.",
        price_per_hour: 200,
        price_half_hour: 120,
        price_label: "₹200/hour · ₹120/30min",
        resource_count: 2,
        icon: "car",
        description: "2 pro-grade racing simulators with force-feedback wheels, pedals and curved displays.",
    },
    {
        id: "pool",
        name: "Pool Tables",
        tagline: "American-style 8-ball.",
        price_per_hour: 200,
        price_half_hour: 120,
        price_label: "₹200/hour · ₹120/30min",
        resource_count: 2,
        icon: "circle-dot",
        description: "2 American pool tables with premium cues and chalk under moody warm-white lighting.",
    },
];

export const TESTIMONIALS = [
    {
        name: "Silent Wolf",
        role: "Google Review",
        text: "Amazing experience I’ve been to the gaming zone a few times since it started and let me tell u the vibes are perfecttt as soon as u enter u get a gaming vibe pool tables private ps5 gaming zones car simulator and especially the pc zone let me tell u the pc area is soo well set up the lights the vibes that u don’t know how the time passes would definitely recommend to anyone who wants to get the best first experience in a gaming zone",
        rating: 5,
    },
    {
        name: "Shradha Panalkar",
        role: "Google Review",
        text: "Great place to visit with friends, perfect for anyone who loves cafe vibes and gaming all in one spot, the setup is crazy and the cozy ambiance makes it even better.",
        rating: 5,
    },
    {
        name: "Ishan Poal",
        role: "Google Review",
        text: "Excellent arrangements, best ps5 games , good experience",
        rating: 5,
    },
    {
        name: "Vansh Kapurani",
        role: "Google Review",
        text: "Best place to visit with friends. Good atmosphere and vibe. No competition 🫡",
        rating: 5,
    },
    {
        name: "Suraaj Vhatkar",
        role: "Google Review",
        text: "Great place to visit with your friends. Highly Recommended.",
        rating: 5,
    },
    {
        name: "Swayam Patil",
        role: "Google Review",
        text: "Best gaming cafe in belgaum",
        rating: 5,
    },
];

export const FEATURES = [
    { title: "14 Gaming PCs", desc: "RTX GPUs, 200Hz panels, mechanical keys.", icon: "monitor" },
    { title: "4 PS5 Rooms", desc: "Private, soundproofed, 4K TVs.", icon: "gamepad-2" },
    { title: "2 Sim Racers", desc: "Full-motion force feedback rigs.", icon: "car" },
    { title: "2 Pool Tables", desc: "American 8-ball under moody neon.", icon: "circle-dot" },
    { title: "Café & Drinks", desc: "Energy fuel to keep you in the game.", icon: "coffee" },
    { title: "Full Café Events", desc: "Book the whole place for parties.", icon: "party-popper" },
];

export const GAMES_MENU = {
    pc: [
        { name: "Valorant", image: "/assets/images/games/PC games/Valorant.jpg" },
        { name: "CS 2", image: "/assets/images/games/PC games/CS 2.jpg" },
        { name: "CS Source", image: "/assets/images/games/PC games/CS Source.jpg" },
        { name: "Call of Duty MW 4", image: "/assets/images/games/PC games/Call of Duty MW 4.jpeg" },
        { name: "GTA 5", image: "/assets/images/games/PC games/GTA 5.jpg" },
        { name: "Dota 2", image: "/assets/images/games/PC games/Dota 2.jpg" },
        { name: "PUBG PC", image: "/assets/images/games/PC games/PUBG PC.jpg" },
    ],
    ps5: [
        { name: "FC 26", image: "/assets/images/games/PS5/FC 26.jpg" },
        { name: "FC 27", image: "/assets/images/games/PS5/FC 27.jpg" },
        { name: "WWE 26", image: "/assets/images/games/PS5/WWE 26.jpeg" },
        { name: "Tekken 8", image: "/assets/images/games/PS5/Tekken 8.jpg" },
        { name: "Mortal Kombat 11", image: "/assets/images/games/PS5/Mortal Kombat 11.jpg" },
        { name: "GTA 6", image: "/assets/images/games/PS5/GTA 6.jpg" },
        { name: "Spider-Man 2", image: "/assets/images/games/PS5/Spider-Man 2.jpg" },
        { name: "Ghost of Yotei", image: "/assets/images/games/PS5/Ghost of Yotei.jpg" },
        { name: "Split Fiction", image: "/assets/images/games/PS5/Split Fiction.jpg" },
        { name: "Sonic Racing", image: "/assets/images/games/PS5/Sonic Racing.jpg" },
    ],
    racing: [
        { name: "Forza Horizon 5", image: "/assets/images/games/SIM Racing/Forza Horizon 5.jpg" },
        { name: "Gran Turismo 7", image: "/assets/images/games/SIM Racing/Gran Turismo 7.jpg" },
        { name: "Need for Speed Unbound", image: "/assets/images/games/SIM Racing/Need for Speed Unbound.jpg" },
        { name: "F1 26", image: "/assets/images/games/SIM Racing/F1 26.jpg" },
    ],
    cafe: [
        { name: "Monster & Redbull", image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&q=80&w=500" },
        { name: "Cold Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500" },
        { name: "Momos", image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&q=80&w=500" },
        { name: "Maggi", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=500" },
        { name: "Fries & many more", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=500" },
        { name: "Cold Milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=500" },
    ],
    pool: [
        { name: "2 American V-leg Pool Tables", image: "https://images.unsplash.com/photo-1596700813958-fce07de3fc3c?auto=format&fit=crop&q=80&w=500" },
    ]
};

export const CAFE_MENU = [
    {
        category: "Cold Beverages",
        icon: "cup-soda",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Classic Cold Coffee", price: 90 },
            { name: "Chocolate Shake", price: 90 },
            { name: "Oreo Shake", price: 90 },
            { name: "Strawberry Shake", price: 90 },
            { name: "Classic Mojito", price: 90 },
            { name: "Blue Lagoon", price: 90 },
        ],
    },
    {
        category: "Quick Bites",
        icon: "flame",
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Classic Fries", price: 100 },
            { name: "Peri Peri Fries", price: 120 },
            { name: "Cheese Loaded Fries", price: 140 },
            { name: "Cheese Corn Nuggets", price: 130 },
            { name: "Chicken Nuggets", price: 150 },
            { name: "Chicken Popcorn", price: 150 },
        ],
    },
    {
        category: "Momos",
        icon: "utensils",
        image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Veg Momo", price: 140 },
            { name: "Veg Kurkure Momo", price: 150 },
            { name: "Chicken Momo", price: 140 },
            { name: "Chicken Kurkure Momo", price: 150 },
        ],
    },
    {
        category: "Burger",
        icon: "sandwich",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Veg Burger", price: 100 },
            { name: "Veg Cheese Burger", price: 120 },
            { name: "Chicken Burger", price: 120 },
            { name: "Chicken Cheese Burger", price: 140 },
        ],
    },
    {
        category: "Sandwich",
        icon: "sandwich",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Veg Sandwich", price: 80 },
            { name: "Veg Cheese Sandwich", price: 90 },
            { name: "Chicken Sandwich", price: 120 },
            { name: "Chicken Cheese Sandwich", price: 130 },
        ],
    },
    {
        category: "Maggie",
        icon: "soup",
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Classic Maggie", price: 70 },
            { name: "Cheese Maggie", price: 80 },
            { name: "Masala Maggie", price: 90 },
            { name: "Cheese Masala Maggie", price: 100 },
            { name: "Chicken Cheese Maggie", price: 120 },
        ],
    },
    {
        category: "Hot Beverages",
        icon: "coffee",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600",
        items: [
            { name: "Tea", price: 30 },
            { name: "Coffee", price: 40 },
            { name: "Hot Chocolate", price: 50 },
        ],
    },
];
