export const PRODUCTS = [
    {
        id: 1,
        name: "Royal Kashmiri Pashmina",
        category: "Pashmina",
        price: 14500,
        rating: 5.0,
        image: "download.jpeg",
        description: "Hand-woven in the valleys of Kashmir using the finest Cashmere wool. Extremely soft, lightweight, yet incredibly warm.",
        specs: ["100% Pure Cashmere", "Hand-Embroidered Borders", "Dry Clean Only"],
        colors: ["#8B0000", "#1A1A1A", "#F5F5DC"],
        colorNames: ["Maroon", "Midnight Black", "Cream"]
    },
    {
        id: 2,
        name: "Swati Wool Shawl",
        category: "Wool",
        price: 4500,
        rating: 4.8,
        image: "download (1).jpeg",
        description: "Traditional Swati geometric patterns woven into thick, warm wool. Perfect for the harsh winters of the North.",
        specs: ["Thick Lambswool", "Traditional Islampuri Weave", "Machine Washable"],
        colors: ["#5D4037", "#607D8B", "#2E7D32"],
        colorNames: ["Earth Brown", "Slate Grey", "Forest Green"]
    },
    {
        id: 3,
        name: "Sindhi Ajrak Block Print",
        category: "Heritage",
        price: 3200,
        rating: 4.9,
        image: "download (2).jpeg",
        description: "The pride of Sindh. Cotton-silk blend featuring ancient block-print geometric designs in indigo and crimson.",
        specs: ["Natural Indigo Dyes", "Cotton-Silk Blend", "Hand-Blocked"],
        colors: ["#8B0000", "#00008B"],
        colorNames: ["Crimson", "Indigo"]
    },
    {
        id: 4,
        name: "Bridal Velvet Doshala",
        category: "Wedding",
        price: 25000,
        rating: 5.0,
        image: "download (3).jpeg",
        description: "Luxurious velvet shawl with heavy Zardozi gold thread work. The ultimate statement piece for a winter wedding.",
        specs: ["Premium Velvet", "Gold Zardozi Work", "Heavy Weight"],
        colors: ["#3E2723", "#004D40", "#4A148C"],
        colorNames: ["Espresso", "Emerald", "Royal Purple"]
    },
    {
        id: 5,
        name: "Phulkari Bagh",
        category: "Heritage",
        price: 8900,
        rating: 4.7,
        image: "download (4).jpeg",
        description: "Vibrant 'Flower Work' embroidery from Punjab. A riot of colors covering every inch of the fabric.",
        specs: ["Silk Thread on Cotton", "Full Coverage Embroidery", "Festive Wear"],
        colors: ["#FF6F00", "#C2185B"],
        colorNames: ["Sunset Orange", "Rani Pink"]
    },
    {
        id: 6,
        name: "Everyday Khaddar Wrap",
        category: "Wool",
        price: 2800,
        rating: 4.6,
        image: "images.jpeg",
            // use local asset filenames (resolved at runtime via ASSET_MAP)
            // available files: download.jpeg, download (1).jpeg, download (2).jpeg, download (3).jpeg, download (4).jpeg, images.jpeg, images (1).jpeg, images (2).jpeg, images (3).jpeg
        description: "A simple, elegant hand-spun cotton shawl for daily wear. Breathable yet warm enough for mild evenings.",
        specs: ["100% Kamalia Khaddar", "Breathable", "Softens with Wash"],
        colors: ["#D7CCC8", "#212121"],
        colorNames: ["Raw Cotton", "Charcoal"]
  }
];

export const TESTIMONIALS = [
    { id: 1, name: "نعیم الله", location: "Lahore", text: "د دې شالونو ښکلا او کیفیت زما د سوات له ماضي سره یوه نوې پیوستون جوړوي. دا محصول نه یوازې ښکلی دی بلکې د هر فصل لپاره مناسب هم دی.", rating: 5 },
    { id: 2, name: "عائشہ خانم", location: "London, UK", text: "سوال یہ تھا کہ کیا کوئی شال اتنی آرام دہ بھی ہو سکتا ہے؟ سوات کے اس برانڈ کی شالیں پہن کر میں نے محسوس کیا کہ خوبصورتی اور آرام دونوں ممکن ہیں۔", rating: 5 },
    { id: 3, name: "Sarah Ahmed", location: "Karachi", text: "What impresses me most is the fine craftsmanship combined with modern designs. These shawls are fashionable yet rooted in tradition, perfect for anyone wanting style and heritage in one.", rating: 4 }
];

export const CATEGORIES = ["All", "Pashmina", "Heritage", "Wedding", "Wool"];