import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { INITIAL_ADDRESSES } from './data/storeData';
import type {
  AdminScreenId,
  AppMode,
  CartItem,
  CustomerScreenId,
  StoreProduct,
  UserAddress,
} from './types';
import { useAppPrefs } from './i18n/AppPrefsContext';
import { useStore } from './context/StoreContext';
import { WelcomeSignupModal } from './components/WelcomeSignupModal';
import { MobileShell } from './mobile/MobileShell';
import { StorefrontScreens } from './mobile/screens/StorefrontScreens';
import { CheckoutScreens } from './mobile/screens/CheckoutScreens';
import { AuthScreens } from './mobile/screens/AuthScreens';
import { AccountScreens } from './mobile/screens/AccountScreens';
import { AdminShell } from './admin/AdminShell';
import { DashboardScreen } from './admin/screens/DashboardScreen';
import { AdminProductFormScreen, AdminProductsScreen } from './admin/screens/ProductsScreens';
import {
  AdminAddCategoryScreen,
  AdminBrandsScreen,
  AdminCategoriesScreen,
  AdminInventoryScreen,
} from './admin/screens/CategoriesBrandsScreens';
import {
  AdminCustomerDetailsScreen,
  AdminCustomersScreen,
  AdminOrderDetailsScreen,
  AdminOrdersScreen,
} from './admin/screens/OrdersCustomersScreens';
import {
  AdminBannersScreen,
  AdminDeliveryScreen,
  AdminDiscountsScreen,
  AdminInquiriesScreen,
  AdminPaymentsScreen,
} from './admin/screens/MarketingSupportScreens';
import {
  AdminActivityLogsScreen,
  AdminProfileSettingsScreen,
  AdminReportsScreen,
  AdminSettingsScreen,
  AdminUsersScreen,
} from './admin/screens/AnalyticsSystemScreens';

const ADMIN_HEADERS: Record<
  AdminScreenId,
  { title: string; sub: string; search?: string }
> = {
  dashboard: { title: 'Boshqaruv paneli', sub: 'Do‘kon faoliyati bo‘yicha umumiy ma’lumot', search: 'Qidirish...' },
  products: { title: 'Mahsulotlar', sub: 'Mahsulotlarni qo‘shish, tahrirlash va boshqarish', search: 'Mahsulot qidirish...' },
  'add-product': { title: 'Yangi mahsulot qo‘shish', sub: 'Do‘koningizga yangi mahsulot qo‘shing' },
  'edit-product': { title: 'Mahsulotni tahrirlash', sub: 'Ma’lumotlarni yangilash va saqlash' },
  categories: { title: 'Kategoriyalar', sub: 'Mahsulot kategoriyalarini boshqarish', search: 'Kategoriya qidirish...' },
  'add-category': { title: 'Yangi kategoriya qo‘shish', sub: 'Mahsulotlar uchun yangi kategoriya yarating' },
  brands: { title: 'Brendlar', sub: 'Mahsulot brendlarini boshqarish', search: 'Brend qidirish...' },
  inventory: { title: 'Ombor va inventar', sub: 'Mahsulot qoldiqlari va ombor boshqaruvi', search: 'Mahsulot, SKU yoki kod bo‘yicha qidirish...' },
  orders: { title: 'Buyurtmalar', sub: 'Barcha buyurtmalarni boshqarish', search: 'Buyurtma raqami, mijoz yoki telefon...' },
  'order-details': { title: 'Buyurtma tafsilotlari', sub: 'Buyurtma haqida to‘liq ma’lumot' },
  customers: { title: 'Mijozlar', sub: 'Barcha mijozlarni boshqarish', search: 'Mijoz nomi, telefon yoki email...' },
  'customer-details': { title: 'Mijoz tafsilotlari', sub: 'Mijoz haqida to‘liq ma’lumot' },
  banners: { title: 'Bannerlar', sub: 'Bosh sahifa bannerlarini boshqarish', search: 'Banner nomi bo‘yicha qidirish...' },
  discounts: { title: 'Chegirmalar va promo-kodlar', sub: 'Aksiyalar, chegirmalar va promo-kodlarni boshqarish', search: 'Promo-kod, aksiya nomi yoki mahsulot...' },
  inquiries: { title: 'Murojaatlar va so‘rovlar', sub: 'Mijozlardan kelgan savollar, takliflar va shikoyatlar', search: 'Murojaat ID, mijoz nomi yoki mavzu...' },
  payments: { title: 'To‘lovlar', sub: 'Barcha to‘lovlar, tranzaksiyalar va qaytarishlar', search: 'Tranzaksiya ID, buyurtma raqami yoki mijoz...' },
  delivery: { title: 'Yetkazib berishni boshqarish', sub: 'Buyurtmalarni yetkazib berish, kuryerlar va marshrutlar', search: 'Buyurtma ID, kuryer, mijoz yoki manzil...' },
  reports: { title: 'Hisobotlar va analitika', sub: 'Savdo, buyurtma, mijoz va mahsulotlar bo‘yicha batafsil hisobotlar', search: 'Hisobot, ko‘rsatkich yoki davrni qidirish...' },
  'admin-users': { title: 'Administratorlar va rollar', sub: 'Tizim administratorlari, rollar va ularning ruxsatlarini boshqarish', search: 'Admin nomi, email yoki rol bo‘yicha qidirish...' },
  settings: { title: 'Sozlamalar', sub: 'Do‘konning umumiy sozlamalari va tizim parametrlari', search: 'Sozlama, funksiya yoki modulni qidirish...' },
  'profile-settings': { title: 'Profil sozlamalari', sub: 'Administrator profilini ko‘rish va sozlash', search: 'Buyurtma ID, mijoz, mahsulot yoki boshqa...' },
  'activity-logs': { title: 'Faoliyat jurnali (Activity Logs)', sub: 'Administratorlar va tizimdagi barcha amallar tarixi', search: 'Foydalanuvchi, amal yoki resurs bo‘yicha qidirish...' },
};

const STOREFRONT_SET: CustomerScreenId[] = [
  'home',
  'catalog',
  'category',
  'search',
  'product-details',
  'product-gallery',
  'compare',
  'new-arrivals',
  'discounts',
  'about',
  'contact',
];

const CHECKOUT_SET: CustomerScreenId[] = [
  'cart',
  'favorites',
  'checkout',
  'delivery',
  'payment',
  'order-success',
];

const AUTH_SET: CustomerScreenId[] = [
  'login',
  'signup',
  'forgot-password',
  'reset-password',
  'otp',
];

const getModeFromLocation = (): AppMode =>
  typeof window !== 'undefined' &&
  (window.location.pathname.startsWith('/admin') || window.location.hash.startsWith('#/admin'))
    ? 'admin'
    : 'customer';

export function App() {
  const { tr } = useAppPrefs();
  const { storeProducts, currentUser } = useStore();
  const [mode, setMode] = useState<AppMode>(getModeFromLocation);

  const [customerScreen, setCustomerScreen] = useState<CustomerScreenId>('home');
  const [customerHistory, setCustomerHistory] = useState<CustomerScreenId[]>(['home']);
  const [adminScreen, setAdminScreen] = useState<AdminScreenId>('dashboard');
  const [customerSearch, setCustomerSearch] = useState('');
  const [adminSearch, setAdminSearch] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<StoreProduct>(storeProducts[0]);
  const [favorites, setFavorites] = useState<string[]>([
    'lounge-armchair',
    'vale-coffee-table',
    'riviera-sideboard',
    'arco-floor-lamp',
    'lunar-corner-sofa',
    'nova-dining-set',
  ]);
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'lounge-armchair', quantity: 1, selected: true },
    { productId: 'vale-coffee-table', quantity: 1, selected: true },
    { productId: 'riviera-sideboard', quantity: 1, selected: true },
  ]);
  const [addresses, setAddresses] = useState<UserAddress[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('addr-uy');
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  const showToast = (text: string) => {
    setToast({ id: Date.now(), text });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const effectiveAddresses = addresses.map((a, i) =>
    i === 0 && currentUser
      ? { ...a, recipient: currentUser.fullName, phone: currentUser.phone }
      : a
  );

  const navigateCustomer = (next: CustomerScreenId) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (next === customerScreen) return;
    setCustomerHistory((h) => [...h, next]);
    setCustomerScreen(next);
  };

  const goBackCustomer = () => {
    setCustomerHistory((h) => {
      if (h.length <= 1) {
        setCustomerScreen('catalog');
        return ['catalog'];
      }
      const nextHist = h.slice(0, -1);
      setCustomerScreen(nextHist[nextHist.length - 1]);
      return nextHist;
    });
  };

  useEffect(() => {
    const onPopState = () => {
      setMode(getModeFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const switchMode = (
    nextMode: AppMode,
    opts?: { customerTarget?: CustomerScreenId; adminTarget?: AdminScreenId }
  ) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMode(nextMode);
    if (opts?.customerTarget) {
      navigateCustomer(opts.customerTarget);
    }
    if (opts?.adminTarget) {
      setAdminScreen(opts.adminTarget);
    }
    if (typeof window !== 'undefined') {
      const targetPath = nextMode === 'admin' ? '/admin' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ mode: nextMode }, '', targetPath);
      }
    }
  };

  const toggleFavorite = (id: string) => {
    const isFav = favorites.includes(id);
    setFavorites((prev) => (isFav ? prev.filter((x) => x !== id) : [...prev, id]));
    setToast({
      id: Date.now(),
      text: isFav ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga qo‘shildi',
    });
  };

  const addToCart = (id: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === id);
      if (existing) {
        return prev.map((c) =>
          c.productId === id ? { ...c, quantity: c.quantity + qty, selected: true } : c
        );
      }
      return [...prev, { productId: id, quantity: qty, selected: true }];
    });
    setToast({ id: Date.now(), text: 'Savatchaga qo‘shildi' });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((c) =>
        c.productId === id ? { ...c, quantity: Math.max(1, c.quantity + delta) } : c
      )
    );
  };

  const toggleCartSelect = (id: string) => {
    setCart((prev) =>
      prev.map((c) => (c.productId === id ? { ...c, selected: !c.selected } : c))
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.productId !== id));
  };

  const clearSelectedFromCart = () => {
    setCart((prev) => prev.filter((c) => !c.selected));
  };

  const addAddress = (a: Omit<UserAddress, 'id'>) => {
    const id = `addr-${Date.now()}`;
    setAddresses((prev) => [
      ...(a.isDefault ? prev.map((x) => ({ ...x, isDefault: false })) : prev),
      { ...a, id },
    ]);
    setSelectedAddressId(id);
    showToast('Manzil saqlandi');
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (selectedAddressId === id && next[0]) setSelectedAddressId(next[0].id);
      return next;
    });
  };

  const totalCartItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const headerMeta = ADMIN_HEADERS[adminScreen];

  const renderBackBtn = (target: AdminScreenId, label: string) => (
    <button
      onClick={() => setAdminScreen(target)}
      className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-[#362016] border border-[#4E3123] text-[11px] sm:text-xs font-semibold text-white flex items-center gap-1.5 hover:bg-[#4A2C1E] whitespace-nowrap"
    >
      <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
      <span className="hidden sm:inline">{tr(label)}</span>
      <span className="sm:hidden">{tr('Orqaga')}</span>
    </button>
  );

  const getAdminHeaderRight = () => {
    if (adminScreen === 'add-product') return renderBackBtn('products', 'Mahsulotlar ro‘yxatiga qaytish');
    if (adminScreen === 'edit-product') {
      return (
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
          <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#193B20] border border-[#2B6E38] text-[#7CE58D] text-[10.5px] sm:text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> <span className="hidden sm:inline">{tr('Mahsulot topildi')}</span><span className="sm:hidden">{tr('Topildi')}</span>
          </span>
          {renderBackBtn('products', 'Mahsulotlar ro‘yxatiga qaytish')}
        </div>
      );
    }
    if (adminScreen === 'add-category') return renderBackBtn('categories', 'Kategoriyalar ro‘yxatiga qaytish');
    if (adminScreen === 'order-details') return renderBackBtn('orders', 'Buyurtmalar ro‘yxatiga qaytish');
    if (adminScreen === 'customer-details') return renderBackBtn('customers', 'Mijozlar ro‘yxatiga qaytish');
    return undefined;
  };

  return (
    <>
      {toast && (
        <div
          key={toast.id}
          className="pointer-events-none fixed bottom-20 md:bottom-7 left-1/2 z-[95] animate-toast-in px-4 py-2.5 rounded-2xl bg-[#241008]/95 text-[#FFFDF9] shadow-xl backdrop-blur-md flex items-center gap-2 text-[12.5px] font-semibold border border-white/10 whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D9A78C] shrink-0" />
          <span>{tr(toast.text)}</span>
        </div>
      )}
      {mode === 'customer' ? (
        <MobileShell
          screen={customerScreen}
          onNavigate={navigateCustomer}
          onBack={goBackCustomer}
          cartCount={totalCartItems}
          favoritesCount={favorites.length}
          searchQuery={customerSearch}
          onSearchChange={setCustomerSearch}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
          onSelectProduct={setSelectedProduct}
        >
          {STOREFRONT_SET.includes(customerScreen) && (
            <StorefrontScreens
              screen={customerScreen}
              onNavigate={navigateCustomer}
              onBack={goBackCustomer}
              selectedProduct={selectedProduct}
              onSelectProduct={setSelectedProduct}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
              globalSearch={customerSearch}
              onClearGlobalSearch={() => setCustomerSearch('')}
              onToast={showToast}
            />
          )}
          {CHECKOUT_SET.includes(customerScreen) && (
            <CheckoutScreens
              screen={customerScreen}
              onNavigate={navigateCustomer}
              onBack={goBackCustomer}
              cart={cart}
              onUpdateQty={updateCartQty}
              onToggleSelect={toggleCartSelect}
              onRemoveFromCart={removeFromCart}
              onClearCart={() => setCart([])}
              onClearSelectedCart={clearSelectedFromCart}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={(id) => addToCart(id, 1)}
              onSelectProduct={setSelectedProduct}
              addresses={effectiveAddresses}
              selectedAddressId={selectedAddressId}
              onSelectAddress={setSelectedAddressId}
              onAddAddress={addAddress}
              globalSearch={customerSearch}
              onClearGlobalSearch={() => setCustomerSearch('')}
              onToast={showToast}
            />
          )}
          {AUTH_SET.includes(customerScreen) && (
            <AuthScreens
              screen={customerScreen}
              onNavigate={navigateCustomer}
              onBack={goBackCustomer}
              onSwitchToAdmin={() => switchMode('admin', { adminTarget: 'dashboard' })}
              onToast={showToast}
            />
          )}
          {!STOREFRONT_SET.includes(customerScreen) &&
            !CHECKOUT_SET.includes(customerScreen) &&
            !AUTH_SET.includes(customerScreen) && (
              <AccountScreens
                screen={customerScreen}
                onNavigate={navigateCustomer}
                onBack={goBackCustomer}
                onSwitchToAdmin={() => switchMode('admin', { adminTarget: 'dashboard' })}
                addresses={effectiveAddresses}
                selectedAddressId={selectedAddressId}
                onSelectAddress={setSelectedAddressId}
                onDeleteAddress={deleteAddress}
                onReorder={(items) => {
                  items.forEach((it) => addToCart(it.productId, it.quantity));
                  navigateCustomer('cart');
                }}
                onToast={showToast}
              />
            )}
          <WelcomeSignupModal
            onRegistered={(name) => showToast(`Xush kelibsiz, ${name}!`)}
          />
        </MobileShell>
      ) : (
        <AdminShell
          screen={adminScreen}
          onNavigate={setAdminScreen}
          onSwitchToCustomer={() => switchMode('customer', { customerTarget: 'home' })}
          headerTitle={tr(headerMeta.title)}
          headerSubtitle={tr(headerMeta.sub)}
          searchPlaceholder={headerMeta.search ? tr(headerMeta.search) : undefined}
          searchQuery={adminSearch}
          onSearchChange={setAdminSearch}
          headerRight={getAdminHeaderRight()}
        >
          {adminScreen === 'dashboard' && <DashboardScreen onNavigate={setAdminScreen} />}
          {adminScreen === 'products' && <AdminProductsScreen onNavigate={setAdminScreen} searchQuery={adminSearch} onToast={showToast} />}
          {adminScreen === 'add-product' && <AdminProductFormScreen mode="add" onNavigate={setAdminScreen} onToast={showToast} />}
          {adminScreen === 'edit-product' && <AdminProductFormScreen mode="edit" onNavigate={setAdminScreen} onToast={showToast} />}
          {adminScreen === 'categories' && <AdminCategoriesScreen onNavigate={setAdminScreen} onToast={showToast} />}
          {adminScreen === 'add-category' && <AdminAddCategoryScreen onNavigate={setAdminScreen} onToast={showToast} />}
          {adminScreen === 'brands' && <AdminBrandsScreen />}
          {adminScreen === 'inventory' && <AdminInventoryScreen />}
          {adminScreen === 'orders' && <AdminOrdersScreen onNavigate={setAdminScreen} searchQuery={adminSearch} />}
          {adminScreen === 'order-details' && <AdminOrderDetailsScreen onNavigate={setAdminScreen} onToast={showToast} />}
          {adminScreen === 'customers' && <AdminCustomersScreen onNavigate={setAdminScreen} searchQuery={adminSearch} onToast={showToast} />}
          {adminScreen === 'customer-details' && <AdminCustomerDetailsScreen onNavigate={setAdminScreen} />}
          {adminScreen === 'banners' && <AdminBannersScreen />}
          {adminScreen === 'discounts' && <AdminDiscountsScreen />}
          {adminScreen === 'inquiries' && <AdminInquiriesScreen />}
          {adminScreen === 'payments' && <AdminPaymentsScreen />}
          {adminScreen === 'delivery' && <AdminDeliveryScreen />}
          {adminScreen === 'reports' && <AdminReportsScreen />}
          {adminScreen === 'admin-users' && <AdminUsersScreen />}
          {adminScreen === 'settings' && <AdminSettingsScreen />}
          {adminScreen === 'profile-settings' && <AdminProfileSettingsScreen />}
          {adminScreen === 'activity-logs' && <AdminActivityLogsScreen />}
        </AdminShell>
      )}
    </>
  );
}

export default App;
