import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "sea-moss",
    name: "Wildcrafted Irish Sea Moss & Bladderwrack",
    subtitle: "Organic Immune & Thyroid Cellular Support Capsules",
    price: 29.99,
    rating: 4.9,
    reviewsCount: 342,
    image: "/src/assets/images/h4herbs_sea_moss_1781989452927.jpg",
    category: "cellular",
    tags: ["92 Minerals", "Immune Support", "Alkaline System", "Best Seller"],
    description: "Our wildcrafted Irish Sea Moss is sourced directly from pristine oceanic waters, combined with organic Bladderwrack and Burdock Root. This powerful Sebi-inspired alkaline blend delivers 102 essential vitamins and minerals that your body requires for optimal cellular regeneration, thyroid function, and lymphatic cleansing.",
    benefits: [
      "Provides 102 organic minerals for cell replenishment",
      "Supplies raw iodine to support thyroid health",
      "Promotes clean, clear skin and collagen synthesis",
      "Detoxifies the lymphatic and digestive tract",
      "Modulates natural immune cell function and energy levels"
    ],
    ingredients: [
      "Organic Irish Sea Moss (Chondrus crispus) - 500mg",
      "Organic Bladderwrack (Fucus vesiculosus) - 450mg",
      "Organic Burdock Root Powder (Arctium lappa) - 250mg",
      "Plant-derived Pullulan Capsules (100% Vegan)"
    ],
    suggestedUse: "Take 2 capsules daily, preferably in the morning with a full glass of warm alkaline water, or as directed by your wellness representative.",
    warnings: "Consult a healthcare provider before use if pregnant, nursing, or taking thyroid medications (due to high natural iodine content).",
    sizes: ["60 Capsules (30 Days)", "120 Capsules (60 Days)"],
    labReport: {
      batchNumber: "H4SM-2026-04",
      purity: "99.8% Pure Wildcrafted Extract",
      heavyMetals: "ND (None Detected) - Met FDA Heavy Metal Safety Thresholds",
      microbiology: "Passed - Clean & Certified Sterile",
      testDate: "May 14, 2026"
    },
    featured: true
  },
  {
    id: "himalayan-shilajit",
    name: "Pure Himalayan Shilajit Resin",
    subtitle: "Gold Grade Raw Fulvic Acid Mineral Catalyst",
    price: 49.99,
    rating: 4.95,
    reviewsCount: 512,
    image: "/src/assets/images/h4herbs_shilajit_1781989470440.jpg",
    category: "vitality",
    tags: [" Fulvic Acid", "Mitochondrial Energy", "Cognitive Catalyst", "Rare Herb"],
    description: "Ethically harvested at 16,000+ feet in the pristine Himalayan ranges, our Gold Grade Shilajit Resin represents the absolute pinnacle of ancient Ayurveda and modern longevity. Purified multiple times with natural spring water, it is packed with bioactive Fulvic Acid, Humic Acid, and trace minerals designed to feed the mitochondria directly, maximizing focus, stamina, and cellular charge.",
    benefits: [
      "Boosts cellular ATP energy production naturally without caffeine jitter",
      "Supercharged with over 85 ionic trace minerals and 60% Fulvic Acid",
      "Crosses the blood-brain barrier to promote mental clarity and memory",
      "Acts as an antioxidant to support healthy longevity and hormone balance",
      "Amplifies the potency and absorption of other herbs and nutrients"
    ],
    ingredients: [
      "100% Pure Raw Himalayan Gold Grade Shilajit Extract",
      "Naturally occurring trace minerals, Fulvic and Humic substances"
    ],
    suggestedUse: "Using the enclosed wooden scoop, dissolve a pea-sized portion (approx 300mg-500mg) into warm spring water, alkaline tea, or place under tongue. Take daily in the morning.",
    warnings: "Do not mix with chlorinated tap water. Not recommended for individuals with high blood pressure, gout, or elevated iron levels.",
    sizes: ["25g Elite Resin Jar", "50g Family Pack Resin Jar"],
    labReport: {
      batchNumber: "H4SJ-2026-05",
      purity: "100% Pure Raw Mineral Resin (Gold Grade)",
      heavyMetals: "ND - Certified Safe (Tested for Lead, Arsenic, Cadmium, Mercury)",
      microbiology: "Passed - 0.00% Contamination Rate",
      testDate: "June 02, 2026"
    },
    featured: true
  },
  {
    id: "black-seed-oil",
    name: "Organic Cold-Pressed Black Seed Oil",
    subtitle: "Premium High-Thymoquinone Amber Botanical Drops",
    price: 34.99,
    rating: 4.85,
    reviewsCount: 228,
    image: "/src/assets/images/h4herbs_black_seed_1781989488826.jpg",
    category: "immunity",
    tags: ["Thymoquinone 2.8%", "Anti-Inflammatory", "Cardiovascular", "Skin Serum"],
    description: "Often called 'the remedy for everything except death,' our Organic Black Seed Oil is cold-pressed from premium Nigella Sativa seeds. This process ensures we protect its delicate volatile oils, yielding an exceptionally high 2.8% Thymoquinone concentration. This golden oil supports your lung health, strengthens immune integrity, and can optionally be applied on skin or hair.",
    benefits: [
      "Combats systemic oxidative stress and neutralizes inflammatory compounds",
      "Strengthens defense barriers by stimulating natural killer cells",
      "Supports clear, easy bronchial and respiratory breathing rhythms",
      "Nourishes cardiac health and normal cholesterol ranges",
      "Promotes thick, shiny hair and clean skin when applied topically"
    ],
    ingredients: [
      "100% Pure Cold-Pressed Virgin Organic Black Cumin Seed Oil (Nigella sativa)",
      "Standardized to containing 2.8% Thymoquinone"
    ],
    suggestedUse: "Take 1 teaspoon daily with a drizzle of organic honey or warm tea. Can also be applied directly onto clean skin or hair roots.",
    warnings: "May lower blood pressure; consult your physician if you are currently taking prescription antihypertensives.",
    sizes: ["100ml Amber Dropper Bottle", "250ml Eco Refill Bottle"],
    labReport: {
      batchNumber: "H4BS-2026-03",
      purity: "100% Single-Origin Cold Pressed Virgin Oil",
      heavyMetals: "ND - Free from synthetic chemical solvent residues",
      microbiology: "Passed - High Bioactive Stability certified",
      testDate: "April 28, 2026"
    },
    featured: true
  },
  {
    id: "iron-vitality",
    name: "Iron Fluorine Vitality Complex",
    subtitle: "Organic Blood Nourishing & Lymphatic Alchemist Capsules",
    price: 32.99,
    rating: 4.88,
    reviewsCount: 194,
    image: "https://picsum.photos/seed/herb-iron/600/600",
    category: "cellular",
    tags: ["Plant Iron", "Blood Purifier", "Elderberry & Sarsaparilla", "Sebi Inspired"],
    description: "Unlike synthetic iron supplements that cause severe constipation, H4Herbs Iron Vitality offers organic, bioavailable iron fluorine derived purely from plants. Formulated with Sarsaparilla, Yellow Dock, Elderberry, and Dandelion, this premium product binds with cells to strengthen oxygen transport, purify toxins from red blood cells, and supply rich organic minerals.",
    benefits: [
      "Replenishes cellular iron reserves naturally, eliminating feelings of chronic fatigue",
      "Cleanses deep chemical residues from blood vessels and lymphatic chains",
      "Promotes robust red blood cell creation and tissue oxygen distribution",
      "Optimizes systemic liver and kidney filtration efficiency",
      "Enhances natural skin cellular elasticity and general skin tone"
    ],
    ingredients: [
      "Wild Sarsaparilla Root Powder (Smilax ornata) - 400mg",
      "Organic Yellow Dock Root (Rumex crispus) - 350mg",
      "Organic Black Elderberry Fruit Extract (Sambucus nigra) - 200mg",
      "Organic Dandelion Root Powder (Taraxacum officinale) - 150mg",
      "Vegan Plant Cellulose Capsule"
    ],
    suggestedUse: "Take 2 capsules daily with spring water or directly before eating an alkaline-rich lunch.",
    warnings: "Do not exceed recommended serving size. Drink at least 8 glasses of spring water daily while taking.",
    sizes: ["60 Capsules", "120 Capsules"],
    labReport: {
      batchNumber: "H4IV-2026-02",
      purity: "99.5% Herbal Synergy Extract",
      heavyMetals: "ND - Well below regulatory action thresholds",
      microbiology: "Passed - Safe Yeast and Mold Clearance",
      testDate: "March 18, 2026"
    }
  },
  {
    id: "alkaline-brain-booster",
    name: "Alkaline Mental Clarity & Memory Booster",
    subtitle: "Gotu Kola & Ginkgo Neurological Elixir Capsules",
    price: 28.99,
    rating: 4.78,
    reviewsCount: 115,
    image: "https://picsum.photos/seed/herb-brain/600/600",
    category: "vitality",
    tags: ["Neuro-Protection", "Gotu Kola", "Memory Flow", "Alkaline Brain"],
    description: "Bring your mental function back to its natural high-frequency state. Our Alkaline Brain Booster combines organic Gotu Kola, Ginkgo Biloba, and Rosemary. Specially custom-formulated to maximize blood flow to the brain, clear cerebral fog, and protect neural tissue from daily stress.",
    benefits: [
      "Enhances cerebral neurotransmitter connectivity and learning agility",
      "Optimizes capillary blood microcirculation to the head and scalp",
      "Combats mid-afternoon energy crashes and protects memory reserves",
      "Bridges emotional resilience under intense personal or professional workloads"
    ],
    ingredients: [
      "Organic Gotu Kola Herb (Centella asiatica) - 500mg",
      "Organic Ginkgo Biloba Leaf Extract - 300mg",
      "Organic Rosemary Herb Powder (Rosmarinus officinalis) - 200mg",
      "Vegan Plant Capsule"
    ],
    suggestedUse: "Take 2 capsules during your morning routine or prior to intense creative/analytical tasks.",
    warnings: "Not recommended for children. Ask your doctor of choice if you are currently taking prescription blood thinners.",
    sizes: ["60 Capsules"],
    labReport: {
      batchNumber: "H4BB-2026-01",
      purity: "100% Vegan Neuro-Regenerative Blend",
      heavyMetals: "ND - Certified Lead & Arsenic Compliant",
      microbiology: "Passed - Pure and Clean Microbiological Standard",
      testDate: "May 29, 2026"
    }
  },
  {
    id: "alkaline-tea",
    name: "Pure Alkaline Cleansing Tea",
    subtitle: "Wildcrafted Herbal Detox and Cellular Harmony Brew",
    price: 24.99,
    rating: 4.92,
    reviewsCount: 187,
    image: "https://picsum.photos/seed/herb-tea/600/600",
    category: "teas",
    tags: ["Loose Leaf Tea", "Cellular Detox", "pH Balancer", "Refreshing"],
    description: "Enjoy a traditional blend designed to shift your body from an acidic inflammatory state into organic, balanced alkalinity. This refreshing loose-leaf tea combines Red Clover, Linden Flower, Chamomile, and Ginger. It serves as an ultra-hydrating therapeutic brew that soothes the gut and cleanses deep tissues.",
    benefits: [
      "Neutralizes bodily acid build-up to help alleviate physical joint stiffness",
      "Quietens gut lining inflammation and improves natural enzyme production",
      "Flushes environmental heavy residues through simple, soothing perspiration",
      "Induces deep, peaceful relaxation for premium nightly cell recovery"
    ],
    ingredients: [
      "Wildcrafted Red Clover Blossom (Trifolium pratense)",
      "Organic Linden Flower (Tilia cordata)",
      "Organic German Chamomile Flowers",
      "Raw Coarse Ginger Root Pieces"
    ],
    suggestedUse: "Steep 1 tablespoon of loose herb in 12oz of boiling hot spring water for 7-10 minutes. Cover while steeping to lock in all potent therapeutic oils.",
    warnings: "Contains chamomile, a mild sedative herb. Enjoy responsibly prior to resting or sleeping.",
    sizes: ["3.5 oz Loose Blend (30 Servings)", "7 oz Bulk Bag (60 Servings)"],
    labReport: {
      batchNumber: "H4PT-2026-06",
      purity: "100% Chemical-Free Loose Herbs",
      heavyMetals: "ND - Pesticide and Metal residues 100% absent",
      microbiology: "Passed - Standard safe sterilization checked",
      testDate: "June 10, 2026"
    }
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    text: "What is your primary wellness area of focus today?",
    options: [
      { text: "Boosting immune system & cleansing lymph", value: "immunity", categoryWeights: { immunity: 3, cellular: 1 } },
      { text: "Maximizing energy, physical stamina, and libido", value: "vitality", categoryWeights: { vitality: 3, cellular: 1 } },
      { text: "Nervous health, clearing brain fog, and mental focus", value: "brain", categoryWeights: { vitality: 2, immunity: 1 } },
      { text: "Full alkaline detox & cellular mineral replenishment", value: "detox", categoryWeights: { cellular: 3, teas: 2 } }
    ]
  },
  {
    id: 2,
    text: "How would you describe your daily physical energy baseline?",
    options: [
      { text: "Chronic tiredness or feeling heavily drained", value: "fatigued", categoryWeights: { vitality: 3, cellular: 2 } },
      { text: "Decent energy but experience a heavy afternoon crash", value: "crashing", categoryWeights: { vitality: 2, teas: 1 } },
      { text: "Fairly balanced, looking for optimal upgrade", value: "steady", categoryWeights: { cellular: 2, immunity: 1 } }
    ]
  },
  {
    id: 3,
    text: "Do you experience periodic mucus congestion, seasonal allergies, or lung inflammation?",
    options: [
      { text: "Yes, excess phlegm, respiratory sensitivity or joint stiffness", value: "sensitive", categoryWeights: { immunity: 3, cellular: 2 } },
      { text: "Occasional skin issues or minor digestive bloating", value: "digestive", categoryWeights: { teas: 3, cellular: 1 } },
      { text: "No, luckily my breathing and gut are robust", value: "robust", categoryWeights: { vitality: 1, cellular: 1 } }
    ]
  },
  {
    id: 4,
    text: "Which wellness delivery format matches your schedule?",
    options: [
      { text: "Vegetable capsules - fast and convenient daily dosing", value: "capsules", categoryWeights: { cellular: 2, immunity: 2 } },
      { text: "Potent elixir droplets / Raw pure resins", value: "resin", categoryWeights: { vitality: 3, immunity: 1 } },
      { text: "Sipping loose-leaf warm therapeutic teas", value: "tea", categoryWeights: { teas: 3 } }
    ]
  }
];
