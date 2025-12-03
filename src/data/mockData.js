export const userHistory = [
    { id: 1, item: "Spicy Chicken Burger", restaurant: "Burger King", tags: ["Burger", "Spicy", "FastFood"], timestamp: "2023-10-25T19:00:00" },
    { id: 2, item: "Pepperoni Pizza", restaurant: "Pizza Hut", tags: ["Pizza", "Italian", "Cheesy"], timestamp: "2023-10-20T20:00:00" },
    { id: 3, item: "Butter Chicken", restaurant: "Spice Route", tags: ["Indian", "Curry", "Spicy"], timestamp: "2023-10-15T21:00:00" },
    { id: 4, item: "Spicy Tuna Roll", restaurant: "Sushi Place", tags: ["Sushi", "Japanese", "Spicy"], timestamp: "2023-10-10T13:00:00" },
];

export const restaurants = [
    {
        id: 101,
        name: "Burger King",
        menu: [
            { id: 'm1', name: "Whopper", tags: ["Burger", "Beef", "FastFood"], price: 1650, rating: 4.5, category: "Lunch", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80" },
            { id: 'm2', name: "Spicy Chicken Royale", tags: ["Burger", "Chicken", "Spicy"], price: 1950, rating: 4.2, category: "Dinner", image: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?w=500&q=80" },
        ]
    },
    {
        id: 102,
        name: "Pizza Hut",
        menu: [
            { id: 'm3', name: "Margherita", tags: ["Pizza", "Italian", "Veg"], price: 2499, rating: 4.7, category: "Dinner", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80" },
            { id: 'm4', name: "Pepperoni Feast", tags: ["Pizza", "Italian", "Meat"], price: 2999, rating: 4.8, category: "Dinner", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
        ]
    },
    {
        id: 103,
        name: "Spice Route",
        menu: [
            { id: 'm5', name: "Chicken Tikka Masala", tags: ["Indian", "Curry", "Spicy"], price: 3500, rating: 4.9, category: "Dinner", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80" },
            { id: 'm6', name: "Garlic Naan", tags: ["Indian", "Bread"], price: 250, rating: 4.5, category: "Lunch", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&q=80" },
        ]
    },
    {
        id: 104,
        name: "Sushi Place",
        menu: [
            { id: 'm7', name: "Salmon Nigiri", tags: ["Sushi", "Japanese", "Seafood"], price: 1400, rating: 4.6, category: "Lunch", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
            { id: 'm8', name: "Dragon Roll", tags: ["Sushi", "Japanese", "Spicy"], price: 3200, rating: 4.8, category: "Dinner", image: "https://images.unsplash.com/photo-1617196034496-64ac796002bb?w=500&q=80" },
        ]
    }
];

export const liveTrends = [
    { tag: "Pizza", velocity: 85 }, // 0-100 scale of how "hot" this category is right now
    { tag: "Spicy", velocity: 92 },
    { tag: "Burger", velocity: 60 },
    { tag: "Sushi", velocity: 40 },
];
