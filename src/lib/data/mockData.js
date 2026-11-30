/**
 * Data Models and Initial Records for Indian Railways Food Quality Audit Platform
 * Written in pure ES6 JavaScript (INT252 Unit I: Refreshing JavaScript & ES Modules)
 */

export const SAMPLE_MEAL_PACKAGES = [
  {
    packageId: "PKG-VB-22436-01",
    trainNumber: "22436",
    trainName: "Vande Bharat Express (New Delhi - Varanasi)",
    pnrExample: "2458913072",
    coach: "C4",
    seat: "32",
    vendorId: "VND-IRCTC-NORTH",
    vendorName: "IRCTC Base Kitchen - Anand Vihar",
    kitchenLocation: "Anand Vihar Terminal, Delhi",
    fssaiLicense: "10014011002233",
    batchNumber: "VB-ANVT-LUNCH-B4",
    packagedDate: "2026-11-19",
    packagedTime: "11:30 AM",
    mealType: "Lunch",
    category: "Veg",
    menuItems: [
      "Paneer Butter Masala",
      "Yellow Dal Tadka",
      "Basmati Jeera Rice",
      "2 Whole Wheat Parathas",
      "Curd Cup (100g)",
      "Gulab Jamun (1 pc)"
    ]
  },
  {
    packageId: "PKG-RD-12952-02",
    trainNumber: "12952",
    trainName: "Mumbai Rajdhani Express (New Delhi - Mumbai Central)",
    pnrExample: "4820194821",
    coach: "B2",
    seat: "18",
    vendorId: "VND-WEST-CATERERS",
    vendorName: "Western Rail Gourmet Catering Ltd.",
    kitchenLocation: "Surat Central Hub",
    fssaiLicense: "11516024000889",
    batchNumber: "MR-SRT-DINNER-A2",
    packagedDate: "2026-11-19",
    packagedTime: "07:15 PM",
    mealType: "Dinner",
    category: "Non-Veg",
    menuItems: [
      "Mughlai Chicken Curry",
      "Dal Makhani",
      "Jeera Pulao",
      "Tandoori Roti (2 pcs)",
      "Pickle Sachet",
      "Sanitizing Wipe"
    ]
  },
  {
    packageId: "PKG-SH-12004-03",
    trainNumber: "12004",
    trainName: "Lucknow Shatabdi Express (New Delhi - Lucknow)",
    pnrExample: "8712349015",
    coach: "E1",
    seat: "09",
    vendorId: "VND-AWADH-FOODS",
    vendorName: "Awadh Express Catering Services",
    kitchenLocation: "Kanpur Central Base",
    fssaiLicense: "12719003000451",
    batchNumber: "SH-CNB-BRK-C1",
    packagedDate: "2026-11-19",
    packagedTime: "06:45 AM",
    mealType: "Breakfast",
    category: "Veg",
    menuItems: [
      "Vegetable Cutlet (2 pcs)",
      "Butter Toast with Jam",
      "Fresh Banana",
      "Tea Bag & Dairy Whitener",
      "Salt & Pepper"
    ]
  },
  {
    packageId: "PKG-TJ-82501-04",
    trainNumber: "82501",
    trainName: "IRCTC Tejas Express (Lucknow - New Delhi)",
    pnrExample: "6519082341",
    coach: "EC-1",
    seat: "14",
    vendorId: "VND-ROYAL-RAIL",
    vendorName: "Royal Rail Culinary Hub",
    kitchenLocation: "Ghaziabad Junction",
    fssaiLicense: "10020051000998",
    batchNumber: "TJ-GZB-SNK-D3",
    packagedDate: "2026-11-19",
    packagedTime: "04:30 PM",
    mealType: "Snack Box",
    category: "Veg",
    menuItems: [
      "Roasted Dry Fruit Mix",
      "Moong Dal Halwa",
      "Mini Samosa (2 pcs)",
      "Premium Mango Juice Tetrapack",
      "Mint Mouth Freshener"
    ]
  }
];

export const INITIAL_VENDORS = [
  {
    id: "VND-IRCTC-NORTH",
    name: "IRCTC Base Kitchen - Anand Vihar",
    fssaiLicense: "10014011002233",
    kitchenBaseStation: "New Delhi (NDLS / ANVT)",
    activeTrains: ["22436 Vande Bharat", "12002 Shatabdi Express"],
    hygieneScore: 94,
    totalAuditsReceived: 382,
    violationsCount: 3,
    penaltiesTotalINR: 15000,
    status: "Active - Approved",
    contactEmail: "anandvihar.kitchen@irctc.gov.in"
  },
  {
    id: "VND-WEST-CATERERS",
    name: "Western Rail Gourmet Catering Ltd.",
    fssaiLicense: "11516024000889",
    kitchenBaseStation: "Surat Central & Mumbai CSMT",
    activeTrains: ["12952 Mumbai Rajdhani", "12954 August Kranti"],
    hygieneScore: 78,
    totalAuditsReceived: 419,
    violationsCount: 14,
    penaltiesTotalINR: 125000,
    status: "Under Watchlist",
    contactEmail: "quality@westernrailcaterers.in"
  },
  {
    id: "VND-AWADH-FOODS",
    name: "Awadh Express Catering Services",
    fssaiLicense: "12719003000451",
    kitchenBaseStation: "Kanpur Central (CNB)",
    activeTrains: ["12004 Lucknow Shatabdi", "12420 Gomti Express"],
    hygieneScore: 89,
    totalAuditsReceived: 215,
    violationsCount: 6,
    penaltiesTotalINR: 40000,
    status: "Active - Approved",
    contactEmail: "support@awadhrailfoods.com"
  },
  {
    id: "VND-ROYAL-RAIL",
    name: "Royal Rail Culinary Hub",
    fssaiLicense: "10020051000998",
    kitchenBaseStation: "Ghaziabad (GZB)",
    activeTrains: ["82501 Tejas Express"],
    hygieneScore: 96,
    totalAuditsReceived: 180,
    violationsCount: 1,
    penaltiesTotalINR: 5000,
    status: "Active - Approved",
    contactEmail: "audit@royalrailhub.in"
  }
];

export const INITIAL_AUDIT_RECORDS = [
  {
    id: "RAIL-AUD-2026-101",
    createdAt: "2026-11-19T08:15:00.000Z",
    packageInfo: SAMPLE_MEAL_PACKAGES[1],
    passengerName: "Ananya Sharma",
    passengerPhone: "9876543210",
    passengerEmail: "ananya.sharma@example.com",
    ratings: {
      overall: 1,
      hygiene: 1,
      taste: 2,
      packaging: 2,
      temperature: "Cold"
    },
    hygieneIssues: {
      foreignObject: true,
      foreignObjectType: "Small plastic foil wrapper shard in dal gravy",
      foulSmell: false,
      unsealedPackaging: true,
      expiredFood: false,
      undercooked: false,
      cleanlinessRating: 2
    },
    comments: "Found a piece of hard plastic packaging inside the dal container. The aluminum lid was also partially open when delivered by pantry staff.",
    evidenceImageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    status: "Vendor Show-Caused",
    severity: "Critical",
    assignedInspector: "Inspector Rajesh Kumar (Chief Food Safety Officer, WR)",
    penaltyAmount: 50000,
    officialResolutionNotes: "Show-cause notice served to Western Rail Gourmet Catering Ltd. Notice ref: IRCTC/WR/QC/2026-88. Fine of ₹50,000 proposed. Random sample dispatched to Food Safety Lab, Vadodara.",
    updatedAt: "2026-11-19T09:00:00.000Z"
  },
  {
    id: "RAIL-AUD-2026-102",
    createdAt: "2026-11-19T07:45:00.000Z",
    packageInfo: SAMPLE_MEAL_PACKAGES[0],
    passengerName: "Vikramaditya Verma",
    passengerPhone: "9911223344",
    passengerEmail: "vikram.verma@example.com",
    ratings: {
      overall: 4,
      hygiene: 5,
      taste: 4,
      packaging: 5,
      temperature: "Hot"
    },
    hygieneIssues: {
      foreignObject: false,
      foulSmell: false,
      unsealedPackaging: false,
      expiredFood: false,
      undercooked: false,
      cleanlinessRating: 5
    },
    comments: "Very clean meal tray in Vande Bharat. Food was hot and fresh. Parathas were soft. FSSAI seal was intact.",
    evidenceImageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80",
    status: "Resolved",
    severity: "Low",
    assignedInspector: "Inspector Meenakshi Iyer",
    penaltyAmount: 0,
    officialResolutionNotes: "Positive audit logged in vendor benchmark score.",
    updatedAt: "2026-11-19T08:30:00.000Z"
  },
  {
    id: "RAIL-AUD-2026-103",
    createdAt: "2026-11-19T06:50:00.000Z",
    packageInfo: SAMPLE_MEAL_PACKAGES[2],
    passengerName: "Rohan Kulkarni",
    passengerPhone: "9823019283",
    ratings: {
      overall: 2,
      hygiene: 2,
      taste: 2,
      packaging: 3,
      temperature: "Cold"
    },
    hygieneIssues: {
      foreignObject: false,
      foulSmell: true,
      unsealedPackaging: false,
      expiredFood: true,
      undercooked: false,
      cleanlinessRating: 2
    },
    comments: "Cutlets smelled sour and rancid, likely prepared yesterday and reheated poorly. Butter sachet had oil separation.",
    evidenceImageUrl: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80",
    status: "Lab Sample Dispatched",
    severity: "High",
    assignedInspector: "Inspector Amitav Sen",
    penaltyAmount: 25000,
    officialResolutionNotes: "Food inspector seized retention batch sample at Kanpur station. Sent to Northern Railway Public Health Lab.",
    updatedAt: "2026-11-19T07:20:00.000Z"
  },
  {
    id: "RAIL-AUD-2026-104",
    createdAt: "2026-11-19T05:30:00.000Z",
    packageInfo: SAMPLE_MEAL_PACKAGES[3],
    passengerName: "Pooja Malhotra",
    passengerPhone: "9167234901",
    ratings: {
      overall: 5,
      hygiene: 5,
      taste: 5,
      packaging: 5,
      temperature: "Warm"
    },
    hygieneIssues: {
      foreignObject: false,
      foulSmell: false,
      unsealedPackaging: false,
      expiredFood: false,
      undercooked: false,
      cleanlinessRating: 5
    },
    comments: "Exemplary packaging standards in Tejas. QR code scanned instantly, batch code matched, fresh snacks.",
    status: "Resolved",
    severity: "Low",
    assignedInspector: "Inspector Meenakshi Iyer",
    penaltyAmount: 0,
    officialResolutionNotes: "Audit verified and added to monthly quality accreditation index.",
    updatedAt: "2026-11-19T06:00:00.000Z"
  }
];
