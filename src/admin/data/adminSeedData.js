import { catalogProducts } from "../../components/Products/productCatalog";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

const uniqueBy = (items, key) => {
  const seen = new Set();
  return items.filter((item) => {
    const value = item[key];
    if (seen.has(value)) {
      return false;
    }
    seen.add(value);
    return true;
  });
};

const productSeed = catalogProducts.map((product, index) => ({
  ...product,
  sku: `KPI-${String(index + 1).padStart(4, "0")}`,
  barcode: `890${String(100000 + index * 137).slice(0, 9)}`,
  slug: slugify(product.name),
  status: index % 6 === 0 ? "Draft" : index % 5 === 0 ? "Archived" : "Published",
  featured: index % 2 === 0,
  trending: index % 3 === 0,
  bestSeller: index % 4 === 0,
  inventoryTracking: true,
  tax: 5,
  shipping: index % 2 === 0 ? "Free Shipping" : "Standard Shipping",
  thumbnail: product.image,
  gallery: [product.image],
  metaTitle: `${product.name} | Kari Patta Industries`,
  metaDescription: product.description,
  dimensions: "12 x 8 x 4 cm",
  material: product.category,
  tags: [product.category, product.tag].filter(Boolean),
  stock: 120 - index * 7,
  purchasePrice: Math.max(60, (product.price || 0) - 40),
}));

const customerSeed = [
  {
    id: 1,
    name: "Aarav Mehta",
    email: "aarav@example.com",
    phone: "+91 98765 10001",
    city: "Mumbai",
    status: "Active",
    blocked: false,
    orders: 14,
    wishlist: 5,
    cart: 2,
    reviews: 3,
    lastOrderAt: daysAgo(2),
  },
  {
    id: 2,
    name: "Nisha Patel",
    email: "nisha@example.com",
    phone: "+91 98765 10002",
    city: "Surat",
    status: "Active",
    blocked: false,
    orders: 8,
    wishlist: 3,
    cart: 1,
    reviews: 1,
    lastOrderAt: daysAgo(4),
  },
  {
    id: 3,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 10003",
    city: "Delhi",
    status: "Blocked",
    blocked: true,
    orders: 3,
    wishlist: 0,
    cart: 0,
    reviews: 0,
    lastOrderAt: daysAgo(10),
  },
  {
    id: 4,
    name: "Priya Nair",
    email: "priya@example.com",
    phone: "+91 98765 10004",
    city: "Bengaluru",
    status: "Active",
    blocked: false,
    orders: 19,
    wishlist: 7,
    cart: 4,
    reviews: 2,
    lastOrderAt: daysAgo(1),
  },
  {
    id: 5,
    name: "Sameer Khan",
    email: "sameer@example.com",
    phone: "+91 98765 10005",
    city: "Kochi",
    status: "Active",
    blocked: false,
    orders: 6,
    wishlist: 2,
    cart: 1,
    reviews: 1,
    lastOrderAt: daysAgo(6),
  },
];

const orderSeed = [
  {
    id: "ORD-1001",
    customerName: "Aarav Mehta",
    customerEmail: "aarav@example.com",
    orderDate: daysAgo(1),
    status: "Pending",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    shippingMethod: "Express",
    total: 1840,
    itemsCount: 4,
    trackingNumber: "TRK1001IN",
    shippingAddress: "Andheri West, Mumbai",
    billingAddress: "Andheri West, Mumbai",
    invoice: "INV-1001",
    timeline: ["Order placed", "Payment received"],
  },
  {
    id: "ORD-1002",
    customerName: "Priya Nair",
    customerEmail: "priya@example.com",
    orderDate: daysAgo(2),
    status: "Packed",
    paymentStatus: "Paid",
    paymentMethod: "Card",
    shippingMethod: "Standard",
    total: 2560,
    itemsCount: 6,
    trackingNumber: "TRK1002IN",
    shippingAddress: "MG Road, Bengaluru",
    billingAddress: "MG Road, Bengaluru",
    invoice: "INV-1002",
    timeline: ["Order placed", "Packed at warehouse"],
  },
  {
    id: "ORD-1003",
    customerName: "Nisha Patel",
    customerEmail: "nisha@example.com",
    orderDate: daysAgo(3),
    status: "Shipped",
    paymentStatus: "Paid",
    paymentMethod: "Net Banking",
    shippingMethod: "Express",
    total: 980,
    itemsCount: 2,
    trackingNumber: "TRK1003IN",
    shippingAddress: "Ring Road, Surat",
    billingAddress: "Ring Road, Surat",
    invoice: "INV-1003",
    timeline: ["Order placed", "Packed", "Shipped"],
  },
  {
    id: "ORD-1004",
    customerName: "Rahul Sharma",
    customerEmail: "rahul@example.com",
    orderDate: daysAgo(5),
    status: "Delivered",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    shippingMethod: "Standard",
    total: 1420,
    itemsCount: 3,
    trackingNumber: "TRK1004IN",
    shippingAddress: "Connaught Place, Delhi",
    billingAddress: "Connaught Place, Delhi",
    invoice: "INV-1004",
    timeline: ["Order placed", "Packed", "Shipped", "Delivered"],
  },
  {
    id: "ORD-1005",
    customerName: "Sameer Khan",
    customerEmail: "sameer@example.com",
    orderDate: daysAgo(6),
    status: "Cancelled",
    paymentStatus: "Refunded",
    paymentMethod: "Card",
    shippingMethod: "Standard",
    total: 760,
    itemsCount: 2,
    trackingNumber: "TRK1005IN",
    shippingAddress: "Marine Drive, Kochi",
    billingAddress: "Marine Drive, Kochi",
    invoice: "INV-1005",
    timeline: ["Order placed", "Cancelled", "Refund processed"],
  },
];

const adminUsersSeed = [
  {
    id: 1,
    name: "Super Admin",
    email: "super@karipatta.com",
    role: "Super Admin",
    status: "Active",
    permissions: ["all"],
    lastLoginAt: daysAgo(1),
  },
  {
    id: 2,
    name: "Operations Admin",
    email: "admin@karipatta.com",
    role: "Admin",
    status: "Active",
    permissions: ["dashboard", "products", "orders", "customers", "reports"],
    lastLoginAt: daysAgo(0.5),
  },
  {
    id: 3,
    name: "Catalog Manager",
    email: "catalog@karipatta.com",
    role: "Admin",
    status: "Invited",
    permissions: ["products", "categories", "brands", "inventory"],
    lastLoginAt: daysAgo(9),
  },
];

const categorySeed = uniqueBy(
  catalogProducts.map((product, index) => ({
    id: index + 1,
    name: product.category,
    parentCategory: "All Products",
    status: index % 4 === 0 ? "Inactive" : "Active",
    image: product.image,
    slug: slugify(product.category),
    sortOrder: index + 1,
    seoTitle: `${product.category} Products`,
    seoDescription: `${product.category} offerings in the Kari Patta catalog`,
  })),
  "name",
);

const brandSeed = uniqueBy(
  productSeed.map((product, index) => ({
    id: index + 1,
    name: product.brand,
    logo: product.thumbnail,
    description: `${product.brand} trusted partner for premium leaf products.`,
    status: index % 3 === 0 ? "Inactive" : "Active",
  })),
  "name",
);

const couponSeed = [
  {
    id: 1,
    code: "LEAF10",
    type: "Percentage",
    value: 10,
    minimumOrder: 1000,
    maximumDiscount: 300,
    expiry: daysAgo(-10),
    usageLimit: 100,
    perUserLimit: 2,
    status: "Active",
  },
  {
    id: 2,
    code: "FRESH50",
    type: "Flat",
    value: 50,
    minimumOrder: 500,
    maximumDiscount: 50,
    expiry: daysAgo(12),
    usageLimit: 250,
    perUserLimit: 1,
    status: "Active",
  },
  {
    id: 3,
    code: "EXPORT15",
    type: "Percentage",
    value: 15,
    minimumOrder: 2000,
    maximumDiscount: 500,
    expiry: daysAgo(5),
    usageLimit: 75,
    perUserLimit: 1,
    status: "Inactive",
  },
];

const reviewSeed = [
  {
    id: 1,
    productName: "Fresh Curry Leaves",
    customerName: "Aarav Mehta",
    rating: 5,
    status: "Approved",
    reply: "Thank you for the feedback.",
    comment: "Excellent freshness and premium aroma.",
  },
  {
    id: 2,
    productName: "Curry Leaf Powder",
    customerName: "Priya Nair",
    rating: 4,
    status: "Pending",
    reply: "",
    comment: "Great quality and fine texture.",
  },
  {
    id: 3,
    productName: "Bulk Export Pack",
    customerName: "Export Buyer",
    rating: 5,
    status: "Rejected",
    reply: "",
    comment: "Needed more detail on packing specifications.",
  },
];

const paymentSeed = [
  {
    id: "PAY-901",
    orderId: "ORD-1001",
    customerName: "Aarav Mehta",
    method: "UPI",
    status: "Success",
    transactionId: "TXN1001",
    amount: 1840,
    date: daysAgo(1),
  },
  {
    id: "PAY-902",
    orderId: "ORD-1005",
    customerName: "Sameer Khan",
    method: "Card",
    status: "Refunded",
    transactionId: "TXN1005",
    amount: 760,
    date: daysAgo(5),
  },
  {
    id: "PAY-903",
    orderId: "ORD-1003",
    customerName: "Nisha Patel",
    method: "Net Banking",
    status: "Success",
    transactionId: "TXN1003",
    amount: 980,
    date: daysAgo(3),
  },
];

const shippingSeed = [
  {
    id: 1,
    name: "Standard Shipping",
    zone: "India",
    charge: 60,
    deliveryTime: "4-6 business days",
    status: "Active",
  },
  {
    id: 2,
    name: "Express Shipping",
    zone: "Metro Cities",
    charge: 120,
    deliveryTime: "1-3 business days",
    status: "Active",
  },
  {
    id: 3,
    name: "Bulk Freight",
    zone: "Export / Bulk",
    charge: 400,
    deliveryTime: "7-10 business days",
    status: "Inactive",
  },
];

const inventoryLogSeed = productSeed.slice(0, 6).map((product, index) => ({
  id: index + 1,
  productName: product.name,
  movement: index % 2 === 0 ? "Stock In" : "Stock Out",
  quantity: 12 + index,
  note: index % 2 === 0 ? "Supplier restock" : "Order fulfillment",
  date: daysAgo(index + 1),
}));

const notificationSeed = [
  {
    id: 1,
    type: "Order",
    title: "New order placed",
    message: "ORD-1001 needs fulfillment review.",
    date: daysAgo(0.2),
    read: false,
  },
  {
    id: 2,
    type: "Inventory",
    title: "Low stock alert",
    message: `${productSeed[0]?.name || "Fresh Curry Leaves"} has dropped below 25 units.`,
    date: daysAgo(1.2),
    read: false,
  },
  {
    id: 3,
    type: "Customer",
    title: "New customer registered",
    message: "Priya Nair created a new account.",
    date: daysAgo(2.5),
    read: true,
  },
  {
    id: 4,
    type: "Payments",
    title: "Payment success",
    message: "Transaction TXN1003 was captured successfully.",
    date: daysAgo(3.5),
    read: true,
  },
];

export const adminSeedData = {
  dashboard: {
    revenue: 128400,
    todaysRevenue: 18400,
    orders: orderSeed.length,
    pendingOrders: orderSeed.filter((order) => order.status === "Pending").length,
    completedOrders: orderSeed.filter((order) => order.status === "Delivered").length,
    cancelledOrders: orderSeed.filter((order) => order.status === "Cancelled").length,
    customers: customerSeed.length,
    products: productSeed.length,
    categories: categorySeed.length,
    brands: brandSeed.length,
    coupons: couponSeed.length,
    reviews: reviewSeed.length,
    lowStockProducts: productSeed.filter((product) => product.stock <= 30).length,
    outOfStock: productSeed.filter((product) => product.stock <= 0).length,
    sellers: 3,
    weeklySales: [12, 18, 15, 20, 22, 25, 19],
    monthlySales: [42, 58, 64, 52, 73, 88, 79, 91, 104, 120, 132, 148],
    orderPipeline: [
      { label: "Pending", value: 5 },
      { label: "Confirmed", value: 8 },
      { label: "Packed", value: 12 },
      { label: "Shipped", value: 7 },
      { label: "Delivered", value: 23 },
      { label: "Cancelled", value: 2 },
    ],
    salesByCategory: [
      { label: "Fresh", value: 34 },
      { label: "Powder", value: 18 },
      { label: "Dry", value: 25 },
      { label: "Seeds", value: 16 },
      { label: "Plant", value: 12 },
    ],
  },
  products: productSeed,
  categories: categorySeed,
  brands: brandSeed,
  orders: orderSeed,
  customers: customerSeed,
  users: adminUsersSeed,
  coupons: couponSeed,
  reviews: reviewSeed,
  inventoryLogs: inventoryLogSeed,
  payments: paymentSeed,
  shippingMethods: shippingSeed,
  notifications: notificationSeed,
  settings: {
    general: {
      websiteName: "Kari Patta Industries",
      supportEmail: "support@karipatta.com",
      supportPhone: "+91 98765 43210",
      timezone: "Asia/Kolkata",
      currency: "INR",
    },
    branding: {
      logoText: "Kari Patta",
      primaryColor: "#166534",
      accentColor: "#84cc16",
      favicon: "leaf",
    },
    seo: {
      metaTitle: "Kari Patta Industries - Premium Curry Leaf Products",
      metaDescription: "Professional e-commerce storefront for premium curry leaf products.",
      socialLink: "https://instagram.com/karipatta",
    },
    payments: {
      cod: true,
      upi: true,
      cards: true,
      netBanking: true,
    },
    shipping: {
      defaultMethod: "Standard Shipping",
      freeShippingThreshold: 999,
    },
    email: {
      fromName: "Kari Patta Orders",
      replyTo: "support@karipatta.com",
    },
    invoice: {
      prefix: "INV",
      suffix: "IN",
    },
  },
};

export const adminCredentials = [
  { email: "super@karipatta.com", password: "Super@123", role: "Super Admin" },
  { email: "admin@karipatta.com", password: "Admin@123", role: "Admin" },
];

export const adminLocalStorageKey = "kari-patta-admin-state";
export const adminAuthStorageKey = "kari-patta-admin-auth";
export const formatCurrency = (value) => currency.format(Number(value) || 0);
