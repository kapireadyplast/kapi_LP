export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  code: string;
  grade: string;
  category: string;
  weight: string;
  image: string;
  accentColor: string;
  summary: string;
  applications: string[];
  highlights: string[];
  variants?: Array<{ id: string; sku: string; size: string }>;
}

export interface DealerItem {
  id: string;
  name: string;
  businessName?: string | null;
  phone: string;
  address: string;
  role: "DISTRIBUTOR" | "RETAILER";
}

export const KAPI_CONTACT = {
  company: "Kapi Ready Plast",
  parentCompany: "Kapi Enterprise",
  established: "2012",
  tagline: "We Build A Trust",
  certification: "ISO 9001:2015 Certified Company",
  address: "Shop No. 233, 3rd Floor, Tulsi Arcade, Near Sudama Chowk, Mota Varachha, Surat, Gujarat - 394101",
  branches: [
    {
      label: "Registered Office (Marketed By)",
      address: "Shop No. 233, 3rd Floor, Tulsi Arcade, Near Sudama Chowk, Mota Varachha, Surat, Gujarat - 394101",
    },
    {
      label: "Branch Office",
      address: "Shop No. 11-12, Sahajanand Shopping, Jetpur Road, Bagasara, Gujarat - 365440",
    },
    {
      label: "Production House (Manufacturing)",
      address: "Survey No. 747/A, N.H. 48, Behind Relief Hotel, Jhanghar, Bharuch, Gujarat - 392210",
    },
  ],
  phone: "+91 95729 95730",
  phoneHref: "tel:+919572995730",
  email: "kapireadyplast@gmail.com",
  emailHref: "mailto:kapireadyplast@gmail.com",
  facebookUrl:
    "https://www.facebook.com/people/Kapi-Ready-Plast/61586043624515/?rdid=42rYhdfKB1a3MSzd&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BubNDuziT%2F",
  instagramUrl: "https://www.instagram.com/kapireadyplast?igsi=MXZ5bndmaWpsdmYwcw%3D%3D",
};

export const KAPI_STORY = {
  headline: "Built Smooth. Built Strong.",
  subHeadline: "Crafting Stronger, Smoother Walls Since 2012",
  about:
    "Kapi Ready Plast is our flagship brand, proudly manufactured and marketed by Kapi Enterprise. Established in 2012, we began our journey in the sand supply industry and evolved into manufacturing high-performance tile adhesives, block jointing mortar, and ready-mix plaster for modern construction.",
  pillars: [
    "Premium-quality graded micron sand",
    "Commitment to ISO 9001:2015 quality",
    "Customer & contractor satisfaction",
    "High-performing, durable materials",
  ],
  vision:
    "To be a leading force in the building materials industry by delivering superior-quality products, fostering sustainable construction solutions, and building long-term relationships based on trust and excellence.",
  mission: [
    "Manufacture and supply high-performance building materials that meet evolving construction demands.",
    "Maintain the highest standards of quality, innovation, and sustainability in every batch we produce.",
    "Ensure customer satisfaction with reliable, cost-effective, and time-saving site solutions.",
    "Expand our reach and strengthen partnerships with distributors, retailers, and developers.",
  ],
};

export const KAPI_PRODUCTS: ProductItem[] = [
  {
    id: "k1",
    slug: "tilegrip-k1",
    name: "KAPI Tilegrip K1",
    code: "K1",
    grade: "C1T",
    category: "Tile Adhesive",
    weight: "20 KG Bag",
    image: "/images/products/k1-tilegrip.jpg",
    accentColor: "#ca8a04",
    summary:
      "Polymer-modified cementitious ceramic tile adhesive engineered for reliable interior floor and wall installations.",
    applications: [
      "Ceramic & clay tiles",
      "Interior floors & walls",
      "Cementitious plaster & screed",
    ],
    highlights: ["Ready to Use", "Water Resistant", "Save Time & Labour", "Superior Bonding"],
  },
  {
    id: "k2",
    slug: "tilegrip-k2",
    name: "KAPI Tilegrip K2",
    code: "K2",
    grade: "C2T",
    category: "Tile Adhesive",
    weight: "20 KG Bag",
    image: "/images/products/k2-tilegrip.jpg",
    accentColor: "#d97706",
    summary:
      "High-bond polymer tile adhesive specially formulated for vitrified, porcelain, and medium-to-heavy format tiles.",
    applications: [
      "Vitrified & porcelain tiles",
      "Wet areas & bathrooms",
      "Tile-on-tile interior applications",
    ],
    highlights: ["Ready to Use", "Water Resistant", "Save Time & Labour", "Superior Bonding"],
  },
  {
    id: "k3",
    slug: "tilegrip-k3",
    name: "KAPI Tilegrip K3",
    code: "K3",
    grade: "C2TE",
    category: "Tile Adhesive",
    weight: "20 KG Bag",
    image: "/images/products/k3-tilegrip.jpg",
    accentColor: "#2563eb",
    summary:
      "Top-tier extended open-time adhesive designed for large-format vitrified tiles, granite, and demanding commercial flooring.",
    applications: [
      "Large-format vitrified tiles",
      "Granite & natural stone",
      "High-traffic commercial floors",
    ],
    highlights: ["Extended Open Time", "Water Resistant", "Save Time & Labour", "Superior Bonding"],
  },
  {
    id: "k4",
    slug: "tilegrip-k4",
    name: "KAPI Tilegrip K4",
    code: "K4",
    grade: "C2TES1",
    category: "Tile Adhesive",
    weight: "20 KG Bag",
    image: "/images/products/k4-tilegrip.jpg",
    accentColor: "#0d9488",
    summary:
      "Deformable heavy-duty adhesive for the most demanding applications including Italian marble, large slabs, and exterior facades.",
    applications: [
      "Large slabs & Italian marble",
      "Exterior facades & elevations",
      "Swimming pools & terraces",
    ],
    highlights: ["Flexible S1 Grade", "Water Resistant", "Save Time & Labour", "Superior Bonding"],
  },
  {
    id: "blockgrip-a",
    slug: "blockgrip-a",
    name: "KAPI Blockgrip A",
    code: "BLOCKGRIP A",
    grade: "Thin-Bed Mortar",
    category: "Block Mortar",
    weight: "20 KG Bag",
    image: "/images/products/blockgrip-a.jpg",
    accentColor: "#c2612b",
    summary:
      "Premium-grade ready-mix mortar designed for durable AAC block, hollow block, and masonry jointing with minimal curing.",
    applications: [
      "AAC & CLC blocks",
      "Concrete & fly-ash bricks",
      "3 mm thin-bed masonry joints",
    ],
    highlights: ["Ready to Use", "Water Resistant", "Save Time & Labour", "Superior Bonding"],
  },
  {
    id: "ready-mix-plaster",
    slug: "ready-mix-plaster",
    name: "KAPI Ready Mix Plaster",
    code: "READY MIX",
    grade: "Pre-Mixed",
    category: "Plaster",
    weight: "40 KG Bag",
    image: "/images/products/ready-mix-plaster.jpg",
    accentColor: "#475569",
    summary:
      "High-quality, polymer-modified ready-mix plaster crafted with graded micron sand for smooth, durable internal and external wall finishes.",
    applications: [
      "Internal & external brick walls",
      "AAC block & RCC surfaces",
      "Uniform smooth wall finish",
    ],
    highlights: ["Micron Sand Graded", "Low Rebound Loss", "Save Time & Labour", "ISO 9001:2015 Quality"],
  },
];

export const SUPPLY_CHAIN_TIERS = [
  {
    tier: "Tier 01",
    role: "Manufacturer",
    title: "Plant HQ & Production Control",
    description:
      "Manage batch production stock, onboard regional distributors, configure party-wise pricing, and approve dispatch orders in real time.",
    capabilities: [
      "Production-in stock ledger & SKU variants",
      "Distributor network & credit limit control",
      "GST invoice series & credit/debit notes",
    ],
  },
  {
    tier: "Tier 02",
    role: "Distributor",
    title: "Regional Warehousing & Billing",
    description:
      "Receive stock from Plant HQ, manage retailer orders across cities, issue GST invoices, and track outstanding party ledgers.",
    capabilities: [
      "Purchase orders & warehouse stock tracking",
      "Retailer onboarding & custom party pricing",
      "Payment collection (UPI, Bank, Cheque, Cash)",
    ],
  },
  {
    tier: "Tier 03",
    role: "Retailer",
    title: "Counter Ordering & Loyalty",
    description:
      "Place instant restock orders with linked distributors, download GST bills, check live ledger balances, and redeem loyalty coupons.",
    capabilities: [
      "One-click order placement & status tracking",
      "Live invoice history & PDF downloads",
      "Retailer & mason coupon scheme redemption",
    ],
  },
];

export const PLATFORM_MODULES = [
  {
    title: "Order-to-Dispatch Lifecycle",
    description:
      "Structured workflow from Pending and Approved to Dispatched and Delivered across both purchase and sales orders.",
  },
  {
    title: "Real-Time Stock Ledger",
    description:
      "Every bag movement—Production In, Purchase In, Sale Out, and Adjustments—is logged with full batch traceability.",
  },
  {
    title: "GST Invoicing & Party Ledger",
    description:
      "Auto-numbered GST invoices, PDF exports, Credit/Debit notes, credit days enforcement, and multi-mode payment reconciliation.",
  },
  {
    title: "Party-Wise Pricing & Coupons",
    description:
      "Assign custom SKU rates per distributor or retailer and run promotional coupon campaigns directly inside the portal.",
  },
];

export const KAPI_DEALERS: DealerItem[] = [
  {
    id: "dist-1",
    name: "SK Enterprise",
    businessName: "SK Enterprise",
    phone: "6353355881",
    address: "Bhavnagar Road, Near Swaminarayan Mandir, Botad - 364710",
    role: "DISTRIBUTOR",
  },
  {
    id: "dist-2",
    name: "National Trading",
    businessName: "National Trading",
    phone: "9825898969",
    address: "Shop No. AB/9 PL 33/A, PM Avas Yojna, Airport Road, Bhavnagar - 364001",
    role: "DISTRIBUTOR",
  },
  {
    id: "dist-3",
    name: "Green Meta Globle",
    businessName: "Green Meta Globle",
    phone: "9925018157",
    address: "2nd Floor 205/A, Indraprasth Complex, Pancheshwar Tower Road, Jamnagar - 361001",
    role: "DISTRIBUTOR",
  },
  {
    id: "dist-4",
    name: "Keshav Enterprise",
    businessName: "Keshav Enterprise",
    phone: "8347121573",
    address: "Shop No. 6, Balaji Complex, Mulchand Road, Surendranagar - 363035",
    role: "DISTRIBUTOR",
  },
  {
    id: "dist-5",
    name: "Krishna Traders",
    businessName: "Krishna Traders",
    phone: "9737475076",
    address: "GF, GEB Society, Near Subham Bag, Una, Gir Somnath - 362560",
    role: "DISTRIBUTOR",
  },
  {
    id: "ret-1",
    name: "Khedut Trading",
    businessName: "Khedut Trading",
    phone: "9427230630",
    address: "1 Near Library Bazar, Dhari, Amreli, Gujarat - 365640",
    role: "RETAILER",
  },
  {
    id: "ret-2",
    name: "Yamuna Steel",
    businessName: "Shree Yamuna Steel and Cement",
    phone: "9909576464",
    address: "Porbandar Road, Upleta, Rajkot, Gujarat - 360490",
    role: "RETAILER",
  },
  {
    id: "ret-3",
    name: "Kailash Enterprise",
    businessName: "Kailash Enterprise",
    phone: "9909126365",
    address: "Gujarat Authorized Retail Partner",
    role: "RETAILER",
  },
];
