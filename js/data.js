// Product data extracted from PDF quotation
const products = [
    {
        id: "c5",
        series: "C5",
        name: "C5 Sound Motion Ear Clip",
        tag: "Flagship Clip",
        type: "Open-ear ear clip",
        colors: [
            { key: "rice-white", name: "Rice White", hex: "#f3f4f6", image: "c5-rice-white.jpg" }
        ],
        bt: "Bluetooth 6.0",
        earBatt: "40 mAh",
        playtime: "~6 hours",
        caseBatt: "400 mAh",
        recharges: "~4.5 times",
        range: "≥10 m",
        waterproof: "IPX5",
        charge: "Type-C",
        highlights: [
            "Ergonomic angled ear-clip design fits all ear shapes; stays secure during running, commuting and cycling",
            "Bluetooth 6.0: lower power consumption, fast reconnect, automatic frequency hopping, stable connection",
            "DT 6.0 directional audio + lossless audio engine + triple-magnet driver + custom EQ",
            "Quad-mic ENC noise reduction for clear calls in noisy environments",
            "Up to ~50 h total battery: ~6 h per charge + ~4.5 case recharges"
        ]
    },
    {
        id: "c1",
        series: "C1",
        name: "C1 Surge Ring Ear Clip",
        tag: "Classic Clip",
        type: "Open-ear ear clip",
        colors: [
            { key: "rose-gold", name: "Rose Gold", hex: "#d4a5a5", image: "c1-rose-gold.jpg" }
        ],
        bt: "Bluetooth 6.0",
        earBatt: "40 mAh",
        playtime: "~6 hours",
        caseBatt: "400 mAh",
        recharges: "~4 times",
        range: "~10 m",
        waterproof: "IPX5",
        charge: "Type-C",
        highlights: [
            "New-form ear clip with super-resilient titanium arc and pre-tension fit; asymmetric arc follows the ear concha",
            "Lightweight ~4.4 g body with water-drop sound ball and curved energy cabin; comfortable as an accessory",
            "Bluetooth 6.0 flash connection, low power, dual-device connection; ~6 h per ear + ~40 h with case",
            "11 mm dynamic driver + directional audio / reverse sound-field leak reduction + low-frequency enhancement",
            "AI call noise reduction for clear outdoor calls"
        ]
    }
];

// Static UI content (English only)
const translations = {
    en: {
        navProducts: "Products",
        navWhyUs: "Why Us",
        navSpecs: "Specs",
        navContact: "Contact",
        requestQuote: "Request Quote",
        badge: "Webuds — Factory Direct",
        heroTitle: "Webuds Open-Ear Wireless Earphones",
        heroLead: "Wholesale C5 and C1 open-ear Bluetooth ear clips. Stable Bluetooth 6.0, ENC calls, long battery life, and comfortable fit for sports, commuting and daily listening.",
        viewCatalog: "View Catalog",
        bulkInquiry: "Bulk Inquiry",
        statLines: "Product Lines",
        statBattery: "Max Battery",
        statConnection: "Stable Connection",
        whyTitle: "Why Partner With Webuds",
        whySub: "Company Strengths",
        featFactory: "Factory Direct Pricing",
        featFactoryDesc: "Competitive ex-factory wholesale prices with no middlemen. Perfect for distributors, retailers and OEM/ODM brands.",
        featOEM: "OEM / ODM Ready",
        featOEMDesc: "Custom packaging, branding, colors and firmware available for volume orders.",
        featBT: "Latest Bluetooth 6.0",
        featBTDesc: "Lower power consumption, faster reconnection, stable signal and automatic frequency hopping.",
        featAI: "Clear Call Technology",
        featAIDesc: "ENC / AI noise reduction keeps voices clear even in noisy outdoor environments.",
        featComfort: "Open-Ear Comfort",
        featComfortDesc: "Ergonomic ear-clip designs keep you aware of surroundings while enjoying rich audio.",
        featENC: "Long Battery Life",
        featENCDesc: "Up to ~50 hours of total use with the charging case, keeping users powered all week.",
        catalogTitle: "Webuds Bluetooth Earphones Catalog",
        catalogSub: "Product Catalog",
        catalogNote: "Contact us for wholesale pricing and delivery options.",
        colorLabel: "Colors",
        inquireNow: "Contact Us",
        specsTitle: "Model Comparison",
        specsSub: "Specifications",
        specsModel: "Model",
        specsType: "Type",
        specsBT: "Bluetooth",
        specsEarBatt: "Earphone Battery",
        specsPlaytime: "Playtime",
        specsCaseBatt: "Case Battery",
        specsRecharges: "Total Recharges",
        specsWaterproof: "Waterproof",
        specsPrice: "",
        quoteTitle: "Contact Us",
        quoteSub: "Get in Touch",
        quoteLead: "Reach out for wholesale pricing, delivery options, and OEM / ODM cooperation.",
        email: "Email",
        whatsapp: "WhatsApp",
        location: "Location",
        footerBrand: "Webuds — factory-direct supplier of open-ear wireless earphones for global distributors and brands.",
        footerLinks: "Quick Links",
        footerContact: "Contact"
    }
};
