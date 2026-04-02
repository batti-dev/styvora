const products = [
    {
        id: "prod_01",
        name: "Laal Jora",
        price: 250000,
        category: "Bridal Collection",
        sizes: ["S", "M", "L"],
        images: ["assets/recreate_the_picture_202603300603.png", "assets/recreate_the_picture_202603300603 (2).png", "assets/recreate_the_picture_202603300604 (12).png"],
        description: "A breathtaking bridal masterpiece featuring intricate zardozi and gota work on rich crimson velvet. The heavy embellishments are balanced with a sheer, sparkling dupatta, creating an unforgettable silhouette for your special day.",
        isTrending: true,
        isBestSeller: true
    },
    {
        id: "prod_02",
        name: "Aarzoo-e-Husn",
        price: 180000,
        category: "Bridal Collection",
        sizes: ["M", "L", "XL"],
        images: ["assets/recreate_the_picture_202603300603 (3).png", "assets/recreate_the_picture_202603300603 (4).png", "assets/recreate_the_picture_202603300604 (13).png"],
        description: "An elegant traditional gown with classic maroon and gold contrast. The exquisite craftsmanship highlights timeless motifs, making it perfect for both mehndi and barat functions.",
        isTrending: true,
        isBestSeller: true
    },
    {
        id: "prod_03",
        name: "Sitara-e-Husn",
        price: 120000,
        category: "Formal Wear",
        sizes: ["S", "M", "L", "XL"],
        images: ["assets/recreate_the_picture_202603300603 (5).png", "assets/recreate_the_picture_202603300603 (6).png"],
        description: "Shimmering silver formal wear adorned with delicate sequins and pearls. The flowing silhouette and ethereal fabric create a stunning aura, ideal for evening receptions.",
        isTrending: true,
        isBestSeller: false
    },
    {
        id: "prod_04",
        name: "Noorafshan",
        price: 180000,
        category: "Traditional Wear",
        sizes: ["S", "M", "L"],
        images: ["assets/recreate_the_picture_202603300603 (7).png", "assets/recreate_the_picture_202603300603 (8).png"],
        description: "Radiant and regal, this deep ruby gharara set is meticulously embroidered with antique gold thread. A true statement piece that celebrates royal heritage.",
        isTrending: true,
        isBestSeller: true
    },
    {
        id: "prod_05",
        name: "Aanchal",
        price: 150000,
        category: "Classic Dress",
        sizes: ["M", "L", "XL", "XXL"],
        images: ["assets/recreate_the_picture_202603300604.png", "assets/recreate_the_picture_202603300604 (1).png"],
        description: "A deeply traditional, heavy-worked suit draped elegantly. The rich textures and meticulous handwoven details embody classic sophistication.",
        isTrending: false,
        isBestSeller: true
    },
    {
        id: "prod_06",
        name: "Gul-e-Riwaayat",
        price: 120000,
        category: "Formal Wear",
        sizes: ["S", "M", "L"],
        images: ["assets/recreate_the_picture_202603300604 (2).png", "assets/recreate_the_picture_202603300604 (3).png"],
        description: "Soft pastel hues meet blooming floral embroidery. This delightful piece brings a fresh, modern twist to traditional festive clothing.",
        isTrending: true,
        isBestSeller: false
    },
    {
        id: "prod_07",
        name: "Mehr-un-Nisa",
        price: 125000,
        category: "Luxury Dresses",
        sizes: ["S", "L", "XL"],
        images: ["assets/recreate_the_picture_202603300604 (4).png", "assets/recreate_the_picture_202603300604 (5).png"],
        description: "Grace in white and gold. The sheer tulle and gossamer layers accented with metallic thread make this the epitome of luxury and grace.",
        isTrending: true,
        isBestSeller: true
    },
    {
        id: "prod_08",
        name: "Ishq-e-Zar",
        price: 150000,
        category: "Bridal Collection",
        sizes: ["M", "L"],
        images: ["assets/recreate_the_picture_202603300604 (6).png", "assets/recreate_the_picture_202603300604 (7).png", "assets/recreate_the_picture_202603300604 (14).png"],
        description: "Intimate and heavily embellished gold-toned bridal wear. Designed to catch every glint of light, ensuring you shine brightest at the ceremony.",
        isTrending: false,
        isBestSeller: false
    },
    {
        id: "prod_09",
        name: "Gulzaar",
        price: 80000,
        category: "Formal Wear",
        sizes: ["XS", "S", "M"],
        images: ["assets/recreate_the_picture_202603300604 (8).png", "assets/recreate_the_picture_202603300604 (9).png"],
        description: "A garden of delicate motifs woven into soft formal fabric. Perfect for daytime events and light evening gatherings.",
        isTrending: false,
        isBestSeller: true
    },
    {
        id: "prod_10",
        name: "Kashish-e-Zari",
        price: 100000,
        category: "Classic Dress",
        sizes: ["M", "L", "XL"],
        images: ["assets/recreate_the_picture_202603300604 (10).png", "assets/recreate_the_picture_202603300604 (11).png"],
        description: "Rich plum and gold accents characterize this striking dress. The zari work is dense and luxurious, drawing the eye naturally.",
        isTrending: false,
        isBestSeller: true
    }
];

// Helper to simulate network delay for premium feel when data is requested globally
const fetchProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products);
        }, 800); // 800ms delay to allow skeleton loaders to show
    });
};

const getProductById = async (id) => {
    const allProducts = await fetchProducts();
    return allProducts.find(p => p.id === id);
};

const getTrendingProducts = async () => {
    const allProducts = await fetchProducts();
    return allProducts.filter(p => p.isTrending);
};

const getBestSellers = async () => {
    const allProducts = await fetchProducts();
    return allProducts.filter(p => p.isBestSeller);
};
