import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Box,
  ChevronLeft,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { ROOM_CATEGORIES, STORE_PRODUCTS } from '../data/storeData';
import { SeatSpaceChairIcon } from '../components/BrandIcons';
import type { CustomerScreenId, StoreProduct } from '../types';

interface MobileShellProps {
  screen: CustomerScreenId;
  onNavigate: (s: CustomerScreenId) => void;
  onBack: () => void;
  cartCount: number;
  favoritesCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string, qty?: number) => void;
  onSelectProduct: (p: StoreProduct) => void;
  children: React.ReactNode;
}

const AUTH_SCREENS: CustomerScreenId[] = [
  'login',
  'signup',
  'forgot-password',
  'reset-password',
  'otp',
];

export const MobileShell: React.FC<MobileShellProps> = ({
  screen,
  onNavigate,
  cartCount,
  favoritesCount,
  searchQuery,
  onSearchChange,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const isAuth = AUTH_SCREENS.includes(screen);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setResultsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResultsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchedProducts = trimmedQuery
    ? STORE_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.subtitle.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.uzCategory.toLowerCase().includes(trimmedQuery) ||
          p.description.toLowerCase().includes(trimmedQuery)
      )
    : [];
  const matchedCategories = trimmedQuery
    ? ROOM_CATEGORIES.filter((c) => c.name.toLowerCase().includes(trimmedQuery))
    : [];
  const isGridScreen = (
    ['home', 'catalog', 'category', 'new-arrivals', 'discounts', 'favorites'] as CustomerScreenId[]
  ).includes(screen);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) {
      desktopInputRef.current?.focus();
      mobileInputRef.current?.focus();
      return;
    }
    if (isGridScreen) {
      setResultsOpen(false);
      desktopInputRef.current?.blur();
      mobileInputRef.current?.blur();
    } else {
      setResultsOpen(true);
    }
  };

  const navLinks: { id: CustomerScreenId; label: string }[] = [
    { id: 'home', label: 'Bosh sahifa' },
    { id: 'catalog', label: 'Katalog' },
    { id: 'category', label: 'Kategoriyalar' },
    { id: 'new-arrivals', label: 'Yangi mahsulotlar' },
    { id: 'discounts', label: 'Chegirmalar' },
    { id: 'compare', label: 'Taqqoslash' },
    { id: 'about', label: 'Biz haqimizda' },
    { id: 'contact', label: 'Aloqa' },
  ];

  const activeBottomTab = (() => {
    if (screen === 'favorites') return 'saved';
    if (screen === 'my-orders' || screen === 'order-details' || screen === 'track-order') return 'orders';
    if (
      screen === 'profile' ||
      screen === 'edit-profile' ||
      screen === 'my-addresses' ||
      screen === 'payment-methods' ||
      screen === 'notifications' ||
      screen === 'change-password' ||
      screen === 'logout-modal'
    )
      return 'profile';
    if (screen === 'home' || screen === 'new-arrivals') return 'home';
    return 'shop';
  })();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF2EB] text-[#241008]">
      {/* Responsive Web Header */}
      {!isAuth && (
        <header ref={headerRef} className="sticky top-0 z-30 bg-[#FAF2EB]/95 backdrop-blur-md border-b border-[#EADBD0]">
          <div className="max-w-[1680px] mx-auto px-2.5 sm:px-6 xl:px-6 2xl:px-10 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3 xl:gap-4">
            {/* Left: Menu (mobile/tablet) + Brand */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 rounded-xl bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008] transition shrink-0"
                aria-label="Menyu"
              >
                <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex items-center gap-1.5 sm:gap-2 text-left group shrink-0 cursor-pointer"
                title="Bosh sahifaga o'tish"
              >
                <SeatSpaceChairIcon className="w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-105" />
                <span className="text-[14.5px] min-[340px]:text-[16px] sm:text-[18.5px] font-extrabold tracking-tight text-[#241008] whitespace-nowrap">
                  Seat &amp; Space
                </span>
              </button>
            </div>

            {/* Center: Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-0.5 2xl:gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
              {navLinks.map((link) => {
                const active = screen === link.id;
                const secondaryOnLg = ['compare', 'about', 'contact'].includes(link.id);
                return (
                  <button
                    key={link.id}
                    onClick={() => onNavigate(link.id)}
                    className={`${
                      secondaryOnLg ? 'hidden xl:inline-flex' : 'inline-flex'
                    } shrink-0 px-2 2xl:px-3 py-1.5 rounded-full text-[12px] 2xl:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-[#A54B23] text-white shadow-sm'
                        : 'text-[#4E382C] hover:bg-[#F3E4D7] hover:text-[#241008]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right: Inline Search Input + Action Buttons */}
            <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1 min-[520px]:flex-1 lg:flex-none justify-end shrink-0">
              <form
                onSubmit={handleSearchSubmit}
                className="hidden min-[520px]:flex items-center flex-1 max-w-md lg:w-[170px] xl:w-[175px] min-[1400px]:w-[220px] 2xl:w-[270px] h-9 sm:h-10 rounded-full bg-[#FFFDF9] border border-[#E5D3C4] focus-within:border-[#A54B23] focus-within:ring-2 focus-within:ring-[#A54B23]/15 pl-3.5 pr-1 gap-1.5 shadow-[inset_0_1px_2px_rgba(36,16,8,0.03)] transition"
              >
                <input
                  ref={desktopInputRef}
                  type="text"
                  value={searchQuery}
                  onFocus={() => {
                    if (searchQuery.trim()) setResultsOpen(true);
                  }}
                  onChange={(e) => {
                    const val = e.target.value;
                    onSearchChange(val);
                    setResultsOpen(Boolean(val.trim()));
                  }}
                  placeholder="Mahsulot qidirish..."
                  aria-label="Mahsulot qidirish"
                  className="flex-1 min-w-0 bg-transparent text-[12.5px] sm:text-[13px] font-medium text-[#241008] placeholder-[#8E7A6E] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      setResultsOpen(false);
                      desktopInputRef.current?.focus();
                    }}
                    className="w-6 h-6 rounded-full bg-[#EFE0D4] hover:bg-[#E2CEBD] text-[#5B3623] flex items-center justify-center shrink-0 transition"
                    aria-label="Qidiruvni tozalash"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008] flex items-center justify-center shrink-0 transition active:scale-95"
                  title="Qidirish"
                  aria-label="Qidirish"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <button
                type="button"
                onClick={() => {
                  const next = !mobileSearchOpen;
                  setMobileSearchOpen(next);
                  if (next) {
                    window.setTimeout(() => mobileInputRef.current?.focus(), 40);
                  }
                }}
                className={`min-[520px]:hidden w-8 h-8 rounded-full flex items-center justify-center transition shrink-0 ${
                  mobileSearchOpen || searchQuery
                    ? 'bg-[#A54B23] text-white'
                    : 'bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008]'
                }`}
                title="Qidiruv"
                aria-label="Qidiruv"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('notifications')}
                className="hidden sm:flex relative w-9 h-9 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] items-center justify-center text-[#241008] transition"
                title="Bildirishnomalar"
                aria-label="Bildirishnomalar"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D9531E]" />
              </button>
              <button
                onClick={() => onNavigate('favorites')}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] flex items-center justify-center text-[#241008] transition active:scale-95"
                title="Sevimlilar"
                aria-label="Sevimlilar"
              >
                <Heart className="w-4 h-4" />
                {favoritesCount > 0 && (
                  <span
                    key={favoritesCount}
                    className="hidden sm:flex absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#241008] text-white text-[9px] font-bold items-center justify-center animate-badge-pop"
                  >
                    {favoritesCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => onNavigate('cart')}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] flex items-center justify-center text-[#241008] transition active:scale-95"
                title="Savatcha"
                aria-label="Savatcha"
              >
                <ShoppingCart className="w-4 h-4" />
                <span
                  key={cartCount}
                  className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#A54B23] text-white text-[10px] font-bold flex items-center justify-center shadow-sm animate-badge-pop"
                >
                  {cartCount}
                </span>
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className="hidden md:flex items-center gap-2 pl-1.5 pr-1.5 min-[1360px]:pr-3 py-1 rounded-full bg-[#FFFDF9] border border-[#EADBD0] hover:border-[#A54B23] transition shrink-0"
              >
                <img
                  src="/assets/avatar_abdulaziz.jpg"
                  alt="Profil"
                  className="w-6 h-6 rounded-full object-cover object-top shrink-0"
                />
                <span className="hidden md:inline lg:hidden min-[1360px]:inline text-[12px] font-bold">Profil</span>
              </button>
            </div>
          </div>

          {/* Mobile (<520px) Inline Expandable Search Bar */}
          {mobileSearchOpen && (
            <div className="min-[520px]:hidden px-2.5 pb-2.5 animate-slide-down">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center h-9 rounded-full bg-[#FFFDF9] border border-[#A54B23]/60 pl-3 pr-1 gap-1.5 shadow-sm"
              >
                <input
                  ref={mobileInputRef}
                  type="text"
                  value={searchQuery}
                  onFocus={() => {
                    if (searchQuery.trim()) setResultsOpen(true);
                  }}
                  onChange={(e) => {
                    const val = e.target.value;
                    onSearchChange(val);
                    setResultsOpen(Boolean(val.trim()));
                  }}
                  placeholder="Mahsulot qidirish..."
                  aria-label="Mahsulot qidirish"
                  className="flex-1 min-w-0 bg-transparent text-[12.5px] font-medium text-[#241008] placeholder-[#8E7A6E] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      setResultsOpen(false);
                      mobileInputRef.current?.focus();
                    }}
                    className="w-6 h-6 rounded-full bg-[#EFE0D4] text-[#5B3623] flex items-center justify-center shrink-0"
                    aria-label="Tozalash"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="w-7 h-7 rounded-full bg-[#A54B23] text-white flex items-center justify-center shrink-0"
                  aria-label="Qidirish"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* In-Place Live Search Results Popover (works on any current page without leaving it) */}
          {resultsOpen && trimmedQuery && (
            <div className="max-w-[1680px] mx-auto px-2.5 sm:px-6 xl:px-10 relative">
              <div className="mt-1 mb-2 md:mb-0 md:absolute md:right-6 xl:right-10 md:top-1 w-full md:w-[520px] max-h-[68vh] overflow-y-auto rounded-2xl bg-[#FFFDF9] border border-[#E5D3C4] shadow-2xl p-3 sm:p-4 space-y-3 animate-scale-in z-50">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFE2D7]">
                  <span className="text-[12.5px] font-extrabold text-[#241008]">
                    “{searchQuery.trim()}” — {matchedProducts.length} ta mahsulot topildi
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isGridScreen && (
                      <button
                        type="button"
                        onClick={() => setResultsOpen(false)}
                        className="px-2.5 py-1 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[11px] font-bold text-[#A54B23] transition"
                      >
                        Sahifada ko‘rish
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onSearchChange('');
                        setResultsOpen(false);
                      }}
                      className="w-7 h-7 rounded-full bg-[#F6EAE0] hover:bg-[#EAD6C5] flex items-center justify-center text-[#5B3623] transition"
                      aria-label="Yopish"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {matchedCategories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {matchedCategories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onSearchChange(cat.name);
                          setResultsOpen(false);
                        }}
                        className="px-2.5 py-1 rounded-full bg-[#FAF2EB] border border-[#EADBD0] hover:border-[#A54B23] text-[11.5px] font-semibold text-[#241008] transition"
                      >
                        {cat.name} ({cat.count})
                      </button>
                    ))}
                  </div>
                )}

                {matchedProducts.length === 0 ? (
                  <div className="py-6 text-center text-[12.5px] text-[#7D685C]">
                    Hech narsa topilmadi. Boshqa so‘z bilan qidirib ko‘ring.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {matchedProducts.slice(0, 8).map((prod) => {
                      const isFav = favorites.includes(prod.id);
                      return (
                        <div
                          key={prod.id}
                          onClick={() => {
                            onSelectProduct(prod);
                            setResultsOpen(false);
                            onNavigate('product-details');
                          }}
                          className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF2EB]/70 hover:bg-[#F3E4D7] border border-transparent hover:border-[#E5D3C4] cursor-pointer transition"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-14 h-11 rounded-lg object-cover bg-[#EFE3D7] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-[13px] font-extrabold text-[#241008] truncate">
                              {prod.name}
                            </div>
                            <div className="text-[11px] text-[#7D685C] truncate">
                              {prod.uzCategory} • {prod.subtitle}
                            </div>
                          </div>
                          <div className="text-right shrink-0 mr-1">
                            <div className="text-[13.5px] font-extrabold text-[#241008] tabular-nums">
                              ${prod.price.toLocaleString()}
                            </div>
                            {prod.oldPrice && (
                              <div className="text-[10.5px] text-[#8E7A6E] line-through tabular-nums">
                                ${prod.oldPrice.toLocaleString()}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(prod.id);
                            }}
                            className="w-8 h-8 rounded-full bg-white/90 hover:scale-105 flex items-center justify-center shrink-0 transition"
                            aria-label="Sevimliga qo'shish"
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                isFav ? 'fill-[#A54B23] text-[#A54B23] animate-heart-beat' : 'text-[#241008]'
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(prod.id);
                            }}
                            className="w-8 h-8 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] text-white flex items-center justify-center shrink-0 transition active:scale-95"
                            aria-label="Savatchaga qo'shish"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </header>
      )}

      {/* Tablet/Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden flex">
          <div className="w-[270px] max-w-[82vw] h-full bg-[#FAF2EB] border-r border-[#EADBD0] p-4 flex flex-col justify-between shadow-2xl animate-slide-left">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#EADBD0]">
                <div className="flex items-center gap-2">
                  <SeatSpaceChairIcon className="w-7 h-7" />
                  <span className="font-extrabold text-[17px]">Seat &amp; Space</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-xl bg-[#F3E4D7]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      onNavigate(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-semibold transition ${
                      screen === link.id
                        ? 'bg-[#A54B23] text-white'
                        : 'hover:bg-[#F3E4D7] text-[#241008]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-3 border-t border-[#EADBD0] space-y-2">
              <button
                onClick={() => {
                  onNavigate('my-orders');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-[#FFFDF9] border border-[#EADBD0] text-left text-[13px] font-bold"
              >
                Mening buyurtmalarim
              </button>
              <button
                onClick={() => {
                  onNavigate('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-[#241008] text-white text-center text-[13px] font-bold"
              >
                Tizimga kirish
              </button>
            </div>
          </div>
          <div className="flex-1 bg-black/45 backdrop-blur-[1px] animate-backdrop" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <main key={screen} className="flex-1 w-full animate-fade-up pb-20 md:pb-10">
        {children}
      </main>

      {/* Desktop Footer (hidden on Auth) */}
      {!isAuth && (
        <footer className="hidden md:block border-t border-[#EADBD0] bg-[#F5EAE0]/70 mt-auto">
          <div className="max-w-[1680px] mx-auto px-6 xl:px-10 py-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#5B4539]">
            <div className="flex items-center gap-2.5">
              <SeatSpaceChairIcon className="w-6 h-6" />
              <span className="font-extrabold text-[#241008]">Seat &amp; Space</span>
              <span>— Uy va ofis uchun zamonaviy mebellar</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-semibold">
              <button onClick={() => onNavigate('about')} className="hover:text-[#A54B23]">Biz haqimizda</button>
              <button onClick={() => onNavigate('contact')} className="hover:text-[#A54B23]">Aloqa</button>
              <button onClick={() => onNavigate('discounts')} className="hover:text-[#A54B23]">Chegirmalar</button>
              <button onClick={() => onNavigate('my-orders')} className="hover:text-[#A54B23]">Buyurtmalarim</button>
              <button onClick={() => onNavigate('login')} className="hover:text-[#A54B23]">Kirish</button>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Bottom Nav (< md only, clean native-web bar without iPhone bezel) */}
      {!isAuth && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#EADBD0] px-1 pt-1.5 pb-2">
          <div className="grid grid-cols-5 items-center text-[10px] font-medium">
            <button
              onClick={() => onNavigate('home')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-transform active:scale-95 ${
                activeBottomTab === 'home' ? 'text-[#A54B23] font-bold' : 'text-[#241008]'
              }`}
            >
              <Home className="w-5 h-5 stroke-[1.8]" />
              <span>Bosh sahifa</span>
            </button>
            <button
              onClick={() => onNavigate('catalog')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-transform active:scale-95 ${
                activeBottomTab === 'shop' ? 'text-[#A54B23] font-bold' : 'text-[#241008]'
              }`}
            >
              <LayoutGrid className={`w-5 h-5 ${activeBottomTab === 'shop' ? 'fill-[#A54B23] text-[#A54B23]' : 'stroke-[1.8]'}`} />
              <span>Katalog</span>
            </button>
            <button
              onClick={() => onNavigate('favorites')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-transform active:scale-95 ${
                activeBottomTab === 'saved' ? 'text-[#A54B23] font-bold' : 'text-[#241008]'
              }`}
            >
              <Heart className={`w-5 h-5 ${activeBottomTab === 'saved' ? 'fill-[#A54B23] text-[#A54B23]' : 'stroke-[1.8]'}`} />
              <span>Sevimlilar</span>
            </button>
            <button
              onClick={() => onNavigate('my-orders')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-transform active:scale-95 ${
                activeBottomTab === 'orders' ? 'text-[#A54B23] font-bold' : 'text-[#241008]'
              }`}
            >
              <Box className="w-5 h-5 stroke-[1.8]" />
              <span>Buyurtmalar</span>
            </button>
            <button
              onClick={() => onNavigate('profile')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-transform active:scale-95 ${
                activeBottomTab === 'profile' ? 'text-[#A54B23] font-bold' : 'text-[#241008]'
              }`}
            >
              <User className={`w-5 h-5 ${activeBottomTab === 'profile' ? 'fill-[#A54B23] text-[#A54B23]' : 'stroke-[1.8]'}`} />
              <span>Profil</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};

export const MobilePageHeader: React.FC<{
  title: string;
  subtitle?: string;
  onBack: () => void;
  rightSlot?: React.ReactNode;
  badge?: React.ReactNode;
}> = ({ title, subtitle, onBack, rightSlot, badge }) => (
  <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 pt-4 sm:pt-6 pb-3 flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-3 min-w-0">
      <button
        onClick={onBack}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F3E5D8] hover:bg-[#EBD6C5] flex items-center justify-center text-[#241008] shrink-0 transition"
        aria-label="Orqaga"
      >
        <ChevronLeft className="w-5 h-5 stroke-[2]" />
      </button>
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-[20px] sm:text-[26px] font-extrabold tracking-tight text-[#241008] truncate">
            {title}
          </h1>
          {badge}
        </div>
        {subtitle && <p className="text-[12px] sm:text-[13.5px] text-[#6E5A4F] truncate">{subtitle}</p>}
      </div>
    </div>
    {rightSlot && <div className="shrink-0">{rightSlot}</div>}
  </div>
);
