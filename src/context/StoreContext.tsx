import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ADMIN_CATEGORIES,
  ADMIN_CUSTOMERS,
  ADMIN_INQUIRIES,
  ADMIN_ORDERS,
  ADMIN_PRODUCTS,
  ADMIN_PROMO_CODES,
} from '../data/adminData';
import {
  CUSTOMER_NOTIFICATIONS,
  CUSTOMER_ORDERS,
  ROOM_CATEGORIES,
  STORE_PRODUCTS,
} from '../data/storeData';
import type {
  AdminCategoryItem,
  AdminCustomerItem,
  AdminInquiryItem,
  AdminOrderItem,
  AdminProductItem,
  AdminPromoItem,
  CartItem,
  CustomerNotificationItem,
  CustomerOrder,
  CustomerOrderItem,
  RegisteredUser,
  RoomCategory,
  StoreProduct,
} from '../types';

const LS_USER = 'ss_user_v1';
const LS_AUTH = 'ss_auth_status_v1';
const LS_PRODUCTS = 'ss_store_products_v2';
const LS_ADMIN_PRODUCTS = 'ss_admin_products_v2';
const LS_ADMIN_CATS = 'ss_admin_cats_v2';
const LS_ROOM_CATS = 'ss_room_cats_v2';
const LS_CUSTOMERS = 'ss_admin_customers_v2';
const LS_CUSTOMER_ORDERS = 'ss_customer_orders_v2';
const LS_ADMIN_ORDERS = 'ss_admin_orders_v2';
const LS_PROMOS = 'ss_admin_promos_v2';
const LS_INQUIRIES = 'ss_admin_inquiries_v2';
const LS_NOTIFS = 'ss_customer_notifs_v2';

function readLS<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, val: T) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors cleanly (e.g. large custom uploaded data URLs)
  }
}

export function normalizeUzPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('998') && digits.length >= 12) {
    const d = digits.slice(3, 12);
    return `+998 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`.trim();
  }
  if (digits.length === 9) {
    return `+998 ${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)}`.trim();
  }
  return raw.trim().startsWith('+') ? raw.trim() : `+${digits}`;
}

function mapAdminCategoryToStore(cat: string): {
  category: StoreProduct['category'];
  uzCategory: StoreProduct['uzCategory'];
  savedGroup: StoreProduct['savedGroup'];
} {
  const low = cat.toLowerCase();
  if (low.includes('divan')) return { category: 'Sofas', uzCategory: 'Divanlar', savedGroup: 'Mebel' };
  if (low.includes('kreslo') || low.includes('stul')) return { category: 'Chairs', uzCategory: 'Kreslolar', savedGroup: 'Mebel' };
  if (low.includes('yotoq')) return { category: 'Bedroom', uzCategory: 'Yotoqlar', savedGroup: 'Mebel' };
  if (low.includes('saqla') || low.includes('javon')) return { category: 'Storage', uzCategory: 'Saqlash', savedGroup: 'Mebel' };
  if (low.includes('yorit') || low.includes('chiroq')) return { category: 'Lighting', uzCategory: 'Yoritish', savedGroup: 'Yoritish' };
  if (low.includes('dekor') || low.includes('aksessuar')) return { category: 'Decor', uzCategory: 'Dekor', savedGroup: 'Dekor' };
  if (low.includes('stol') || low.includes('oshxona')) return { category: 'Tables', uzCategory: 'Stollar', savedGroup: 'Mebel' };
  return { category: cat, uzCategory: cat, savedGroup: 'Mebel' };
}

export interface ProductSaveInput {
  name: string;
  sku: string;
  description: string;
  category: string;
  brand: string;
  priceSom: number;
  discountPercent: number;
  stock: number;
  minStock: number;
  status: 'Faol' | 'Nofaol';
  image: string;
  isFeatured: boolean;
  isNew: boolean;
  specs: string[];
}

export interface CategorySaveInput {
  name: string;
  slug: string;
  description: string;
  status: 'Faol' | 'Nofaol';
  image: string;
}

export type AuthStatus = 'new' | 'guest' | 'registered';

interface StoreContextValue {
  // Auth & User
  currentUser: RegisteredUser | null;
  authStatus: AuthStatus;
  registerUser: (input: { fullName: string; phone: string; email?: string; city?: string }) => RegisteredUser;
  loginUser: (input: { identifier: string }) => RegisteredUser | null;
  updateUserProfile: (patch: Partial<RegisteredUser>) => void;
  dismissWelcome: () => void;
  logoutUser: () => void;

  // Products & Sync
  storeProducts: StoreProduct[];
  adminProducts: AdminProductItem[];
  editingProductId: number | null;
  setEditingProductId: (id: number | null) => void;
  saveAdminProduct: (input: ProductSaveInput, editId?: number | null) => void;
  duplicateAdminProduct: (id: number) => void;
  deleteAdminProduct: (id: number) => void;

  // Categories
  adminCategories: AdminCategoryItem[];
  roomCategories: RoomCategory[];
  addAdminCategory: (input: CategorySaveInput) => void;
  updateAdminCategory: (id: number, input: CategorySaveInput) => void;
  duplicateAdminCategory: (id: number) => void;
  deleteAdminCategory: (id: number) => void;

  // Customers
  adminCustomers: AdminCustomerItem[];
  selectedAdminCustomerId: number;
  setSelectedAdminCustomerId: (id: number) => void;
  addAdminCustomer: (input: { name: string; phone: string; email?: string; address?: string }) => void;
  deleteAdminCustomer: (id: number) => void;

  // Orders & Promos
  customerOrders: CustomerOrder[];
  selectedCustomerOrderId: string;
  setSelectedCustomerOrderId: (id: string) => void;
  adminOrders: AdminOrderItem[];
  selectedAdminOrderId: string;
  setSelectedAdminOrderId: (id: string) => void;
  lastPlacedOrder: CustomerOrder | null;
  promoCodes: AdminPromoItem[];
  addPromoCode: (input: { code: string; discount: string; minOrder: string }) => void;
  placeOrder: (input: {
    cart: CartItem[];
    addressText: string;
    shippingMethod: 'standard' | 'express';
    payMethod: 'card' | 'click' | 'apelsin' | 'cash';
    promoCode?: string;
    discountPercent?: number;
  }) => CustomerOrder | null;
  updateAdminOrderStatus: (id: string, status: AdminOrderItem['status']) => void;

  // Inquiries & Notifications
  adminInquiries: AdminInquiryItem[];
  submitContactInquiry: (input: { name: string; phone: string; topic: string; message: string }) => void;
  updateAdminInquiry: (id: number, patch: Partial<AdminInquiryItem>) => void;
  customerNotifications: {
    bugun: CustomerNotificationItem[];
    kecha: CustomerNotificationItem[];
    oldingi: CustomerNotificationItem[];
  };
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadNotificationsCount: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<RegisteredUser | null>(() => readLS(LS_USER, null));
  const [authStatus, setAuthStatus] = useState<AuthStatus>(() => {
    const savedUser = readLS<RegisteredUser | null>(LS_USER, null);
    if (savedUser) return 'registered';
    return readLS<AuthStatus>(LS_AUTH, 'new');
  });

  const [storeProducts, setStoreProducts] = useState<StoreProduct[]>(() => {
    const saved = readLS<StoreProduct[]>(LS_PRODUCTS, STORE_PRODUCTS);
    return saved.length >= STORE_PRODUCTS.length ? saved : STORE_PRODUCTS;
  });
  const [adminProducts, setAdminProducts] = useState<AdminProductItem[]>(() =>
    readLS<AdminProductItem[]>(LS_ADMIN_PRODUCTS, ADMIN_PRODUCTS)
  );
  const [editingProductId, setEditingProductId] = useState<number | null>(null);

  const [adminCategories, setAdminCategories] = useState<AdminCategoryItem[]>(() =>
    readLS<AdminCategoryItem[]>(LS_ADMIN_CATS, ADMIN_CATEGORIES)
  );
  const [roomCategories, setRoomCategories] = useState<RoomCategory[]>(() =>
    readLS<RoomCategory[]>(LS_ROOM_CATS, ROOM_CATEGORIES)
  );

  const [adminCustomers, setAdminCustomers] = useState<AdminCustomerItem[]>(() =>
    readLS<AdminCustomerItem[]>(LS_CUSTOMERS, ADMIN_CUSTOMERS)
  );
  const [selectedAdminCustomerId, setSelectedAdminCustomerId] = useState<number>(ADMIN_CUSTOMERS[1].id);

  const [customerOrders, setCustomerOrders] = useState<CustomerOrder[]>(() =>
    readLS<CustomerOrder[]>(LS_CUSTOMER_ORDERS, CUSTOMER_ORDERS)
  );
  const [selectedCustomerOrderId, setSelectedCustomerOrderId] = useState<string>(CUSTOMER_ORDERS[0].id);

  const [adminOrders, setAdminOrders] = useState<AdminOrderItem[]>(() =>
    readLS<AdminOrderItem[]>(LS_ADMIN_ORDERS, ADMIN_ORDERS)
  );
  const [selectedAdminOrderId, setSelectedAdminOrderId] = useState<string>(ADMIN_ORDERS[1].id);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<CustomerOrder | null>(null);

  const [promoCodes, setPromoCodes] = useState<AdminPromoItem[]>(() =>
    readLS<AdminPromoItem[]>(LS_PROMOS, ADMIN_PROMO_CODES)
  );
  const [adminInquiries, setAdminInquiries] = useState<AdminInquiryItem[]>(() =>
    readLS<AdminInquiryItem[]>(LS_INQUIRIES, ADMIN_INQUIRIES as AdminInquiryItem[])
  );
  const [customerNotifications, setCustomerNotifications] = useState<{
    bugun: CustomerNotificationItem[];
    kecha: CustomerNotificationItem[];
    oldingi: CustomerNotificationItem[];
  }>(() => readLS(LS_NOTIFS, CUSTOMER_NOTIFICATIONS as {
    bugun: CustomerNotificationItem[];
    kecha: CustomerNotificationItem[];
    oldingi: CustomerNotificationItem[];
  }));

  useEffect(() => {
    if (currentUser) writeLS(LS_USER, currentUser);
    else if (typeof window !== 'undefined') window.localStorage.removeItem(LS_USER);
  }, [currentUser]);
  useEffect(() => writeLS(LS_AUTH, authStatus), [authStatus]);
  useEffect(() => writeLS(LS_PRODUCTS, storeProducts), [storeProducts]);
  useEffect(() => writeLS(LS_ADMIN_PRODUCTS, adminProducts), [adminProducts]);
  useEffect(() => writeLS(LS_ADMIN_CATS, adminCategories), [adminCategories]);
  useEffect(() => writeLS(LS_ROOM_CATS, roomCategories), [roomCategories]);
  useEffect(() => writeLS(LS_CUSTOMERS, adminCustomers), [adminCustomers]);
  useEffect(() => writeLS(LS_CUSTOMER_ORDERS, customerOrders), [customerOrders]);
  useEffect(() => writeLS(LS_ADMIN_ORDERS, adminOrders), [adminOrders]);
  useEffect(() => writeLS(LS_PROMOS, promoCodes), [promoCodes]);
  useEffect(() => writeLS(LS_INQUIRIES, adminInquiries), [adminInquiries]);
  useEffect(() => writeLS(LS_NOTIFS, customerNotifications), [customerNotifications]);

  const registerUser: StoreContextValue['registerUser'] = ({ fullName, phone, email, city }) => {
    const formattedPhone = normalizeUzPhone(phone);
    const cleanName = fullName.trim();
    const safeEmail =
      (email || '').trim() ||
      `${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'mijoz'}@seatspace.uz`;
    const nowLabel = 'Bugun, ' + new Date().toTimeString().slice(0, 5);
    const newUser: RegisteredUser = {
      id: `usr-${Date.now()}`,
      fullName: cleanName,
      phone: formattedPhone,
      email: safeEmail,
      city: city?.trim() || 'Toshkent, O‘zbekiston',
      gender: 'Erkak',
      avatar: '/assets/avatar_abdulaziz.jpg',
      registeredAt: nowLabel,
    };
    setCurrentUser(newUser);
    setAuthStatus('registered');

    setAdminCustomers((prev) => {
      const existing = prev.find(
        (c) =>
          c.phone.replace(/\D/g, '').slice(-9) === formattedPhone.replace(/\D/g, '').slice(-9) ||
          c.name.toLowerCase() === cleanName.toLowerCase()
      );
      if (existing) {
        setSelectedAdminCustomerId(existing.id);
        return prev.map((c) =>
          c.id === existing.id ? { ...c, name: cleanName, phone: formattedPhone, lastSeen: nowLabel } : c
        );
      }
      const nextId = Math.max(0, ...prev.map((c) => c.id)) + 1;
      const newCust: AdminCustomerItem = {
        id: nextId,
        cid: `#C-${1023 + nextId}`,
        name: cleanName,
        phone: formattedPhone,
        email: safeEmail,
        orders: 0,
        total: '0 so‘m',
        status: 'Faol',
        group: 'Oddiy',
        avatar: '/assets/avatar_c3.jpg',
        address: city?.trim() || 'Toshkent, O‘zbekiston',
        joined: 'Bugun',
        lastSeen: nowLabel,
        avg: '0 so‘m',
        rating: '5.0',
      };
      setSelectedAdminCustomerId(newCust.id);
      return [newCust, ...prev];
    });

    return newUser;
  };

  const loginUser: StoreContextValue['loginUser'] = ({ identifier }) => {
    const clean = identifier.trim();
    if (!clean) return null;
    const normDigits = clean.replace(/\D/g, '').slice(-9);
    const matched = adminCustomers.find(
      (c) =>
        (normDigits.length >= 7 && c.phone.replace(/\D/g, '').includes(normDigits)) ||
        c.email.toLowerCase() === clean.toLowerCase() ||
        c.name.toLowerCase() === clean.toLowerCase()
    );
    if (matched) {
      const logged: RegisteredUser = {
        id: matched.cid,
        fullName: matched.name,
        phone: matched.phone,
        email: matched.email,
        city: matched.address,
        gender: 'Erkak',
        avatar: matched.avatar,
        registeredAt: matched.joined,
      };
      setCurrentUser(logged);
      setAuthStatus('registered');
      return logged;
    }
    if (normDigits.length >= 7) {
      return registerUser({ fullName: 'Yangi mijoz', phone: clean });
    }
    const logged: RegisteredUser = {
      id: `usr-${Date.now()}`,
      fullName: clean.includes('@') ? clean.split('@')[0] : clean,
      phone: '+998 90 123 45 67',
      email: clean.includes('@') ? clean : `${clean.toLowerCase().replace(/\s+/g, '')}@mail.com`,
      city: 'Toshkent, O‘zbekiston',
      gender: 'Erkak',
      avatar: '/assets/avatar_abdulaziz.jpg',
      registeredAt: 'Bugun',
    };
    setCurrentUser(logged);
    setAuthStatus('registered');
    return logged;
  };

  const updateUserProfile = (patch: Partial<RegisteredUser>) => {
    setCurrentUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...patch };
      setAdminCustomers((custs) =>
        custs.map((c) =>
          c.cid === prev.id || c.phone === prev.phone
            ? {
                ...c,
                name: updated.fullName,
                phone: updated.phone,
                email: updated.email,
                address: updated.city,
              }
            : c
        )
      );
      return updated;
    });
  };

  const dismissWelcome = () => {
    if (!currentUser) setAuthStatus('guest');
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setAuthStatus('guest');
  };

  const saveAdminProduct = (input: ProductSaveInput, editId?: number | null) => {
    const cleanName = input.name.trim() || 'Yangi mebel';
    const mapped = mapAdminCategoryToStore(input.category);
    const discountedSom = Math.round(input.priceSom * (1 - (input.discountPercent || 0) / 100));
    const usdPrice = Math.max(15, Math.round(discountedSom / 12500));
    const usdOld = input.discountPercent > 0 ? Math.max(usdPrice + 10, Math.round(input.priceSom / 12500)) : undefined;

    if (editId) {
      let linkedStoreId: string | undefined;
      setAdminProducts((prev) =>
        prev.map((p) => {
          if (p.id !== editId) return p;
          linkedStoreId = p.storeProductId || `admin-${p.sku.toLowerCase()}`;
          return {
            ...p,
            name: cleanName,
            sku: input.sku.trim() || p.sku,
            category: input.category,
            brand: input.brand,
            price: discountedSom,
            stock: input.stock,
            minStock: input.minStock,
            status: input.status,
            image: input.image || p.image,
            discountPercent: input.discountPercent,
            description: input.description,
            isFeatured: input.isFeatured,
            isNew: input.isNew,
            storeProductId: linkedStoreId,
          };
        })
      );

      if (linkedStoreId) {
        setStoreProducts((prev) => {
          const exists = prev.some((sp) => sp.id === linkedStoreId);
          if (input.status === 'Nofaol') {
            return prev.filter((sp) => sp.id !== linkedStoreId);
          }
          if (exists) {
            return prev.map((sp) =>
              sp.id === linkedStoreId
                ? {
                    ...sp,
                    name: cleanName,
                    subtitle: `${input.brand} • ${input.specs[0] || input.category}`,
                    category: mapped.category,
                    uzCategory: mapped.uzCategory,
                    savedGroup: mapped.savedGroup,
                    price: usdPrice,
                    oldPrice: usdOld,
                    discountPercent: input.discountPercent || undefined,
                    isNew: input.isNew,
                    isFeatured: input.isFeatured,
                    image: input.image || sp.image,
                    description: input.description,
                  }
                : sp
            );
          }
          const createdStore: StoreProduct = {
            id: linkedStoreId!,
            name: cleanName,
            subtitle: `${input.brand} • ${input.specs[0] || input.category}`,
            category: mapped.category,
            uzCategory: mapped.uzCategory,
            savedGroup: mapped.savedGroup,
            price: usdPrice,
            oldPrice: usdOld,
            discountPercent: input.discountPercent || undefined,
            isNew: input.isNew,
            isFeatured: input.isFeatured,
            rating: 4.9,
            reviewsCount: 18,
            soldCount: 25,
            image: input.image || '/assets/prod_terracotta_chair.jpg',
            description: input.description || cleanName,
            colors: [{ name: 'Tabiiy', hex: '#A5481B' }],
            materials: [{ name: 'Premium', sub: input.brand, image: '/assets/mat_boucle.jpg' }],
            dimensions: { height: '85 cm', width: '90 cm', depth: '80 cm' },
            compareSpecs: {
              type: input.category,
              size: '90 × 80 × 85',
              material: input.specs[0] || 'Yog‘och / Mato',
              colorDots: ['#A5481B', '#DFD0C0'],
              style: 'Modern',
              weight: '28 kg',
              warranty: '24 oy',
              available: input.stock > 0,
            },
          };
          return [createdStore, ...prev];
        });
      }
      return;
    }

    const nextId = Math.max(0, ...adminProducts.map((p) => p.id)) + 1;
    const sku = input.sku.trim() || `SS-${String(nextId).padStart(3, '0')}`;
    const storeId = `custom-${Date.now()}`;
    const newAdminItem: AdminProductItem = {
      id: nextId,
      sku,
      name: cleanName,
      category: input.category,
      price: discountedSom,
      stock: input.stock,
      status: input.status,
      image: input.image || '/assets/prod_terracotta_chair.jpg',
      brand: input.brand,
      minStock: input.minStock,
      storeProductId: storeId,
      discountPercent: input.discountPercent,
      description: input.description,
      isFeatured: input.isFeatured,
      isNew: input.isNew,
    };
    setAdminProducts((prev) => [newAdminItem, ...prev]);

    if (input.status === 'Faol') {
      const newStoreProd: StoreProduct = {
        id: storeId,
        name: cleanName,
        subtitle: `${input.brand} • ${input.specs[0] || input.category}`,
        category: mapped.category,
        uzCategory: mapped.uzCategory,
        savedGroup: mapped.savedGroup,
        price: usdPrice,
        oldPrice: usdOld,
        discountPercent: input.discountPercent || undefined,
        isNew: true,
        isFeatured: input.isFeatured,
        rating: 4.9,
        reviewsCount: 1,
        soldCount: 1,
        image: newAdminItem.image,
        description: input.description || `${cleanName} — Seat & Space yangi kolleksiyasidan.`,
        colors: [
          { name: 'Terrakota', hex: '#A5481B' },
          { name: 'Krem', hex: '#E9DFD3' },
        ],
        materials: [{ name: 'Premium', sub: input.brand, image: '/assets/mat_boucle.jpg' }],
        dimensions: { height: '85 cm', width: '90 cm', depth: '80 cm' },
        compareSpecs: {
          type: input.category,
          size: '90 × 80 × 85',
          material: input.specs[0] || 'Tabiiy material',
          colorDots: ['#A5481B', '#E9DFD3'],
          style: 'Modern',
          weight: '28 kg',
          warranty: '24 oy',
          available: input.stock > 0,
        },
      };
      setStoreProducts((prev) => [newStoreProd, ...prev]);
    }
  };

  const duplicateAdminProduct = (id: number) => {
    const src = adminProducts.find((p) => p.id === id);
    if (!src) return;
    const nextId = Math.max(0, ...adminProducts.map((p) => p.id)) + 1;
    const copyStoreId = src.storeProductId ? `${src.storeProductId}-copy-${nextId}` : `copy-${nextId}`;
    const copyItem: AdminProductItem = {
      ...src,
      id: nextId,
      name: `${src.name} (nusxa)`,
      sku: `SS-${String(nextId).padStart(3, '0')}`,
      storeProductId: copyStoreId,
    };
    setAdminProducts((prev) => [copyItem, ...prev]);
    if (src.storeProductId) {
      const spSrc = storeProducts.find((sp) => sp.id === src.storeProductId);
      if (spSrc) {
        setStoreProducts((prev) => [{ ...spSrc, id: copyStoreId, name: copyItem.name }, ...prev]);
      }
    }
  };

  const deleteAdminProduct = (id: number) => {
    const target = adminProducts.find((p) => p.id === id);
    setAdminProducts((prev) => prev.filter((p) => p.id !== id));
    if (target?.storeProductId) {
      setStoreProducts((prev) => prev.filter((sp) => sp.id !== target.storeProductId));
    }
  };

  const addAdminCategory = (input: CategorySaveInput) => {
    const cleanName = input.name.trim() || 'Yangi kategoriya';
    const nextId = Math.max(0, ...adminCategories.map((c) => c.id)) + 1;
    const mapped = mapAdminCategoryToStore(cleanName);
    const newCat: AdminCategoryItem = {
      id: nextId,
      name: cleanName,
      slug: `/${input.slug.trim().replace(/^\/+/, '') || cleanName.toLowerCase().replace(/\s+/g, '-')}`,
      description: input.description.trim() || `${cleanName} toifasidagi mahsulotlar`,
      products: 1,
      status: input.status,
      image: input.image || '/assets/cat_living.jpg',
      storeFilter: mapped.category === cleanName ? cleanName : mapped.category,
    };
    setAdminCategories((prev) => [...prev, newCat]);
    if (input.status === 'Faol') {
      const newRoom: RoomCategory = {
        id: `cat-${nextId}`,
        name: cleanName,
        count: '12 mahsulot',
        image: newCat.image,
        filter: newCat.storeFilter || cleanName,
      };
      setRoomCategories((prev) => [...prev, newRoom]);
    }
  };

  const updateAdminCategory = (id: number, input: CategorySaveInput) => {
    const cleanName = input.name.trim();
    if (!cleanName) return;
    setAdminCategories((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              name: cleanName,
              slug: `/${input.slug.trim().replace(/^\/+/, '') || c.slug.replace('/', '')}`,
              description: input.description,
              status: input.status,
              image: input.image || c.image,
            }
          : c
      )
    );
    setRoomCategories((prev) =>
      prev.map((rc) =>
        rc.id === `cat-${id}` ? { ...rc, name: cleanName, image: input.image || rc.image } : rc
      )
    );
  };

  const duplicateAdminCategory = (id: number) => {
    const src = adminCategories.find((c) => c.id === id);
    if (!src) return;
    addAdminCategory({
      name: `${src.name} (nusxa)`,
      slug: `${src.slug.replace('/', '')}-copy`,
      description: src.description,
      status: src.status,
      image: src.image,
    });
  };

  const deleteAdminCategory = (id: number) => {
    setAdminCategories((prev) => prev.filter((c) => c.id !== id));
    setRoomCategories((prev) => prev.filter((rc) => rc.id !== `cat-${id}`));
  };

  const addAdminCustomer: StoreContextValue['addAdminCustomer'] = ({ name, phone, email, address }) => {
    const nextId = Math.max(0, ...adminCustomers.map((c) => c.id)) + 1;
    const formattedPhone = normalizeUzPhone(phone);
    const newCust: AdminCustomerItem = {
      id: nextId,
      cid: `#C-${1023 + nextId}`,
      name: name.trim(),
      phone: formattedPhone,
      email: email?.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '')}@mail.com`,
      orders: 0,
      total: '0 so‘m',
      status: 'Faol',
      group: 'Oddiy',
      avatar: '/assets/avatar_c3.jpg',
      address: address?.trim() || 'Toshkent, O‘zbekiston',
      joined: 'Bugun',
      lastSeen: 'Hozir',
      avg: '0 so‘m',
      rating: '5.0',
    };
    setAdminCustomers((prev) => [newCust, ...prev]);
    setSelectedAdminCustomerId(newCust.id);
  };

  const deleteAdminCustomer = (id: number) => {
    setAdminCustomers((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (selectedAdminCustomerId === id && next[0]) setSelectedAdminCustomerId(next[0].id);
      return next;
    });
  };

  const addPromoCode: StoreContextValue['addPromoCode'] = ({ code, discount, minOrder }) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    const nextId = Math.max(0, ...promoCodes.map((p) => p.id)) + 1;
    setPromoCodes((prev) => [
      {
        id: nextId,
        code: clean,
        discount: discount.includes('%') ? discount : `${discount}%`,
        minOrder: minOrder || '500,000 so‘m',
        used: '0 / 200',
        expires: '31 Yan, 2027',
        status: 'Faol',
      },
      ...prev,
    ]);
  };

  const placeOrder: StoreContextValue['placeOrder'] = ({
    cart,
    addressText,
    shippingMethod,
    payMethod,
    promoCode,
    discountPercent = 0,
  }) => {
    const chosen = cart
      .filter((c) => c.selected)
      .map((ci) => {
        const prod = storeProducts.find((p) => p.id === ci.productId);
        return prod
          ? ({
              productId: prod.id,
              name: prod.name,
              subtitle: prod.subtitle,
              price: prod.price,
              quantity: ci.quantity,
              image: prod.image,
            } as CustomerOrderItem)
          : null;
      })
      .filter((x): x is CustomerOrderItem => Boolean(x));

    if (chosen.length === 0) return null;

    const subtotalUsd = chosen.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const discountUsd = discountPercent > 0 ? Math.round((subtotalUsd * discountPercent) / 100) : 0;
    const deliveryUsd = shippingMethod === 'express' ? 99 : 49;
    const totalUsd = Math.max(0, subtotalUsd - discountUsd + deliveryUsd);
    const totalSom = `${(totalUsd * 12500).toLocaleString('en-US')} so‘m`;
    const orderId = `#SS-${Math.floor(10000 + Math.random() * 89999)}`;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const dateLabel = `Bugun, ${nowTime}`;
    const paymentLabel =
      payMethod === 'card'
        ? 'Karta (Online)'
        : payMethod === 'click'
        ? 'Click / Payme'
        : payMethod === 'apelsin'
        ? 'Apelsin'
        : 'Naqd pul';
    const shippingLabel = shippingMethod === 'express' ? 'Tezkor yetkazib berish (1 kun)' : 'Standart yetkazib berish';
    const qtySum = chosen.reduce((s, x) => s + x.quantity, 0);

    const newCustomerOrder: CustomerOrder = {
      id: orderId,
      date: dateLabel,
      productName: chosen.length === 1 ? chosen[0].name : `${chosen[0].name} +${chosen.length - 1}`,
      subtitle: `${qtySum} dona`,
      totalUzs: `${(totalUsd * 12500).toLocaleString('ru-RU')} so‘m`,
      status: 'Jarayonda',
      image: chosen[0].image,
      items: chosen,
      addressText,
      paymentLabel,
      shippingLabel,
      subtotalUsd,
      discountUsd,
      deliveryUsd,
      totalUsd,
      promoCode,
    };

    const customerName = currentUser?.fullName || 'Mehmon mijoz';
    const customerPhone = currentUser?.phone || '+998 90 123 45 67';
    const customerEmail = currentUser?.email || 'mijoz@seatspace.uz';

    const newAdminOrder: AdminOrderItem = {
      id: orderId,
      customer: customerName,
      phone: customerPhone,
      email: customerEmail,
      address: addressText,
      total: totalSom,
      payment: payMethod === 'cash' ? 'Naqd' : 'Karta',
      status: 'Jarayonda',
      date: dateLabel,
      items: chosen,
    };

    setCustomerOrders((prev) => [newCustomerOrder, ...prev]);
    setSelectedCustomerOrderId(orderId);
    setLastPlacedOrder(newCustomerOrder);

    setAdminOrders((prev) => [newAdminOrder, ...prev]);
    setSelectedAdminOrderId(orderId);

    setAdminCustomers((prev) =>
      prev.map((c) =>
        c.phone === customerPhone || c.name === customerName
          ? { ...c, orders: c.orders + 1, lastSeen: dateLabel }
          : c
      )
    );

    setCustomerNotifications((prev) => ({
      ...prev,
      bugun: [
        {
          id: `n-${Date.now()}`,
          group: 'Buyurtmalar',
          iconType: 'package',
          title: `Buyurtma qabul qilindi (${orderId})`,
          body: `${chosen[0].name} va ${qtySum} ta mahsulot rasmiylashtirildi.`,
          time: nowTime,
          unread: true,
        },
        ...prev.bugun,
      ],
    }));

    return newCustomerOrder;
  };

  const updateAdminOrderStatus = (id: string, status: AdminOrderItem['status']) => {
    setAdminOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    const mappedCustomerStatus: CustomerOrder['status'] =
      status === 'Bajarilgan'
        ? 'Yetkazildi'
        : status === 'Yetkazilmoqda'
        ? 'Yetkazib berilmoqda'
        : status === 'Bekor qilingan'
        ? 'Bekor qilingan'
        : 'Jarayonda';
    setCustomerOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: mappedCustomerStatus } : o)));
  };

  const submitContactInquiry: StoreContextValue['submitContactInquiry'] = ({
    name,
    phone,
    topic,
    message,
  }) => {
    const nextId = Math.max(0, ...adminInquiries.map((i) => i.id)) + 1;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const cleanMsg = message.trim() || 'Mebel bo‘yicha ma’lumot kerak edi.';
    const newInq: AdminInquiryItem = {
      id: nextId,
      code: `#INQ-${1427 + nextId}`,
      customer: name.trim() || currentUser?.fullName || 'Mijoz',
      avatar: currentUser?.avatar || '/assets/avatar_c1.jpg',
      phone: normalizeUzPhone(phone || currentUser?.phone || '+998 90 123 45 67'),
      email: currentUser?.email || 'mijoz@seatspace.uz',
      topic: topic.trim() || 'Mahsulot bo‘yicha savol',
      message: cleanMsg.length > 36 ? `${cleanMsg.slice(0, 36)}...` : cleanMsg,
      fullMessage: cleanMsg,
      reply: '',
      priority: 'Yuqori',
      status: 'Yangi',
      date: `Bugun, ${nowTime}`,
    };
    setAdminInquiries((prev) => [newInq, ...prev]);
  };

  const updateAdminInquiry: StoreContextValue['updateAdminInquiry'] = (id, patch) => {
    setAdminInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, ...patch } : inq)));
  };

  const markNotificationRead = (id: string) => {
    setCustomerNotifications((prev) => ({
      bugun: prev.bugun.map((n) => (n.id === id ? { ...n, unread: false } : n)),
      kecha: prev.kecha.map((n) => (n.id === id ? { ...n, unread: false } : n)),
      oldingi: prev.oldingi.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setCustomerNotifications((prev) => ({
      bugun: prev.bugun.map((n) => ({ ...n, unread: false })),
      kecha: prev.kecha.map((n) => ({ ...n, unread: false })),
      oldingi: prev.oldingi.map((n) => ({ ...n, unread: false })),
    }));
  };

  const unreadNotificationsCount =
    customerNotifications.bugun.filter((n) => n.unread).length +
    customerNotifications.kecha.filter((n) => n.unread).length +
    customerNotifications.oldingi.filter((n) => n.unread).length;

  return (
    <StoreContext.Provider
      value={{
        currentUser,
        authStatus,
        registerUser,
        loginUser,
        updateUserProfile,
        dismissWelcome,
        logoutUser,
        storeProducts,
        adminProducts,
        editingProductId,
        setEditingProductId,
        saveAdminProduct,
        duplicateAdminProduct,
        deleteAdminProduct,
        adminCategories,
        roomCategories,
        addAdminCategory,
        updateAdminCategory,
        duplicateAdminCategory,
        deleteAdminCategory,
        adminCustomers,
        selectedAdminCustomerId,
        setSelectedAdminCustomerId,
        addAdminCustomer,
        deleteAdminCustomer,
        customerOrders,
        selectedCustomerOrderId,
        setSelectedCustomerOrderId,
        adminOrders,
        selectedAdminOrderId,
        setSelectedAdminOrderId,
        lastPlacedOrder,
        promoCodes,
        addPromoCode,
        placeOrder,
        updateAdminOrderStatus,
        adminInquiries,
        submitContactInquiry,
        updateAdminInquiry,
        customerNotifications,
        markNotificationRead,
        markAllNotificationsRead,
        unreadNotificationsCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
