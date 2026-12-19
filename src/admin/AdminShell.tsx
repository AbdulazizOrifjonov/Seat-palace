import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Box,
  Briefcase,
  CreditCard,
  Home,
  Image as ImageIcon,
  LogOut,
  Mail,
  Menu,
  Percent,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  UserCog,
  Users,
  Warehouse,
  X,
} from 'lucide-react';
import { ADMIN_BANNERS } from '../data/adminData';
import { SeatSpaceChairIcon } from '../components/BrandIcons';
import { LanguageDropdown, ThemeToggleButton } from '../components/AppControls';
import { useAppPrefs } from '../i18n/AppPrefsContext';
import { useStore } from '../context/StoreContext';
import type { AdminScreenId } from '../types';

interface AdminShellProps {
  screen: AdminScreenId;
  onNavigate: (s: AdminScreenId) => void;
  onSwitchToCustomer: () => void;
  headerTitle: string;
  headerSubtitle: string;
  searchPlaceholder?: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: AdminScreenId;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: string;
  match?: AdminScreenId[];
}[] = [
  { id: 'dashboard', label: 'Boshqaruv paneli', icon: Home },
  { id: 'orders', label: 'Buyurtmalar', icon: ShoppingBag, badge: '24', match: ['orders', 'order-details'] },
  { id: 'products', label: 'Mahsulotlar', icon: Box, match: ['products', 'add-product', 'edit-product'] },
  { id: 'categories', label: 'Kategoriyalar', icon: Briefcase, match: ['categories', 'add-category'] },
  { id: 'brands', label: 'Brendlar', icon: Tag },
  { id: 'customers', label: 'Mijozlar', icon: Users, match: ['customers', 'customer-details'] },
  { id: 'inventory', label: 'Inventar (Ombor)', icon: Warehouse },
  { id: 'discounts', label: 'Aksiyalar', icon: ShieldCheck },
  { id: 'reports', label: 'Hisobotlar', icon: BarChart3 },
  { id: 'discounts', label: 'Chegirmalar va promo-kodlar', icon: Percent },
  { id: 'banners', label: 'Bannerlar', icon: ImageIcon },
  { id: 'inquiries', label: 'Murojaatlar (So‘rovlar)', icon: Mail },
  { id: 'payments', label: 'To‘lovlar', icon: CreditCard },
  { id: 'delivery', label: 'Yetkazib berish', icon: Truck },
  { id: 'admin-users', label: 'Administratorlar', icon: UserCog },
  { id: 'activity-logs', label: 'Faoliyat jurnali', icon: Activity },
  { id: 'settings', label: 'Sozlamalar', icon: Settings },
];

export const AdminShell: React.FC<AdminShellProps> = ({
  screen,
  onNavigate,
  onSwitchToCustomer,
  headerTitle,
  headerSubtitle,
  searchPlaceholder = 'Qidirish...',
  searchQuery,
  onSearchChange,
  headerRight,
  children,
}) => {
  const { tr } = useAppPrefs();
  const {
    adminOrders,
    adminProducts,
    adminCustomers,
    adminCategories,
    adminInquiries,
  } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const desktopFormRef = useRef<HTMLFormElement>(null);
  const mobileFormRef = useRef<HTMLFormElement>(null);
  const mobileSearchBtnRef = useRef<HTMLButtonElement>(null);
  const resultsPopoverRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const globalSearch = searchQuery !== undefined ? searchQuery : localSearch;
  const setGlobalSearch = onSearchChange || setLocalSearch;

  const blurSearchInputs = () => {
    desktopInputRef.current?.blur();
    mobileInputRef.current?.blur();
    const activeEl = document.activeElement;
    if (
      activeEl instanceof HTMLElement &&
      (desktopFormRef.current?.contains(activeEl) ||
        mobileFormRef.current?.contains(activeEl) ||
        mobileSearchBtnRef.current?.contains(activeEl))
    ) {
      activeEl.blur();
    }
  };

  const closeSearch = (clear = false) => {
    setResultsOpen(false);
    setMobileSearchOpen(false);
    if (clear) setGlobalSearch('');
    blurSearchInputs();
  };

  const handleNavigate = (target: AdminScreenId) => {
    closeSearch();
    setSidebarOpen(false);
    onNavigate(target);
  };

  useEffect(() => {
    closeSearch();
    setSidebarOpen(false);
  }, [screen]);

  useEffect(() => {
    const isInsideSearch = (target: Node | null) =>
      Boolean(
        target &&
          (desktopFormRef.current?.contains(target) ||
            mobileFormRef.current?.contains(target) ||
            mobileSearchBtnRef.current?.contains(target) ||
            resultsPopoverRef.current?.contains(target))
      );

    // Use capture-phase click so taps on nav/table rows never miss due to header height collapse
    const onOutsideClick = (e: MouseEvent) => {
      if (!isInsideSearch(e.target as Node | null)) {
        closeSearch();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!isInsideSearch(e.target as Node | null)) {
        setResultsOpen(false);
        setMobileSearchOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    const mql = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileSearchOpen(false);
        mobileInputRef.current?.blur();
      } else {
        desktopInputRef.current?.blur();
      }
    };

    document.addEventListener('click', onOutsideClick, true);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('keydown', onEsc);
    mql.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('click', onOutsideClick, true);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onEsc);
      mql.removeEventListener('change', onBreakpoint);
    };
  }, []);

  const aq = globalSearch.trim().toLowerCase();
  const adminResults = aq
    ? [
        ...adminOrders.filter(
          (o) =>
            o.id.toLowerCase().includes(aq) ||
            o.customer.toLowerCase().includes(aq) ||
            o.phone.toLowerCase().includes(aq) ||
            o.status.toLowerCase().includes(aq)
        ).map((o) => ({
          key: `ord-${o.id}`,
          section: 'Buyurtmalar',
          targetScreen: 'orders' as AdminScreenId,
          title: `${o.id} — ${o.customer}`,
          sub: `${o.total} • ${o.status}`,
        })),
        ...adminProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(aq) ||
            p.sku.toLowerCase().includes(aq) ||
            p.category.toLowerCase().includes(aq)
        ).map((p) => ({
          key: `prd-${p.id}`,
          section: 'Mahsulotlar',
          targetScreen: 'products' as AdminScreenId,
          title: `${p.name} (${p.sku})`,
          sub: `${p.category} • ${p.price.toLocaleString()} so‘m`,
        })),
        ...adminCustomers.filter(
          (c) =>
            c.name.toLowerCase().includes(aq) ||
            c.phone.toLowerCase().includes(aq) ||
            c.email.toLowerCase().includes(aq)
        ).map((c) => ({
          key: `cst-${c.id}`,
          section: 'Mijozlar',
          targetScreen: 'customers' as AdminScreenId,
          title: c.name,
          sub: `${c.phone} • ${c.group}`,
        })),
        ...adminCategories.filter((c) => c.name.toLowerCase().includes(aq)).map((c) => ({
          key: `cat-${c.id}`,
          section: 'Kategoriyalar',
          targetScreen: 'categories' as AdminScreenId,
          title: c.name,
          sub: `${c.products} ta mahsulot`,
        })),
        ...ADMIN_BANNERS.filter((b) => b.title.toLowerCase().includes(aq)).map((b) => ({
          key: `ban-${b.id}`,
          section: 'Bannerlar',
          targetScreen: 'banners' as AdminScreenId,
          title: b.title,
          sub: `${b.subtitle} • ${b.status}`,
        })),
        ...adminInquiries.filter(
          (i) =>
            i.customer.toLowerCase().includes(aq) ||
            i.topic.toLowerCase().includes(aq) ||
            i.code.toLowerCase().includes(aq)
        ).map((i) => ({
          key: `inq-${i.id}`,
          section: 'Murojaatlar',
          targetScreen: 'inquiries' as AdminScreenId,
          title: `${i.code} — ${i.customer}`,
          sub: `${i.topic} • ${i.status}`,
        })),
      ]
    : [];

  // Deduplicate Aksiyalar vs Chegirmalar active state cleanly
  const isItemActive = (item: (typeof NAV_ITEMS)[number], idx: number) => {
    if (item.label === 'Aksiyalar') return false; // Chegirmalar va promo-kodlar highlights for discounts
    if (item.match) return item.match.includes(screen);
    return screen === item.id;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#23120B] via-[#1C0E08] to-[#140905] text-[#EFE3DA]">
      {/* Logo */}
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <button
          onClick={() => handleNavigate('dashboard')}
          className="flex items-center gap-2.5 text-left group"
        >
          <SeatSpaceChairIcon className="w-8 h-8 transition-transform group-hover:scale-105" />
          <div>
            <div className="text-[16px] font-extrabold text-white leading-tight">Seat &amp; Space</div>
            <div className="text-[10.5px] text-[#B8A193]">Admin Panel</div>
          </div>
        </button>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1 text-[#C5AEA0] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-2.5 py-2 space-y-0.5 overflow-y-auto no-scrollbar">
        {NAV_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const active = isItemActive(item, idx);
          return (
            <button
              key={`${item.id}-${idx}`}
              onClick={() => handleNavigate(item.id)}
              className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-[12.5px] transition ${
                active
                  ? 'bg-gradient-to-r from-[#A54B23] to-[#8C3814] text-white font-bold shadow-[0_4px_12px_rgba(165,75,35,0.4)]'
                  : 'text-[#DFCFC4] hover:bg-white/8 hover:text-white font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className="w-4 h-4 shrink-0 stroke-[1.9]" />
                <span className="truncate">{tr(item.label)}</span>
              </span>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#DC2626] text-white text-[10px] font-extrabold leading-none">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom User Card */}
      <div className="p-2.5 border-t border-[#341D13] space-y-2">
        <div
          onClick={() => handleNavigate('profile-settings')}
          className={`rounded-xl p-2 flex items-center justify-between gap-2 cursor-pointer transition ${
            screen === 'profile-settings'
              ? 'bg-[#A54B23]/30 border border-[#A54B23]'
              : 'bg-[#2C180F] hover:bg-[#361E14] border border-[#3E2419]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/avatar_abdulaziz.jpg"
              alt="Abdulaziz Orifjonov"
              className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/20"
            />
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-white truncate">Abdulaziz Orifjonov</div>
              <div className="text-[10px] text-[#B8A193] truncate">{tr('Administrator')}</div>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            closeSearch();
            setSidebarOpen(false);
            onSwitchToCustomer();
          }}
          className="w-full py-2 px-3 rounded-xl bg-[#2C180F] hover:bg-[#3A2216] border border-[#3E2419] text-[#F5E6D9] text-[11.5px] font-bold flex items-center justify-center gap-2 transition"
        >
          <LogOut className="w-3.5 h-3.5 text-[#E46233]" />
          <span>{tr('Do‘konga o‘tish')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex bg-[#FDF8F3] text-[#241008]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[230px] shrink-0 sticky top-0 h-screen z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden flex">
          <div className="w-[245px] h-full shadow-2xl animate-slide-left">{sidebarContent}</div>
          <div className="flex-1 bg-black/50 backdrop-blur-[1px] animate-backdrop" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Right Main Area */}
      <div className="flex-1 min-w-0 flex flex-col overflow-x-hidden">
        {/* Top Dark Espresso Header */}
        <header ref={headerRef} className="sticky top-0 z-20 bg-[#23120B] text-white px-3 sm:px-6 py-2.5 sm:py-3 border-b border-[#3A2216]">
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <button
                onClick={() => {
                  closeSearch();
                  setSidebarOpen(true);
                }}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#EFE3DA] shrink-0"
                aria-label="Menyu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-[16px] sm:text-[21px] font-extrabold tracking-tight text-white truncate">
                  {headerTitle}
                </h1>
                <p className="text-[10.5px] sm:text-[11.5px] text-[#BFA99B] truncate">{headerSubtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 max-w-full">
              {headerRight ? (
                <>
                  <LanguageDropdown variant="admin" />
                  <ThemeToggleButton variant="admin" />
                  {headerRight}
                </>
              ) : (
                <>
                  <form
                    ref={desktopFormRef}
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (aq && !['orders', 'customers', 'products'].includes(screen)) {
                        setResultsOpen(true);
                      } else {
                        closeSearch();
                      }
                    }}
                    className="hidden md:flex items-center gap-2 w-[210px] lg:w-[270px] bg-[#362016] border border-[#4E3123] focus-within:border-[#A54B23] rounded-xl px-3.5 py-2 transition"
                  >
                    <Search className="w-4 h-4 text-[#BFA99B] shrink-0" />
                    <input
                      ref={desktopInputRef}
                      value={globalSearch}
                      onFocus={() => {
                        if (globalSearch.trim()) setResultsOpen(true);
                      }}
                      onChange={(e) => {
                        const v = e.target.value;
                        setGlobalSearch(v);
                        setResultsOpen(Boolean(v.trim()));
                      }}
                      placeholder={searchPlaceholder}
                      className="w-full bg-transparent text-[12.5px] text-white placeholder-[#A78F81] focus:outline-none min-w-0"
                    />
                    {globalSearch && (
                      <button
                        type="button"
                        onClick={() => {
                          setGlobalSearch('');
                          setResultsOpen(false);
                          desktopInputRef.current?.focus();
                        }}
                        className="text-[#BFA99B] hover:text-white shrink-0"
                        aria-label={tr('Tozalash')}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </form>
                  <button
                    ref={mobileSearchBtnRef}
                    type="button"
                    onClick={() => {
                      if (mobileSearchOpen) {
                        closeSearch();
                      } else {
                        setMobileSearchOpen(true);
                        if (globalSearch.trim()) setResultsOpen(true);
                        window.setTimeout(() => mobileInputRef.current?.focus(), 40);
                      }
                    }}
                    className={`md:hidden p-2 rounded-xl transition shrink-0 ${
                      mobileSearchOpen || globalSearch
                        ? 'bg-[#A54B23] text-white'
                        : 'hover:bg-white/10 text-[#EFE3DA]'
                    }`}
                    aria-label={tr('Qidirish')}
                    aria-expanded={mobileSearchOpen}
                  >
                    <Search className="w-5 h-5" />
                  </button>
                  <LanguageDropdown variant="admin" />
                  <ThemeToggleButton variant="admin" />
                  <button
                    onClick={() => handleNavigate('inquiries')}
                    className="relative p-2 rounded-xl hover:bg-white/10 text-[#EFE3DA] transition shrink-0"
                    aria-label={tr('Bildirishnomalar')}
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EF4444]" />
                  </button>
                </>
              )}
            </div>
          </div>

          {!headerRight && mobileSearchOpen && (
            <form
              ref={mobileFormRef}
              onSubmit={(e) => {
                e.preventDefault();
                if (aq && !['orders', 'customers', 'products'].includes(screen)) {
                  setResultsOpen(true);
                  mobileInputRef.current?.blur();
                } else {
                  closeSearch();
                }
              }}
              className="md:hidden mt-2 flex items-center gap-2 bg-[#362016] border border-[#4E3123] focus-within:border-[#A54B23] rounded-xl px-3 py-2 animate-slide-down"
            >
              <Search className="w-4 h-4 text-[#BFA99B] shrink-0" />
              <input
                ref={mobileInputRef}
                value={globalSearch}
                onFocus={() => {
                  if (globalSearch.trim()) setResultsOpen(true);
                }}
                onChange={(e) => {
                  const v = e.target.value;
                  setGlobalSearch(v);
                  setResultsOpen(Boolean(v.trim()));
                }}
                placeholder={searchPlaceholder}
                className="flex-1 bg-transparent text-[12.5px] text-white placeholder-[#A78F81] focus:outline-none min-w-0"
              />
              <button
                type="button"
                onClick={() => {
                  if (globalSearch) {
                    setGlobalSearch('');
                    setResultsOpen(false);
                    mobileInputRef.current?.focus();
                  } else {
                    closeSearch();
                  }
                }}
                className="text-[#BFA99B] hover:text-white shrink-0"
                aria-label={globalSearch ? tr('Tozalash') : tr('Yopish')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          {!headerRight && resultsOpen && aq && (
            <div ref={resultsPopoverRef} className="relative">
              <div className="mt-2 md:mt-1 md:absolute md:right-0 md:top-1 w-full md:w-[440px] max-h-[60vh] overflow-y-auto rounded-2xl bg-[#2B170E] border border-[#4E3123] shadow-2xl p-3 space-y-2 z-50 animate-scale-in">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#3E2419] text-[12px]">
                  <span className="font-bold text-[#F5E6D9]">
                    “{globalSearch.trim()}” — {adminResults.length} {tr('ta natija')}
                  </span>
                  <button
                    type="button"
                    onClick={() => closeSearch()}
                    className="p-1 rounded-lg hover:bg-white/10 text-[#BFA99B]"
                    aria-label={tr('Yopish')}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                {adminResults.length === 0 ? (
                  <div className="py-4 text-center text-[12px] text-[#BFA99B]">
                    {tr('Mos ma’lumot topilmadi')}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {adminResults.slice(0, 8).map((res) => (
                      <button
                        key={res.key}
                        type="button"
                        onClick={() => {
                          closeSearch();
                          if (res.targetScreen !== screen) {
                            onNavigate(res.targetScreen);
                          }
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl bg-[#362016] hover:bg-[#492B1E] transition flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-bold text-white truncate">{tr(res.title)}</div>
                          <div className="text-[11px] text-[#BFA99B] truncate">{tr(res.sub)}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[#A54B23]/40 text-[#FFDCC8] text-[10px] font-bold shrink-0">
                          {tr(res.section)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main key={screen} className="flex-1 p-2.5 sm:p-5 space-y-3.5 sm:space-y-4 max-w-[1600px] w-full mx-auto min-w-0 animate-fade-up pb-16 md:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export const AdminKpiCard: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  trend?: string;
  trendDown?: boolean;
  subText?: string;
}> = ({ icon, iconBg, label, value, trend, trendDown, subText }) => {
  const { tr } = useAppPrefs();
  return (
    <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5 sm:gap-3 shadow-[0_2px_10px_rgba(36,16,8,0.03)] min-w-0 hover:-translate-y-0.5 hover:border-[#A54B23]/30 hover:shadow-md transition-all duration-300">
      <div
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 dark:!bg-[#331E14]"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] sm:text-[11.5px] font-medium text-[#6E5A4F] truncate">{tr(label)}</div>
        <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 flex-wrap">
          <span className="text-[16px] sm:text-[20px] font-extrabold text-[#241008] tabular-nums leading-tight break-words">
            {tr(value)}
          </span>
          {trend && (
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-bold shrink-0 ${
                trendDown ? 'bg-[#FEE2E2] text-[#C82828]' : 'bg-[#DCFCE7] text-[#15803D]'
              }`}
            >
              {trend}
            </span>
          )}
          {subText && !trend && (
            <span className="text-[11px] font-semibold text-[#574033]">{tr(subText)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export const AdminStatusPill: React.FC<{ status: string }> = ({ status }) => {
  const { tr } = useAppPrefs();
  const map: Record<string, string> = {
    Bajarildi: 'bg-[#DCFCE7] text-[#15803D]',
    Bajarilgan: 'bg-[#DCFCE7] text-[#15803D]',
    Faol: 'bg-[#DCFCE7] text-[#15803D]',
    Mavjud: 'bg-[#DCFCE7] text-[#15803D]',
    Yetkazilgan: 'bg-[#DCFCE7] text-[#15803D]',
    Yakunlangan: 'bg-[#DCFCE7] text-[#15803D]',
    Muvaffaqiyatli: 'bg-[#DCFCE7] text-[#15803D]',
    Yetkazilmoqda: 'bg-[#DCEAFE] text-[#1D63D8]',
    "Ko‘rib chiqilmoqda": 'bg-[#DCEAFE] text-[#1D63D8]',
    "Ko'rib chiqilmoqda": 'bg-[#DCEAFE] text-[#1D63D8]',
    Jarayonda: 'bg-[#FEF0D7] text-[#C26D13]',
    Kutilmoqda: 'bg-[#FEF0D7] text-[#C26D13]',
    'Kam qoldiq': 'bg-[#FEF0D7] text-[#C26D13]',
    Kechikkan: 'bg-[#FEF0D7] text-[#C26D13]',
    Yangi: 'bg-[#EFE7FE] text-[#7C3AED]',
    'Bekor qilindi': 'bg-[#FEE2E2] text-[#C82828]',
    'Bekor qilingan': 'bg-[#FEE2E2] text-[#C82828]',
    Nofaol: 'bg-[#FEE2E2] text-[#C82828]',
    Tugagan: 'bg-[#FEE2E2] text-[#C82828]',
    'Hal qilinmagan': 'bg-[#FEE2E2] text-[#C82828]',
    Qaytarilgan: 'bg-[#FEE2E2] text-[#C82828]',
  };
  const cls = map[status] || 'bg-[#F3E7DC] text-[#4E382C]';
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${cls}`}>
      {tr(status)}
    </span>
  );
};
