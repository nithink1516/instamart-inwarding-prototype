export const mockBrands = [
    {
        id: "b1",
        name: "ITC Limited",
        category: "Staples & Snacks",
        logo: "https://upload.wikimedia.org/wikipedia/commons/f/ff/ITC_Limited_Logo.svg",
        metrics: {
            doi: 3, // Days of Inventory (Medium)
            margin: 15, // Percentage
            velocity: 5000, // Sales rolling avg
            forecast: 5200, // Expected demand
            sellThrough: 85, // %
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 15000,
    },
    {
        id: "b2",
        name: "Hindustan Unilever (HUL)",
        category: "Personal Care",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9f/Hindustan_Unilever_Logo.svg/1200px-Hindustan_Unilever_Logo.svg.png",
        metrics: {
            doi: 1.5, // Days of Inventory (Low)
            margin: 20,
            velocity: 8000,
            forecast: 8500,
            sellThrough: 92,
            reorderBreached: true, // Priority!
            isNewBrand: false
        },
        warehouseStock: 12000,
    },
    {
        id: "b3",
        name: "Coca-Cola",
        category: "Beverages",
        logo: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg",
        metrics: {
            doi: 5, // Days of Inventory (High - should be blocked)
            margin: 12,
            velocity: 4000,
            forecast: 3800,
            sellThrough: 70,
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 20000,
    },
    {
        id: "b4",
        name: "Nestle",
        category: "Packaged Food",
        logo: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Nestl%C3%A9_textlogo.svg",
        metrics: {
            doi: 2.5,
            margin: 18,
            velocity: 6000,
            forecast: 6100,
            sellThrough: 88,
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 15000,
    },
    {
        id: "b5",
        name: "Amul",
        category: "Dairy",
        logo: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Amul_Logo.svg",
        metrics: {
            doi: 1, // Highly fresh
            margin: 10,
            velocity: 10000,
            forecast: 10500,
            sellThrough: 95,
            reorderBreached: true,
            isNewBrand: false
        },
        warehouseStock: 10000,
    },
    {
        id: "b6",
        name: "Haldiram's",
        category: "Snacks",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/db/Haldiram%27s_Logo.svg/1024px-Haldiram%27s_Logo.svg.png",
        metrics: {
            doi: 3.5,
            margin: 14,
            velocity: 3000,
            forecast: 3100,
            sellThrough: 80,
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 10500,
    },
    {
        id: "b7",
        name: "PepsiCo",
        category: "Beverages",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Pepsi_logo_2014.svg",
        metrics: {
            doi: 4.5, // Should be blocked
            margin: 11,
            velocity: 3500,
            forecast: 3400,
            sellThrough: 75,
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 15750,
    },
    {
        id: "b8",
        name: "P&G",
        category: "Home Care",
        logo: "https://upload.wikimedia.org/wikipedia/commons/8/85/Procter_%26_Gamble_logo.svg",
        metrics: {
            doi: 2.8,
            margin: 22, // High Margin
            velocity: 4500,
            forecast: 4600,
            sellThrough: 82,
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 12600,
    },
    {
        id: "b9",
        name: "Paper Boat",
        category: "Beverages",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Paper_Boat_Brand_Logo.svg/1200px-Paper_Boat_Brand_Logo.svg.png",
        metrics: {
            doi: 1.8,
            margin: 25,
            velocity: 2000,
            forecast: 2500,
            sellThrough: 78,
            reorderBreached: false,
            isNewBrand: false
        },
        warehouseStock: 3600,
    },
    {
        id: "b10",
        name: "Sattviko (D2C)", // New Brand
        category: "Healthy Snacks",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/30/Sattviko_Logo.png/800px-Sattviko_Logo.png",
        metrics: {
            doi: 0, // No inventory yet
            margin: 30, // High margin to push new products
            velocity: 500,
            forecast: 1000,
            sellThrough: 50,
            reorderBreached: false,
            isNewBrand: true // Testing the 5% bucket
        },
        warehouseStock: 0,
    }
];

export const WAREHOUSE_CAPACITY = 100000;
export const NEW_BRAND_CAPACITY = 5000; // 5% of 100k
export const AVAILABLE_SLOTS = ["08:00 AM", "11:00 AM", "02:00 PM", "05:00 PM"];
