import React, { useState } from 'react';
import { Layers, Monitor, Store, X, ChevronUp } from 'lucide-react';
import { useAppPrefs } from '../i18n/AppPrefsContext';
import type { AdminScreenId, AppMode, CustomerScreenId } from '../types';

export const CUSTOMER_SCREEN_GROUPS: { group: string; items: { id: CustomerScreenId; label: string; ref: string }[] }[] = [
  {
    group: 'Do‘kon (Storefront)',
    items: [
      { id: 'home', label: '00 · Bosh sahifa', ref: 'Home' },
      { id: 'catalog', label: '01 · Katalog', ref: '01_Home' },
      { id: 'category', label: '02 · Kategoriyalar', ref: '02_Catalog' },
      { id: 'search', label: '03 · Qidiruv', ref: '03_Category' },
      { id: 'product-details', label: '04 · Mahsulot tafsiloti', ref: '04_Search' },
      { id: 'product-gallery', label: '05 · Mahsulot galereyasi', ref: '05_Product_Details' },
      { id: 'compare', label: '12 · Taqqoslash', ref: '12_Compare' },
      { id: 'new-arrivals', label: '13 · Yangi mahsulotlar', ref: '13_New_Arrivals' },
      { id: 'discounts', label: '14 · Chegirmalar', ref: '14_Discounts' },
      { id: 'about', label: '16 · Biz haqimizda', ref: '16_Contact' },
      { id: 'contact', label: '17 · Aloqa', ref: '17_Login' },
    ],
  },
  {
    group: 'Xarid va To‘lov (Cart & Checkout)',
    items: [
      { id: 'cart', label: '06 · Savatcha', ref: '06_Product_Gallery' },
      { id: 'favorites', label: '07 · Sevimlilar', ref: '07_Cart' },
      { id: 'checkout', label: '08 · Rasmiylashtirish', ref: '08_Favorites' },
      { id: 'delivery', label: '09 · Yetkazib berish manzili', ref: '09_Checkout' },
      { id: 'payment', label: '10 · To‘lov usuli', ref: '10_Delivery' },
      { id: 'order-success', label: '11 · Buyurtma qabul qilindi', ref: '11_Order_Success' },
    ],
  },
  {
    group: 'Avtorizatsiya (Auth)',
    items: [
      { id: 'login', label: '18 · Tizimga kirish', ref: '18_Sign_Up' },
      { id: 'signup', label: '19 · Ro‘yxatdan o‘tish', ref: '19_Forgot_Password' },
      { id: 'forgot-password', label: '20 · Parolni tiklash', ref: '20_Reset_Password' },
      { id: 'reset-password', label: '21 · Yangi parol', ref: '21_OTP_Verification' },
      { id: 'otp', label: '22 · Tasdiqlash kodi (OTP)', ref: '22_My_Profile' },
    ],
  },
  {
    group: 'Shaxsiy kabinet (Profile)',
    items: [
      { id: 'profile', label: '23 · Mening profilim', ref: '23_Edit_Profile' },
      { id: 'edit-profile', label: '24 · Profilni tahrirlash', ref: '24_My_Orders' },
      { id: 'my-orders', label: '25 · Mening buyurtmalarim', ref: '25_Order_Details' },
      { id: 'order-details', label: '26 · Buyurtma tafsilotlari', ref: '26_Track_Order' },
      { id: 'track-order', label: '27 · Buyurtmani kuzatish', ref: '27_My_Addresses' },
      { id: 'my-addresses', label: '28 · Mening manzillarim', ref: '28_Payment_Methods' },
      { id: 'payment-methods', label: '29 · To‘lov usullari', ref: '29_Notifications' },
      { id: 'notifications', label: '30 · Bildirishnomalar', ref: '30_Change_Password' },
      { id: 'change-password', label: '31 · Parolni o‘zgartirish', ref: '31_Logout' },
      { id: 'logout-modal', label: '32 · Chiqish oynasi', ref: '32_Customer_Screen' },
    ],
  },
];

export const ADMIN_SCREEN_ITEMS: { id: AdminScreenId; label: string; ref: string }[] = [
  { id: 'dashboard', label: '33 · Boshqaruv paneli', ref: '33_Dashboard' },
  { id: 'products', label: '34 · Mahsulotlar', ref: '34_Products' },
  { id: 'add-product', label: '35 · Yangi mahsulot qo‘shish', ref: '35_Add_Product' },
  { id: 'edit-product', label: '36 · Mahsulotni tahrirlash', ref: '36_Edit_Product' },
  { id: 'categories', label: '37 · Kategoriyalar', ref: '37_Categories' },
  { id: 'add-category', label: '38 · Yangi kategoriya', ref: '38_Add_Category' },
  { id: 'brands', label: '39 · Brendlar', ref: '39_Brands' },
  { id: 'inventory', label: '40 · Ombor va inventar', ref: '40_Inventory' },
  { id: 'orders', label: '41 · Buyurtmalar', ref: '41_Orders' },
  { id: 'order-details', label: '42 · Buyurtma tafsilotlari', ref: '42_Order_Details' },
  { id: 'customers', label: '43 · Mijozlar', ref: '43_Customers' },
  { id: 'customer-details', label: '44 · Mijoz tafsilotlari', ref: '44_Customer_Details' },
  { id: 'banners', label: '45/47 · Bannerlar', ref: '47_Banners' },
  { id: 'discounts', label: '46 · Chegirmalar va promo-kodlar', ref: '46_Discounts' },
  { id: 'inquiries', label: '48 · Murojaatlar (So‘rovlar)', ref: '48_Inquiries' },
  { id: 'payments', label: '49 · To‘lovlar', ref: '49_Payments' },
  { id: 'delivery', label: '50 · Yetkazib berish', ref: '50_Delivery_Management' },
  { id: 'reports', label: '51 · Hisobotlar va analitika', ref: '51_Reports' },
  { id: 'admin-users', label: '52 · Administratorlar va rollar', ref: '52_Admin_Users' },
  { id: 'settings', label: '53 · Sozlamalar', ref: '53_Settings' },
  { id: 'profile-settings', label: '54 · Profil sozlamalari', ref: '54_Profile_Settings' },
  { id: 'activity-logs', label: '55 · Faoliyat jurnali', ref: '55_Activity_Logs' },
];

interface ScreenNavigatorProps {
  mode: AppMode;
  setMode: (m: AppMode) => void;
  customerScreen: CustomerScreenId;
  setCustomerScreen: (s: CustomerScreenId) => void;
  adminScreen: AdminScreenId;
  setAdminScreen: (s: AdminScreenId) => void;
}

export const ScreenNavigator: React.FC<ScreenNavigatorProps> = ({
  mode,
  setMode,
  customerScreen,
  setCustomerScreen,
  adminScreen,
  setAdminScreen,
}) => {
  const { tr } = useAppPrefs();
  const [open, setOpen] = useState(false);

  const isAuth =
    mode === 'customer' &&
    ['login', 'signup', 'forgot-password', 'reset-password', 'otp'].includes(customerScreen);
  const posClass =
    mode === 'customer' && !isAuth ? 'bottom-16 md:bottom-4' : 'bottom-3 md:bottom-4';

  return (
    <div className={`fixed ${posClass} right-2 sm:right-4 z-40 flex flex-col items-end gap-2 max-w-[calc(100vw-16px)]`}>
      {open && (
        <div className="w-[290px] sm:w-[390px] max-h-[74vh] bg-[#1E100A]/98 text-[#F9EFE7] border border-[#4D3022] rounded-2xl shadow-2xl overflow-hidden flex flex-col backdrop-blur-md animate-scale-in">
          <div className="px-4 py-3 border-b border-[#3A2216] flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white">{tr('Barcha bo‘limlar (55 ta ekran)')}</div>
              <div className="text-[11px] text-[#C5AEA0]">{tr('Onlayn do‘kon va Admin panel')}</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-[#C5AEA0]"
              aria-label={tr('Yopish')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-2.5 grid grid-cols-2 gap-2 border-b border-[#3A2216]">
            <button
              onClick={() => setMode('customer')}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition ${
                mode === 'customer' ? 'bg-[#A54B23] text-white' : 'bg-[#2E1A11] text-[#D8C4B6] hover:bg-[#3A2216]'
              }`}
            >
              <Store className="w-3.5 h-3.5" /> {tr('Onlayn do‘kon')}
            </button>
            <button
              onClick={() => setMode('admin')}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition ${
                mode === 'admin' ? 'bg-[#A54B23] text-white' : 'bg-[#2E1A11] text-[#D8C4B6] hover:bg-[#3A2216]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" /> {tr('Admin Panel')}
            </button>
          </div>

          <div className="p-3 overflow-y-auto space-y-4">
            {mode === 'customer' ? (
              CUSTOMER_SCREEN_GROUPS.map((grp) => (
                <div key={grp.group}>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C5AEA0] mb-1.5">
                    {tr(grp.group)}
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {grp.items.map((item) => {
                      const active = customerScreen === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setCustomerScreen(item.id);
                            setOpen(false);
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-lg text-xs flex items-center justify-between transition ${
                            active
                              ? 'bg-[#A54B23] text-white font-semibold'
                              : 'hover:bg-white/10 text-[#F2E5DC]'
                          }`}
                        >
                          <span className="truncate">{tr(item.label)}</span>
                          <span className="text-[10px] opacity-65 shrink-0 ml-2">{item.ref}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="grid grid-cols-1 gap-1">
                {ADMIN_SCREEN_ITEMS.map((item) => {
                  const active = adminScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setAdminScreen(item.id);
                        setOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs flex items-center justify-between transition ${
                        active ? 'bg-[#A54B23] text-white font-semibold' : 'hover:bg-white/10 text-[#F2E5DC]'
                      }`}
                    >
                      <span className="truncate">{tr(item.label)}</span>
                      <span className="text-[10px] opacity-65 shrink-0 ml-2">{item.ref}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Switcher Pill */}
      <div className="flex items-center gap-1 bg-[#23120B]/95 text-white border border-[#4D3022] rounded-full p-1 shadow-xl backdrop-blur-md">
        <button
          onClick={() => setMode(mode === 'customer' ? 'admin' : 'customer')}
          className="px-2.5 sm:px-3 py-1.5 rounded-full bg-[#3A2216] hover:bg-[#4D2E1E] text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition"
        >
          {mode === 'customer' ? (
            <>
              <Monitor className="w-3.5 h-3.5 text-[#F08C55]" />
              <span>{tr('Admin Panel')}</span>
            </>
          ) : (
            <>
              <Store className="w-3.5 h-3.5 text-[#F08C55]" />
              <span>{tr('Do‘kon')}</span>
            </>
          )}
        </button>
        <button
          onClick={() => setOpen(!open)}
          className="px-2.5 sm:px-3 py-1.5 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] text-[11px] sm:text-xs font-semibold flex items-center gap-1 transition"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{tr('Bo‘limlar')}</span>
          <ChevronUp className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
};
