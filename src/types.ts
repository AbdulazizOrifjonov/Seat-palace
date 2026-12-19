export type AppMode = 'customer' | 'admin';

export type CustomerScreenId =
  | 'home'             // Dedicated Storefront Home page
  | 'catalog'          // 01_Home.png -> Catalog
  | 'category'         // 02_Catalog.png -> Category
  | 'search'           // 03_Category.png -> Search
  | 'product-details'  // 04_Search.png -> Product Details
  | 'product-gallery'  // 05_Product_Details.png -> Product Gallery
  | 'cart'             // 06_Product_Gallery.png -> Savatcha
  | 'favorites'        // 07_Cart.png -> Sevimlilar
  | 'checkout'         // 08_Favorites.png -> Buyurtmani rasmiylashtirish
  | 'delivery'         // 09_Checkout.png -> Yetkazib berish manzili
  | 'payment'          // 10_Delivery.png -> To'lov usuli
  | 'order-success'    // 11_Order_Success.png -> Buyurtma qabul qilindi
  | 'compare'          // 12_Compare.png -> Mahsulotlarni taqqoslash
  | 'new-arrivals'     // 13_New_Arrivals.png -> Yangi mahsulotlar
  | 'discounts'        // 14_Discounts.png / 15_About_Us.png -> Chegirmalar
  | 'about'            // 16_Contact.png -> Biz haqimizda
  | 'contact'          // 17_Login.png -> Aloqa
  | 'login'            // 18_Sign_Up.png -> Tizimga kirish
  | 'signup'           // 19_Forgot_Password.png -> Ro'yxatdan o'tish
  | 'forgot-password'  // 20_Reset_Password.png -> Parolni tiklash
  | 'reset-password'   // 21_OTP_Verification.png -> Yangi parol o'rnatish
  | 'otp'              // 22_My_Profile.png -> Tasdiqlash kodi
  | 'profile'          // 23_Edit_Profile.png -> Mening profilim
  | 'edit-profile'     // 24_My_Orders.png -> Profilni tahrirlash
  | 'my-orders'        // 25_Order_Details.png -> Mening buyurtmalarim
  | 'order-details'    // 26_Track_Order.png -> Buyurtma tafsilotlari
  | 'track-order'      // 27_My_Addresses.png -> Buyurtmani kuzatish
  | 'my-addresses'     // 28_Payment_Methods.png -> Mening manzillarim
  | 'payment-methods'  // 29_Notifications.png -> To'lov usullari
  | 'notifications'    // 30_Change_Password.png -> Bildirishnomalar
  | 'change-password'  // 31_Logout.png -> Parolni o'zgartirish
  | 'logout-modal';    // 32_Customer_Screen.png -> Hisobdan chiqish modal

export type AdminScreenId =
  | 'dashboard'        // 33_Dashboard
  | 'products'         // 34_Products
  | 'add-product'      // 35_Add_Product
  | 'edit-product'     // 36_Edit_Product
  | 'categories'       // 37_Categories
  | 'add-category'     // 38_Add_Category
  | 'brands'           // 39_Brands
  | 'inventory'        // 40_Inventory
  | 'orders'           // 41_Orders
  | 'order-details'    // 42_Order_Details
  | 'customers'        // 43_Customers
  | 'customer-details' // 44_Customer_Details
  | 'banners'          // 45_Reviews / 47_Banners
  | 'discounts'        // 46_Discounts
  | 'inquiries'        // 48_Inquiries
  | 'payments'         // 49_Payments
  | 'delivery'         // 50_Delivery_Management
  | 'reports'          // 51_Reports
  | 'admin-users'      // 52_Admin_Users
  | 'settings'         // 53_Settings
  | 'profile-settings' // 54_Profile_Settings
  | 'activity-logs';   // 55_Activity_Logs

export interface StoreProduct {
  id: string;
  name: string;
  subtitle: string;
  category: 'Sofas' | 'Chairs' | 'Tables' | 'Storage' | 'Lighting' | 'Bedroom' | 'Dining' | 'Decor' | (string & {});
  uzCategory: 'Kreslolar' | 'Stollar' | 'Divanlar' | 'Yotoqlar' | 'Saqlash' | 'Yoritish' | 'Dekor' | (string & {});
  savedGroup: 'Mebel' | 'Yoritish' | 'Dekor';
  isFeatured?: boolean;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  isNew?: boolean;
  rating: number;
  reviewsCount: number;
  soldCount: number;
  image: string;
  gallery?: string[];
  description: string;
  colors: { name: string; hex: string }[];
  materials: { name: string; sub: string; image: string }[];
  dimensions: { height: string; width: string; depth: string };
  compareSpecs: {
    type: string;
    size: string;
    material: string;
    colorDots: string[];
    style: string;
    weight: string;
    warranty: string;
    available: boolean;
  };
}

export interface CartItem {
  productId: string;
  quantity: number;
  selected: boolean;
}

export interface UserAddress {
  id: string;
  label: string;
  icon: 'home' | 'work' | 'pin';
  recipient: string;
  address: string;
  phone: string;
  isDefault?: boolean;
}

export interface CustomerOrderItem {
  productId: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CustomerOrder {
  id: string;
  date: string;
  productName: string;
  subtitle: string;
  totalUzs: string;
  status: 'Yetkazildi' | 'Jarayonda' | 'Yetkazib berilmoqda' | 'Bekor qilingan';
  image: string;
  colorName?: string;
  colorHex?: string;
  items?: CustomerOrderItem[];
  addressText?: string;
  paymentLabel?: string;
  shippingLabel?: string;
  subtotalUsd?: number;
  discountUsd?: number;
  deliveryUsd?: number;
  totalUsd?: number;
  promoCode?: string;
}

export interface RegisteredUser {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  gender: 'Erkak' | 'Ayol';
  avatar: string;
  registeredAt: string;
}

export interface RoomCategory {
  id: string;
  name: string;
  count: string;
  image: string;
  filter: string;
}

export interface AdminProductItem {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'Faol' | 'Nofaol';
  image: string;
  brand: string;
  minStock: number;
  storeProductId?: string;
  discountPercent?: number;
  description?: string;
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface AdminCategoryItem {
  id: number;
  name: string;
  slug: string;
  description: string;
  products: number;
  status: 'Faol' | 'Nofaol';
  image: string;
  storeFilter?: string;
}

export interface AdminCustomerItem {
  id: number;
  cid: string;
  name: string;
  phone: string;
  email: string;
  orders: number;
  total: string;
  status: 'Faol' | 'Nofaol';
  group: 'VIP' | 'Oddiy';
  avatar: string;
  address: string;
  joined: string;
  lastSeen: string;
  avg: string;
  rating: string;
}

export interface AdminOrderItem {
  id: string;
  customer: string;
  phone: string;
  email: string;
  address: string;
  total: string;
  payment: string;
  status: 'Bajarilgan' | 'Yetkazilmoqda' | 'Jarayonda' | 'Bekor qilingan';
  date: string;
  items?: CustomerOrderItem[];
}

export interface AdminPromoItem {
  id: number;
  code: string;
  discount: string;
  minOrder: string;
  used: string;
  expires: string;
  status: 'Faol' | 'Yakunlangan';
}

export interface AdminInquiryItem {
  id: number;
  code: string;
  customer: string;
  avatar: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
  fullMessage: string;
  reply: string;
  priority: 'Yuqori' | 'O‘rtacha' | 'Past';
  status: 'Yangi' | 'Ko‘rib chiqilmoqda' | 'Hal qilinmagan' | 'Yakunlangan';
  date: string;
}

export interface CustomerNotificationItem {
  id: string;
  group: 'Buyurtmalar' | 'Aksiyalar' | 'Tizim';
  iconType: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  thumb?: string;
}
