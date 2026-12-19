import React, { useEffect, useState } from 'react';
import {
  Archive,
  Armchair,
  Award,
  BedDouble,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Expand,
  Headphones,
  Heart,
  LampFloor,
  LayoutGrid,
  List,
  MapPin,
  Mail,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Ruler,
  Search,
  Send,
  Share2,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sofa,
  Sparkles,
  Star,
  Store,
  Target,
  Trash2,
  Truck,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { TashkentMapSVG } from '../../components/BrandIcons';
import type { CustomerScreenId, StoreProduct } from '../../types';
import { MobilePageHeader } from '../MobileShell';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { useStore } from '../../context/StoreContext';

interface StorefrontProps {
  screen: CustomerScreenId;
  onNavigate: (s: CustomerScreenId) => void;
  onBack: () => void;
  selectedProduct: StoreProduct;
  onSelectProduct: (p: StoreProduct) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string, qty?: number) => void;
  globalSearch?: string;
  onClearGlobalSearch?: () => void;
  onToast?: (t: string) => void;
}

const ProductGridCard: React.FC<{
  product: StoreProduct;
  isFav: boolean;
  onToggleFav: () => void;
  onOpen: () => void;
  onAddCart: () => void;
  badgeText?: string;
  badgeColor?: 'terracotta' | 'red';
  showOldPrice?: boolean;
  viewMode?: 'grid' | 'list';
  staggerIndex?: number;
}> = ({
  product,
  isFav,
  onToggleFav,
  onOpen,
  onAddCart,
  badgeText,
  badgeColor = 'terracotta',
  showOldPrice,
  viewMode = 'grid',
  staggerIndex,
}) => {
  const { tr } = useAppPrefs();
  const staggerStyle =
    staggerIndex !== undefined
      ? ({ '--stagger-i': Math.min(staggerIndex, 10) } as React.CSSProperties)
      : undefined;
  const staggerClass = staggerIndex !== undefined ? 'animate-stagger' : '';

  if (viewMode === 'list') {
    return (
      <div
        style={staggerStyle}
        className={`${staggerClass} bg-[#FFFDF9] rounded-2xl p-3 shadow-sm border border-[#EFE2D7] hover:border-[#A54B23]/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex items-center gap-3 sm:gap-4`}
      >
        <div
          onClick={onOpen}
          className="relative rounded-xl overflow-hidden w-24 sm:w-36 aspect-[1.35/1] bg-[#EFE3D7] shrink-0 cursor-pointer group"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {badgeText && (
            <span
              className={`absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${
                badgeColor === 'red' ? 'bg-[#D92D20]' : 'bg-[#A54B23]'
              }`}
            >
              {badgeText}
            </span>
          )}
        </div>
        <div onClick={onOpen} className="flex-1 min-w-0 cursor-pointer">
          <h3 className="text-[14px] sm:text-[16px] font-extrabold text-[#241008] truncate">{product.name}</h3>
          <p className="text-[11.5px] sm:text-[13px] text-[#7D685C] truncate">{product.subtitle}</p>
          <div className="flex items-center gap-2 mt-1">
            {showOldPrice && product.oldPrice && (
              <span className="text-[12px] text-[#8E7A6E] line-through">${product.oldPrice.toLocaleString()}</span>
            )}
            <span
              className={`text-[16px] font-extrabold tabular-nums ${
                showOldPrice && badgeColor === 'red' ? 'text-[#D92D20]' : 'text-[#241008]'
              }`}
            >
              ${product.price.toLocaleString()}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleFav}
            className="w-9 h-9 rounded-full bg-[#F6EAE0] hover:bg-[#EAD7C6] active:scale-95 flex items-center justify-center transition"
            aria-label={tr("Sevimliga qo'shish")}
          >
            <Heart className={`w-4 h-4 transition-colors ${isFav ? 'fill-[#A54B23] text-[#A54B23] animate-heart-beat' : 'text-[#241008]'}`} />
          </button>
          <button
            onClick={onAddCart}
            className="px-3.5 h-9 rounded-xl bg-[#A54B23] hover:bg-[#8E3A17] text-white text-xs font-bold flex items-center gap-1.5 transition active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">{tr("Savatchaga")}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={staggerStyle}
      className={`${staggerClass} bg-[#FFFDF9] rounded-[18px] p-2.5 shadow-[0_2px_10px_rgba(36,16,8,0.05)] border border-[#EFE2D7] hover:border-[#A54B23]/40 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(36,16,8,0.11)] transition-all duration-300 flex flex-col`}
    >
      <div
        onClick={onOpen}
        className="relative rounded-[13px] overflow-hidden aspect-[1.35/1] bg-[#EFE3D7] cursor-pointer group"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {badgeText && (
          <span
            className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white shadow-sm ${
              badgeColor === 'red' ? 'bg-[#D92D20]' : 'bg-[#A54B23]'
            }`}
          >
            {badgeText}
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFav();
          }}
          className="absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 active:scale-95 transition"
          aria-label={tr("Sevimliga qo'shish")}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${isFav ? 'fill-[#A54B23] text-[#A54B23] animate-heart-beat' : 'text-[#241008]'}`} />
        </button>
      </div>

      <div onClick={onOpen} className="pt-2.5 px-0.5 cursor-pointer flex-1 min-w-0">
        <h3 className="text-[13px] sm:text-[15px] font-bold text-[#241008] leading-snug truncate">
          {product.name}
        </h3>
        <p className="text-[11px] sm:text-[12px] text-[#7D685C] truncate">{product.subtitle}</p>
      </div>

      <div className="mt-2.5 px-0.5 flex items-end justify-between gap-1">
        <div className="min-w-0">
          {showOldPrice && product.oldPrice && (
            <div className="text-[11px] text-[#8E7A6E] line-through tabular-nums">
              ${product.oldPrice.toLocaleString()}
            </div>
          )}
          <div
            className={`text-[15px] sm:text-[17px] font-extrabold tabular-nums leading-tight ${
              showOldPrice && badgeColor === 'red' ? 'text-[#D92D20]' : 'text-[#241008]'
            }`}
          >
            ${product.price.toLocaleString()}
          </div>
        </div>
        <button
          onClick={onAddCart}
          className="w-9 sm:w-11 h-7 sm:h-8 rounded-xl bg-[#A54B23] hover:bg-[#8E3A17] text-white flex items-center justify-center shadow-sm transition active:scale-95 shrink-0"
          aria-label="Savatchaga qo'shish"
        >
          <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

export const StorefrontScreens: React.FC<StorefrontProps> = ({
  screen,
  onNavigate,
  onBack,
  selectedProduct,
  onSelectProduct,
  favorites,
  onToggleFavorite,
  onAddToCart,
  globalSearch = '',
  onClearGlobalSearch,
  onToast,
}) => {
  const { tr } = useAppPrefs();
  const { storeProducts, roomCategories, submitContactInquiry, currentUser } = useStore();
  const [catalogTab, setCatalogTab] = useState<string>('All Products');
  const [sortMode, setSortMode] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [searchQuery, setSearchQuery] = useState('Sofa');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState(0);
  const [descOpen, setDescOpen] = useState(true);
  const [qty, setQty] = useState(1);
  const [newTab, setNewTab] = useState<
    'Barchasi' | 'Kreslolar' | 'Stollar' | 'Divanlar' | 'Yotoqlar' | 'Saqlash' | 'Yoritish' | 'Dekor'
  >('Barchasi');
  const [discountTab, setDiscountTab] = useState<
    'Barchasi' | 'Kreslolar' | 'Stollar' | 'Divanlar' | 'Yotoqlar' | 'Saqlash' | 'Yoritish' | 'Dekor'
  >('Barchasi');
  const [copiedPromo, setCopiedPromo] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>(['lounge-armchair', 'vale-coffee-table', 'modern-sofa']);
  const [comparePickerOpen, setComparePickerOpen] = useState(false);
  const [contactName, setContactName] = useState(currentUser?.fullName || '');
  const [contactPhone, setContactPhone] = useState(currentUser?.phone || '+998 ');
  const [contactMsg, setContactMsg] = useState('');

  useEffect(() => {
    if (globalSearch.trim()) {
      setSearchQuery(globalSearch);
    }
  }, [globalSearch]);

  useEffect(() => {
    if (currentUser) {
      setContactName(currentUser.fullName);
      setContactPhone(currentUser.phone);
    }
  }, [currentUser]);

  const sortProducts = (list: StoreProduct[]) => {
    if (sortMode === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortMode === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  };
  const cycleSort = () =>
    setSortMode((m) =>
      m === 'popular' ? 'price-asc' : m === 'price-asc' ? 'price-desc' : m === 'price-desc' ? 'rating' : 'popular'
    );
  const sortLabel =
    sortMode === 'price-asc'
      ? tr('Arzonidan qimmatiga')
      : sortMode === 'price-desc'
      ? tr('Qimmatidan arzoniga')
      : sortMode === 'rating'
      ? tr('Eng yuqori reyting')
      : tr('Sort: Mashhurlar');

  const q = globalSearch.trim().toLowerCase();
  const matchesGlobal = (p: StoreProduct) =>
    !q ||
    p.name.toLowerCase().includes(q) ||
    p.subtitle.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.uzCategory.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q);

  const renderSearchBanner = (count: number) =>
    q ? (
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFDF9] border border-[#E5D3C4] text-[12.5px] animate-scale-in">
        <span className="font-semibold text-[#241008]">
          {tr('Qidiruv:')} <strong className="text-[#A54B23]">“{globalSearch.trim()}”</strong> — {count} {tr('ta natija')}
        </span>
        {onClearGlobalSearch && (
          <button
            onClick={onClearGlobalSearch}
            className="px-2.5 py-1 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008] text-[11.5px] font-bold flex items-center gap-1 transition"
          >
            <X className="w-3 h-3" /> {tr("Tozalash")}
          </button>
        )}
      </div>
    ) : null;

  // 00 -> Bosh sahifa (Dedicated Home Page)
  if (screen === 'home') {
    const featuredIds = [
      'lounge-armchair',
      'arch-walnut-bookcase',
      'milano-dining-set',
      'soleil-walnut-vanity',
      'modena-sofa',
      'cognac-bar-stools',
      'executive-cognac-chair',
      'norden-entry-bench',
      'verona-outdoor-sofa',
      'bologna-velvet-loveseat',
      'sienna-travertine-lamp',
      'artisan-ceramic-decor',
      'aura-fluted-nightstand',
      'nesting-travertine-tables',
      'era-bed',
    ];
    const customNewest = storeProducts.filter((p) => p.id.startsWith('custom-') || p.id.startsWith('copy-'));
    const curatedList = featuredIds.map((id) => storeProducts.find((p) => p.id === id)!).filter(Boolean);
    const mergedFeatured = [...customNewest, ...curatedList.filter((c) => !customNewest.some((n) => n.id === c.id))].slice(0, 15);
    const featured = q ? storeProducts.filter(matchesGlobal) : mergedFeatured;
    const homeCats = q
      ? roomCategories.filter((c) => c.name.toLowerCase().includes(q))
      : roomCategories.slice(0, 5);
    return (
      <div className="pb-8">
        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 pt-4 sm:pt-6 space-y-6">
          {/* Hero Showcase Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2B150B] via-[#592A15] to-[#9E461F] text-white p-5 sm:p-8 xl:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-lg">
            <div className="lg:col-span-6 space-y-3 sm:space-y-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] sm:text-xs font-bold text-[#FFDCC8]">
                Seat &amp; Space • Yangi 2026 kolleksiyasi
              </span>
              <h1 className="text-[24px] sm:text-[34px] xl:text-[42px] font-extrabold leading-tight tracking-tight">
                {tr("Uy va ofis uchun zamonaviy mebellar")}
              </h1>
              <p className="text-[12.5px] sm:text-[14.5px] text-white/85 max-w-xl leading-relaxed">
                {tr("Tabiiy yog‘och, boucle va premium matolardan tayyorlangan dizaynerlik kreslo, divan va stollari. 24–36 oy rasmiy kafolat va tezkor yetkazib berish.")}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  onClick={() => onNavigate('catalog')}
                  className="px-5 py-2.5 rounded-full bg-white text-[#241008] text-[13px] font-extrabold hover:bg-[#FAF2EB] transition flex items-center gap-1.5 shadow"
                >
                  {tr("Katalogni ko‘rish")} <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('discounts')}
                  className="px-5 py-2.5 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] border border-white/25 text-white text-[13px] font-bold transition"
                >
                  {tr("Chegirmalar -40%")}
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <img
                src="/assets/showroom.jpg"
                alt="Seat & Space Showroom"
                className="w-full h-36 sm:h-52 xl:h-60 object-cover rounded-2xl shadow-md animate-float-slow hover:scale-[1.02] transition-transform duration-500"
              />
              <img
                src="/assets/cat_living.jpg"
                alt="Lounge Armchair"
                style={{ animationDelay: '1.4s' }}
                className="w-full h-36 sm:h-52 xl:h-60 object-cover rounded-2xl shadow-md animate-float-slow hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          {renderSearchBanner(featured.length)}

          {/* Room Categories (5-col row) */}
          {homeCats.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[18px] sm:text-[22px] font-extrabold text-[#241008]">{tr("Kategoriyalar bo‘yicha xarid qiling")}</h2>
                  <p className="text-[12px] text-[#6E5A4F]">{tr("Xonangizga mos uslubni tanlang")}</p>
                </div>
                <button
                  onClick={() => onNavigate('category')}
                  className="text-[12.5px] font-bold text-[#A54B23] flex items-center gap-1 hover:underline"
                >
                  {tr("Barchasi")} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {homeCats.map((cat, idx) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setCatalogTab(cat.filter as typeof catalogTab);
                      onNavigate('catalog');
                    }}
                    style={{ '--stagger-i': idx } as React.CSSProperties}
                    className="animate-stagger bg-[#FFFDF9] rounded-[18px] p-2.5 shadow-sm border border-[#EFE2D7] hover:border-[#A54B23]/40 hover:-translate-y-1.5 hover:shadow-md text-left group transition-all duration-300"
                  >
                    <div className="rounded-[12px] overflow-hidden aspect-[1.6/1] bg-[#EFE3D7]">
                      <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="pt-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-extrabold text-[#241008] truncate">{tr(cat.name)}</div>
                        <div className="text-[11px] text-[#7D685C]">{tr(cat.count)}</div>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-[#F5E7DA] group-hover:bg-[#A54B23] group-hover:text-white flex items-center justify-center shrink-0 transition">
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Featured Products (5-col x 2 rows = 10 cards) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[18px] sm:text-[22px] font-extrabold text-[#241008]">
                  {q ? tr('Topilgan mahsulotlar') : tr('Mashhur mahsulotlar')}
                </h2>
                <p className="text-[12px] text-[#6E5A4F]">
                  {q ? `“${globalSearch.trim()}”` : tr('Mijozlarimiz eng ko‘p tanlayotgan modellar')}
                </p>
              </div>
              <button
                onClick={() => onNavigate('catalog')}
                className="text-[12.5px] font-bold text-[#A54B23] flex items-center gap-1 hover:underline"
              >
                {tr("Katalogga o‘tish")} <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            {featured.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-8 text-center space-y-2">
                <div className="text-[14px] font-bold text-[#241008]">{tr("Mos mahsulot topilmadi")}</div>
                <p className="text-[12px] text-[#7D685C]">{tr("Boshqa nom bilan qidirib ko‘ring yoki qidiruvni tozalang.")}</p>
                {onClearGlobalSearch && (
                  <button
                    onClick={onClearGlobalSearch}
                    className="mt-2 px-4 py-2 rounded-full bg-[#A54B23] text-white text-[12px] font-bold"
                  >
                    {tr("Barchasini ko‘rsatish")}
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {featured.map((prod, idx) => (
                  <ProductGridCard
                    key={prod.id}
                    staggerIndex={idx}
                    product={prod}
                    badgeText={prod.discountPercent ? `-${prod.discountPercent}%` : prod.isNew ? tr('Yangi') : undefined}
                    badgeColor={prod.discountPercent ? 'red' : 'terracotta'}
                    showOldPrice={Boolean(prod.oldPrice)}
                    isFav={favorites.includes(prod.id)}
                    onToggleFav={() => onToggleFavorite(prod.id)}
                    onOpen={() => {
                      onSelectProduct(prod);
                      onNavigate('product-details');
                    }}
                    onAddCart={() => onAddToCart(prod.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // 01 -> Catalog
  if (screen === 'catalog') {
    const baseTabs = [
      { key: 'All Products', icon: LayoutGrid },
      { key: 'Sofas', icon: Sofa },
      { key: 'Chairs', icon: Armchair },
      { key: 'Tables', icon: LampFloor },
      { key: 'Dining', icon: Utensils },
      { key: 'Bedroom', icon: BedDouble },
      { key: 'Storage', icon: Archive },
      { key: 'Lighting', icon: LampFloor },
      { key: 'Decor', icon: Sparkles },
    ];
    const extraFilters = Array.from(
      new Set(
        roomCategories
          .map((rc) => rc.filter)
          .filter((f) => !baseTabs.some((bt) => bt.key === f))
      )
    ).map((f) => ({ key: f, icon: LayoutGrid }));
    const catTabs = [...baseTabs, ...extraFilters];
    const filtered = sortProducts(
      (catalogTab === 'All Products'
        ? storeProducts
        : storeProducts.filter((p) => p.category === catalogTab || p.uzCategory === catalogTab)
      ).filter(matchesGlobal)
    );

    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Catalog")}
          subtitle={tr("Barcha mahsulotlar")}
          onBack={onBack}
          rightSlot={
            <button
              onClick={() => onNavigate('compare')}
              className="px-3 py-1.5 rounded-full bg-[#F3E5D8] hover:bg-[#EAD6C5] text-[12px] font-bold text-[#A54B23] transition"
            >
              {tr("Taqqoslash")}
            </button>
          }
        />

        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 space-y-4">
          {renderSearchBanner(filtered.length)}
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {catTabs.map((t) => {
              const Icon = t.icon;
              const active = catalogTab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setCatalogTab(t.key)}
                  className={`shrink-0 rounded-xl py-2 px-3.5 flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'bg-[#A54B23] text-white shadow-sm'
                      : 'bg-[#F3E4D7] text-[#241008] hover:bg-[#EAD7C6]'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[1.8]" />
                  <span>{tr(t.key)}</span>
                </button>
              );
            })}
          </div>

          {/* Count + Sort + Filter */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13.5px]">
            <span className="font-semibold text-[#3B2317]">
              {tr(`${filtered.length} ta mahsulot`)}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={cycleSort}
                className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E5D4C5] hover:border-[#A54B23] font-medium flex items-center gap-1.5 text-[12px] transition"
              >
                {sortLabel} <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => document.querySelector<HTMLInputElement>('header input[type="text"]')?.focus()}
                className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E5D4C5] hover:border-[#A54B23] font-medium flex items-center gap-1.5 text-[12px] transition"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> {tr("Filter")}
              </button>
            </div>
          </div>

          {/* Responsive Product Grid (5 cols on 1920x1080) */}
          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filtered.map((prod, idx) => (
              <ProductGridCard
                key={prod.id}
                staggerIndex={idx}
                product={prod}
                isFav={favorites.includes(prod.id)}
                onToggleFav={() => onToggleFavorite(prod.id)}
                onOpen={() => {
                  onSelectProduct(prod);
                  onNavigate('product-details');
                }}
                onAddCart={() => onAddToCart(prod.id)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 02 -> Category
  if (screen === 'category') {
    const matchedCats = q
      ? roomCategories.filter((c) => c.name.toLowerCase().includes(q))
      : roomCategories;
    const matchedProds = q ? storeProducts.filter(matchesGlobal) : [];

    return (
      <div className="pb-6">
        <MobilePageHeader title={tr("Category")} subtitle={tr("Kategoriyalar bo‘yicha xarid qiling")} onBack={onBack} />
        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 space-y-4 mt-1">
          {renderSearchBanner(matchedCats.length + matchedProds.length)}
          {matchedCats.length > 0 && (
            <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {matchedCats.map((cat, idx) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setCatalogTab(cat.filter as typeof catalogTab);
                    onNavigate('catalog');
                  }}
                  style={{ '--stagger-i': Math.min(idx, 10) } as React.CSSProperties}
                  className="animate-stagger bg-[#FFFDF9] rounded-[18px] p-2.5 shadow-[0_2px_10px_rgba(36,16,8,0.05)] border border-[#EFE2D7] hover:border-[#A54B23]/40 hover:-translate-y-1.5 hover:shadow-md text-left group transition-all duration-300"
                >
                  <div className="rounded-[12px] overflow-hidden aspect-[1.65/1] bg-[#EFE3D7]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-2.5 px-0.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[14px] sm:text-[15.5px] font-extrabold text-[#241008] truncate">
                        {tr(cat.name)}
                      </div>
                      <div className="text-[11px] sm:text-[12px] text-[#7D685C]">{tr(cat.count)}</div>
                    </div>
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F5E7DA] group-hover:bg-[#A54B23] group-hover:text-white flex items-center justify-center text-[#241008] shrink-0 transition">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
          {matchedProds.length > 0 && (
            <div className="space-y-3">
              <div className="text-[15px] font-extrabold text-[#241008]">Mos mahsulotlar ({matchedProds.length})</div>
              <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {matchedProds.map((prod, idx) => (
                  <ProductGridCard
                    key={prod.id}
                    staggerIndex={idx}
                    product={prod}
                    isFav={favorites.includes(prod.id)}
                    onToggleFav={() => onToggleFavorite(prod.id)}
                    onOpen={() => {
                      onSelectProduct(prod);
                      onNavigate('product-details');
                    }}
                    onAddCart={() => onAddToCart(prod.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 03 -> Search
  if (screen === 'search') {
    const sofaItems = storeProducts.filter((p) =>
      searchQuery.trim()
        ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.uzCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    );
    const displayList = sofaItems.length ? sofaItems : storeProducts.slice(0, 12);

    return (
      <div className="pb-6">
        <MobilePageHeader title={tr("Search")} subtitle={tr("Qidiruv natijalari")} onBack={onBack} />

        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 space-y-3">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 bg-[#F4E6DA] border border-[#E5D3C4] rounded-full px-4 py-2.5 focus-within:border-[#A54B23] transition">
              <Search className="w-4 h-4 text-[#6E5A4F] shrink-0" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr("Mahsulot qidirish...")}
                className="flex-1 bg-transparent text-[13.5px] font-medium text-[#241008] focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="w-5 h-5 rounded-full bg-[#C7AA95] text-white flex items-center justify-center shrink-0"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-bold text-[#241008]">
              “{searchQuery || 'Barchasi'}” bo‘yicha {searchQuery.toLowerCase() === 'sofa' ? 128 : displayList.length} ta natija
            </span>
            <div className="flex items-center bg-[#F3E4D7] rounded-xl p-0.5 border border-[#E5D3C4]">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-[#A54B23] text-white' : 'text-[#5B3623]'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition ${viewMode === 'list' ? 'bg-[#A54B23] text-white' : 'text-[#5B3623]'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {['Kategoriya', 'Narx', 'Material', 'Rang'].map((chip) => (
              <button
                key={chip}
                className="shrink-0 px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E5D4C5] text-[12px] font-medium flex items-center gap-1 hover:border-[#A54B23]"
              >
                {chip} <ChevronDown className="w-3 h-3" />
              </button>
            ))}
            <button className="shrink-0 px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E5D4C5] text-[12px] font-semibold flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> {tr("Filtr")}
            </button>
          </div>

          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4'
                : 'space-y-3 max-w-5xl'
            }
          >
            {displayList.map((prod, idx) => (
              <ProductGridCard
                key={prod.id}
                staggerIndex={idx}
                product={prod}
                viewMode={viewMode}
                isFav={favorites.includes(prod.id)}
                onToggleFav={() => onToggleFavorite(prod.id)}
                onOpen={() => {
                  onSelectProduct(prod);
                  onNavigate('product-details');
                }}
                onAddCart={() => onAddToCart(prod.id)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 04 -> Product Details (responsive 2-col on tablet/desktop!)
  if (screen === 'product-details') {
    const gallery = selectedProduct.gallery?.length
      ? selectedProduct.gallery
      : [
          selectedProduct.image,
          '/assets/armchair_2.jpg',
          '/assets/armchair_3.jpg',
          '/assets/armchair_4.jpg',
          '/assets/armchair_5.jpg',
        ];
    const currentImg = gallery[activeSlide % gallery.length];
    const isFav = favorites.includes(selectedProduct.id);

    return (
      <div className="pb-10">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-3 pb-2 flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-[#F3E5D8] hover:bg-[#EAD6C5] flex items-center justify-center text-[#241008] transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => {
              setCompareIds((prev) =>
                prev.includes(selectedProduct.id) ? prev : [...prev.slice(-2), selectedProduct.id]
              );
              onNavigate('compare');
            }}
            className="px-3 py-1.5 rounded-full bg-[#F3E5D8] hover:bg-[#EAD6C5] flex items-center gap-1.5 text-xs font-bold text-[#241008] transition"
          >
            <Share2 className="w-3.5 h-3.5" /> {tr("Taqqoslash")}
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mt-1">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative rounded-2xl overflow-hidden aspect-[1.35/1] bg-[#EAD9CA] shadow-sm">
              <img key={currentImg} src={currentImg} alt={selectedProduct.name} className="w-full h-full object-cover animate-scale-in" />
              <button
                onClick={() => setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#3A2216]/75 text-white text-[11px] font-semibold">
                {(activeSlide % 6) + 1}/6
              </span>
              <button
                onClick={() => onNavigate('product-gallery')}
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition"
                title={tr("Barcha rasmlar")}
              >
                <Expand className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {gallery.slice(0, 5).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`rounded-xl overflow-hidden aspect-[1.25/1] border-2 transition ${
                    activeSlide % 5 === i ? 'border-[#A54B23] scale-[1.02]' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h1 className="text-[22px] sm:text-[28px] font-extrabold text-[#241008] leading-tight">
                  {selectedProduct.name}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[12.5px]">
                  <span className="flex items-center gap-1 font-bold text-[#241008]">
                    <Star className="w-4 h-4 fill-[#D96B27] text-[#D96B27]" /> {selectedProduct.rating}
                  </span>
                  <span className="text-[#6E5A4F]">({selectedProduct.reviewsCount} sharh)</span>
                  <span className="text-[#D2BFB1]">|</span>
                  <span className="text-[#6E5A4F]">{selectedProduct.soldCount.toLocaleString()} ta sotilgan</span>
                </div>
              </div>
              <button
                onClick={() => onToggleFavorite(selectedProduct.id)}
                className="w-10 h-10 rounded-full bg-[#F3E5D8] hover:bg-[#EAD6C5] active:scale-95 flex items-center justify-center shrink-0 transition"
              >
                <Heart className={`w-5 h-5 transition-colors ${isFav ? 'fill-[#A54B23] text-[#A54B23] animate-heart-beat' : 'text-[#241008]'}`} />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[26px] sm:text-[30px] font-extrabold text-[#241008] tabular-nums">
                ${selectedProduct.price.toLocaleString()}
              </span>
              {selectedProduct.oldPrice && (
                <span className="text-[15px] text-[#8E7A6E] line-through tabular-nums">
                  ${selectedProduct.oldPrice.toLocaleString()}
                </span>
              )}
              {selectedProduct.discountPercent && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#B94D20] text-white text-[12px] font-bold">
                  -{selectedProduct.discountPercent}%
                </span>
              )}
            </div>

            <div className="pt-3 border-t border-[#EADBD0]">
              <button
                onClick={() => setDescOpen(!descOpen)}
                className="w-full flex items-center justify-between text-[14px] font-bold text-[#241008]"
              >
                <span>{tr("Ta’rif")}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${descOpen ? '' : '-rotate-90'}`} />
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  descOpen ? 'grid-rows-[1fr] opacity-100 mt-1.5' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-[13px] leading-relaxed text-[#4E382C]">{selectedProduct.description}</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#EADBD0] flex items-center justify-between">
              <span className="text-[14px] font-bold text-[#241008]">{tr("Rang")}</span>
              <div className="flex items-center gap-2.5">
                {selectedProduct.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(i)}
                    className={`w-8 h-8 rounded-full p-0.5 border-2 transition ${
                      selectedColor === i ? 'border-[#A54B23] scale-110' : 'border-transparent'
                    }`}
                    title={c.name}
                  >
                    <span className="block w-full h-full rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#EADBD0]">
              <div className="text-[14px] font-bold text-[#241008] mb-2">{tr("Material")}</div>
              <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-2">
                {selectedProduct.materials.map((m, i) => (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMaterial(i)}
                    className={`p-2 rounded-xl border text-left flex items-center gap-2 transition ${
                      selectedMaterial === i
                        ? 'bg-[#FFFDF9] border-[#A54B23] shadow-sm'
                        : 'bg-[#F6EAE0]/70 border-[#EADBD0] hover:border-[#C9B3A1]'
                    }`}
                  >
                    <img src={m.image} alt={m.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12px] font-bold text-[#241008] truncate">{m.name}</div>
                      <div className="text-[10px] text-[#7D685C] truncate">{m.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#EADBD0]">
              <div className="text-[14px] font-bold text-[#241008] mb-2">{tr("O‘lchamlar")}</div>
              <div className="grid grid-cols-3 gap-2 text-[11.5px]">
                <div className="flex items-center gap-2 bg-[#FFFDF9] border border-[#EADBD0] rounded-xl p-2.5">
                  <Ruler className="w-4 h-4 text-[#6E5A4F] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#7D685C]">{tr("Balandlik")}</div>
                    <div className="font-bold truncate">{selectedProduct.dimensions.height}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-[#FFFDF9] border border-[#EADBD0] rounded-xl p-2.5">
                  <Sofa className="w-4 h-4 text-[#6E5A4F] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#7D685C]">{tr("Kenglik")}</div>
                    <div className="font-bold truncate">{selectedProduct.dimensions.width}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-[#FFFDF9] border border-[#EADBD0] rounded-xl p-2.5">
                  <Truck className="w-4 h-4 text-[#6E5A4F] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#7D685C]">{tr("Chuqurlik")}</div>
                    <div className="font-bold truncate">{selectedProduct.dimensions.depth}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Action Bar */}
            <div className="pt-3 flex items-center gap-3">
              <div className="flex items-center gap-3 bg-[#FFFDF9] border border-[#E0CEC0] rounded-full px-3.5 py-2.5">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-[#241008]">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-[14px] font-bold w-5 text-center tabular-nums">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="text-[#241008]">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => {
                  onAddToCart(selectedProduct.id, qty);
                  onNavigate('cart');
                }}
                className="flex-1 py-3.5 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md transition active:scale-[0.98]"
              >
                <ShoppingCart className="w-4 h-4" /> {tr("Savatchaga qo‘shish")}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 05 -> Product Gallery
  if (screen === 'product-gallery') {
    const imgs = selectedProduct.gallery?.length
      ? selectedProduct.gallery
      : storeProducts[0]?.gallery || [selectedProduct.image];
    const active = imgs[activeSlide % imgs.length] || selectedProduct.image;
    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Product Gallery")}
          subtitle={`${selectedProduct.name} — Barcha rasmlar`}
          onBack={onBack}
        />
        <div className="max-w-5xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 mt-1">
          <div className="lg:col-span-7 relative rounded-[20px] overflow-hidden aspect-[1.4/1] bg-[#EAD9CA]">
            <img key={active} src={active} alt={selectedProduct.name} className="w-full h-full object-cover animate-scale-in" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#3A2216]/75 text-white text-[11px] font-bold">
              {(activeSlide % imgs.length) + 1} / 12
            </span>
            <button
              onClick={() => onNavigate('product-details')}
              className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow"
            >
              <Expand className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-2.5">
              {imgs.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`rounded-xl overflow-hidden aspect-[1.25/1] border-2 transition ${
                    activeSlide % imgs.length === idx ? 'border-[#A54B23] scale-[1.02]' : 'border-transparent hover:opacity-90'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-4">
              {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                <span
                  key={d}
                  className={`h-1.5 rounded-full transition-all ${
                    d === activeSlide % 7 ? 'bg-[#A54B23] w-4' : 'bg-[#D8C0AE] w-1.5'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 12 -> Compare
  if (screen === 'compare') {
    const compareProducts = compareIds
      .map((id) => storeProducts.find((p) => p.id === id))
      .filter((p): p is StoreProduct => Boolean(p));

    const specRows: { icon: React.ReactNode; label: string; get: (p: StoreProduct) => React.ReactNode }[] = [
      { icon: <Truck className="w-3.5 h-3.5" />, label: tr("Turi"), get: (p) => p.compareSpecs.type },
      { icon: <Ruler className="w-3.5 h-3.5" />, label: tr("O‘lcham (sm)"), get: (p) => p.compareSpecs.size },
      { icon: <Armchair className="w-3.5 h-3.5" />, label: tr("Material"), get: (p) => p.compareSpecs.material },
      {
        icon: <ShieldCheck className="w-3.5 h-3.5" />,
        label: tr("Rang"),
        get: (p) => (
          <div className="flex items-center justify-center gap-1">
            {p.compareSpecs.colorDots.map((hex) => (
              <span key={hex} className="w-3.5 h-3.5 rounded-full border border-black/15" style={{ backgroundColor: hex }} />
            ))}
          </div>
        ),
      },
      { icon: <LayoutGrid className="w-3.5 h-3.5" />, label: tr("Uslub"), get: (p) => p.compareSpecs.style },
      { icon: <Award className="w-3.5 h-3.5" />, label: tr("Og‘irlik"), get: (p) => p.compareSpecs.weight },
      { icon: <ShieldCheck className="w-3.5 h-3.5" />, label: tr("Kafolat"), get: (p) => p.compareSpecs.warranty },
      {
        icon: <CheckCircle2 className="w-3.5 h-3.5" />,
        label: tr("Mavjudlik"),
        get: () => (
          <span className="inline-flex items-center gap-1 text-[#15803D] font-bold text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 fill-[#16A34A] text-white" /> {tr("Mavjud")}
          </span>
        ),
      },
    ];

    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Mahsulotlarni taqqoslash")}
          subtitle={tr("Tanlangan mahsulotlarning xususiyatlarini solishtiring")}
          onBack={onBack}
        />

        <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-4">
          <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-2.5 sm:gap-4">
            {compareProducts.map((p) => (
              <div key={p.id} className="relative bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-2 sm:p-3 text-center shadow-sm">
                <button
                  onClick={() => setCompareIds((prev) => prev.filter((x) => x !== p.id))}
                  className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white border border-[#E0CFC2] flex items-center justify-center shadow-sm z-10"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="aspect-[1.35/1] rounded-xl overflow-hidden bg-[#EFE3D7]">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-[12px] sm:text-[14px] font-bold text-[#241008] mt-2 truncate">{p.name}</div>
                <div className="text-[13px] sm:text-[16px] font-extrabold text-[#A54B23] tabular-nums">${p.price.toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#EFE2D7]">
                  <th className="p-3 font-extrabold">{tr("Xususiyatlar")}</th>
                  {compareProducts.map((p) => (
                    <th key={p.id} className="p-3 text-center font-bold">
                      <img src={p.image} alt="" className="w-12 h-8 object-cover rounded mx-auto" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4EAE1]">
                {specRows.map((row) => (
                  <tr key={row.label}>
                    <td className="p-3 font-semibold text-[#3B2317]">
                      <span className="flex items-center gap-1.5">{row.icon} {row.label}</span>
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-medium">
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-3" />
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-3 text-center">
                      <button
                        onClick={() => setCompareIds((prev) => prev.filter((x) => x !== p.id))}
                        className="px-2.5 py-1 rounded-lg border border-[#D9886A] text-[#A54B23] text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-[#FAF0E8]"
                      >
                        <Trash2 className="w-3 h-3" /> {tr("O‘chirish")}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => setComparePickerOpen((v) => !v)}
              className="py-3 rounded-xl bg-[#F5E7DA] border border-[#E5D3C4] text-[13.5px] font-bold text-[#241008] flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> {tr("Yana mahsulot qo‘shish")}
            </button>
            <button
              onClick={() => setCompareIds(['lounge-armchair', 'vale-coffee-table', 'modern-sofa'])}
              className="py-3 rounded-xl bg-[#A54B23] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 shadow"
            >
              <RefreshCw className="w-4 h-4" /> {tr("Taqqoslashni yangilash")}
            </button>
          </div>
          {comparePickerOpen && (
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 space-y-2 animate-scale-in">
              <div className="text-[12.5px] font-extrabold text-[#241008]">
                {tr('Taqqoslash uchun mahsulot tanlang')}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-56 overflow-y-auto">
                {storeProducts
                  .filter((p) => !compareIds.includes(p.id))
                  .map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setCompareIds((prev) => [...prev.slice(-2), p.id]);
                        setComparePickerOpen(false);
                      }}
                      className="flex items-center gap-2 p-2 rounded-xl bg-[#FAF2EB] hover:bg-[#F3E4D7] text-left transition"
                    >
                      <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11.5px] font-bold truncate">{p.name}</div>
                        <div className="text-[10.5px] text-[#A54B23] font-bold">${p.price}</div>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 13 -> Yangi mahsulotlar
  if (screen === 'new-arrivals') {
    const newItems = storeProducts.filter(
      (p) =>
        p.isNew ||
        p.id.startsWith('custom-') ||
        ['lounge-armchair', 'vale-coffee-table', 'modern-sofa', 'era-bed', 'luna-tv-stand', 'dine-round-set'].includes(p.id)
    );
    const filtered = sortProducts(
      (newTab === 'Barchasi' ? newItems : newItems.filter((p) => p.uzCategory === newTab)).filter(matchesGlobal)
    );

    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Yangi mahsulotlar")}
          subtitle={tr("Eng so‘nggi qo‘shilgan mahsulotlar")}
          onBack={onBack}
          badge={
            <span className="px-2.5 py-0.5 rounded-full bg-[#B94D20] text-white text-[10.5px] font-extrabold">
              {tr("NEW")}
            </span>
          }
        />

        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 space-y-3">
          {renderSearchBanner(filtered.length)}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {(['Barchasi', 'Kreslolar', 'Stollar', 'Divanlar', 'Yotoqlar', 'Saqlash', 'Yoritish', 'Dekor'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setNewTab(tab)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-xl text-[12px] font-semibold border transition ${
                    newTab === tab
                      ? 'bg-[#A54B23] text-white border-[#A54B23]'
                      : 'bg-[#FFFDF9] text-[#241008] border-[#E5D4C5] hover:border-[#A54B23]'
                  }`}
                >
                  {tr(tab === 'Saqlash' ? 'Javon va saqlash' : tab)}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <button
                onClick={cycleSort}
                className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E5D4C5] hover:border-[#A54B23] flex items-center gap-1.5 font-medium transition"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> {sortLabel} <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filtered.map((prod) => (
              <ProductGridCard
                key={prod.id}
                product={prod}
                badgeText={tr("Yangi")}
                isFav={favorites.includes(prod.id)}
                onToggleFav={() => onToggleFavorite(prod.id)}
                onOpen={() => {
                  onSelectProduct(prod);
                  onNavigate('product-details');
                }}
                onAddCart={() => onAddToCart(prod.id)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 14/15 -> Chegirmalar
  if (screen === 'discounts') {
    const discProducts = storeProducts.filter((p) => p.oldPrice || p.discountPercent).concat(
      storeProducts.filter((p) => !p.oldPrice).slice(0, 2).map((p) => ({
        ...p,
        oldPrice: Math.round(p.price * 1.25),
        discountPercent: 20,
      }))
    );
    const filtered = sortProducts(
      (discountTab === 'Barchasi' ? discProducts : discProducts.filter((p) => p.uzCategory === discountTab)).filter(matchesGlobal)
    );

    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Chegirmalar")}
          subtitle={tr("Maxsus takliflar va chegirmalar")}
          onBack={onBack}
          badge={
            <span className="w-6 h-5 rounded-full bg-[#D92D20] text-white text-[11px] font-extrabold inline-flex items-center justify-center">
              %
            </span>
          }
        />

        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 space-y-4">
          {renderSearchBanner(filtered.length)}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#8E1710] via-[#A92416] to-[#C8432B] text-white p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="relative z-10 max-w-lg">
              <div className="text-[13px] sm:text-[15px] font-bold opacity-95">{tr("Mavsumiy chegirma")}</div>
              <div className="text-[34px] sm:text-[46px] font-extrabold leading-none my-1.5">-40%</div>
              <div className="text-[12px] sm:text-[14px] text-white/90">
                {tr("Tanlangan mebellarga 30-dekabrgacha maxsus taklif!")}
              </div>
              <button
                onClick={() => onNavigate('catalog')}
                className="mt-3 px-4 py-2 rounded-full bg-white text-[#241008] text-[12px] font-bold inline-flex items-center gap-1 shadow hover:scale-105 transition"
              >
                {tr("Hoziroq xarid qilish")} <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <img
              src="/assets/cat_living.jpg"
              alt="Chegirma"
              className="w-full sm:w-56 h-32 sm:h-36 object-cover rounded-xl shadow-lg"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {(['Barchasi', 'Kreslolar', 'Stollar', 'Divanlar', 'Yotoqlar', 'Saqlash', 'Yoritish', 'Dekor'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDiscountTab(tab)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-xl text-[12px] font-semibold border transition ${
                    discountTab === tab
                      ? 'bg-[#A54B23] text-white border-[#A54B23]'
                      : 'bg-[#FFFDF9] text-[#241008] border-[#E5D4C5]'
                  }`}
                >
                  {tr(tab === 'Saqlash' ? 'Javon va saqlash' : tab)}
                </button>
              ))}
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E5D4C5] text-[12px] flex items-center gap-1.5 font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5" /> {tr("Saralash: Chegirma bo‘yicha")} <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filtered.map((prod, idx) => (
              <ProductGridCard
                key={prod.id}
                staggerIndex={idx}
                product={prod}
                badgeText={`-${prod.discountPercent}%`}
                badgeColor="red"
                showOldPrice
                isFav={favorites.includes(prod.id)}
                onToggleFav={() => onToggleFavorite(prod.id)}
                onOpen={() => {
                  onSelectProduct(prod);
                  onNavigate('product-details');
                }}
                onAddCart={() => onAddToCart(prod.id)}
              />
            ))}
          </div>

          <div className="bg-[#F6E5D7] border border-[#E8CEBA] rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#D94F2A] text-white flex items-center justify-center font-bold shrink-0">
                %
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold text-[#241008]">{tr("Qo‘shimcha -10% chegirma!")}</div>
                <div className="text-[11.5px] text-[#6E5A4F]">
                  PROMO kod:{' '}
                  <span className="px-1.5 py-0.5 rounded bg-white border border-[#D9531E] text-[#D9531E] font-bold">
                    SAVE10
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText('SAVE10');
                  setCopiedPromo(true);
                  setTimeout(() => setCopiedPromo(false), 1800);
                }}
                className="w-9 h-9 rounded-xl bg-white border border-[#E0CFC2] flex items-center justify-center text-[#A54B23]"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('cart')}
                className="px-4 py-2 rounded-xl bg-[#A54B23] text-white text-[12.5px] font-bold"
              >
                {copiedPromo ? 'Nusxalandi' : 'Qo‘llash'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 16 -> Biz haqimizda
  if (screen === 'about') {
    return (
      <div className="pb-6">
        <MobilePageHeader title={tr("Biz haqimizda")} subtitle={tr("Seat & Space haqida ma’lumot")} onBack={onBack} />
        <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-4 mt-1">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#875332] to-[#C88F64] text-white p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="max-w-md">
              <h2 className="text-[22px] sm:text-[30px] font-extrabold leading-tight">
                {tr("Uy va ofis uchun zamonaviy mebellar")}
              </h2>
              <p className="text-[12.5px] sm:text-[14px] text-white/90 mt-2">{tr("Sifat • Qulaylik • Uslub")}</p>
            </div>
            <img
              src="/assets/profile_corner_chair.jpg"
              alt="Seat & Space"
              className="w-full sm:w-56 h-36 object-cover rounded-xl shadow"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: Award, val: '3+ yil', sub: tr("tajriba") },
              { icon: Users, val: '50 000+', sub: tr("mamnun mijoz") },
              { icon: Store, val: '1 000+', sub: tr("mahsulot turi") },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.val} className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3.5 flex items-center gap-3">
                  <Icon className="w-6 h-6 text-[#A54B23] shrink-0" />
                  <div>
                    <div className="text-[16px] font-extrabold text-[#241008]">{s.val}</div>
                    <div className="text-[12px] text-[#6E5A4F]">{s.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[#F6EAE0] text-[#A54B23] flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                  </span>
                  <h3 className="text-[15px] font-extrabold text-[#241008]">{tr("Bizning maqsadimiz")}</h3>
                </div>
                <p className="text-[12.5px] text-[#574033] leading-relaxed mt-2">
                  {tr("Har bir mijozga sifatli, qulay va zamonaviy mebellar bilan ideal makon yaratishda yordam berish.")}
                </p>
              </div>
              <img src="/assets/about_dining.jpg" alt="Bizning maqsadimiz" className="w-24 sm:w-28 h-24 rounded-xl object-cover shrink-0" />
            </div>

            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4">
              <h3 className="text-[15px] font-extrabold text-[#241008] mb-3">{tr("Nega aynan biz?")}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                {[
                  { icon: Truck, text: tr("Tez yetkazib berish") },
                  { icon: ShieldCheck, text: tr("Kafolat va servis") },
                  { icon: RefreshCw, text: tr("Qulay qaytarish") },
                  { icon: Headphones, text: tr("24/7 qo‘llab-quvvatlash") },
                ].map((w) => {
                  const Icon = w.icon;
                  return (
                    <div key={w.text} className="flex flex-col items-center gap-1.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#F5E6D9] text-[#A54B23] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10.5px] font-medium text-[#3B2317] leading-tight">{w.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#EADBD0]">
            <img src="/assets/showroom.jpg" alt="Seat & Space Showroom" className="w-full h-48 sm:h-64 object-cover" />
          </div>
        </div>
      </div>
    );
  }

  // 17 -> Aloqa
  if (screen === 'contact') {
    return (
      <div className="pb-6">
        <MobilePageHeader title={tr("Aloqa")} subtitle={tr("Biz bilan bog‘laning")} onBack={onBack} />
        <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-4 mt-1">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#875332] to-[#C88F64] text-white p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="max-w-md">
              <h2 className="text-[20px] sm:text-[26px] font-extrabold leading-tight">{tr("Savollaringiz bormi?")}</h2>
              <p className="text-[12.5px] text-white/90 mt-1">{tr("Biz har doim yordam berishga tayyormiz!")}</p>
              <button className="mt-3 px-4 py-2 rounded-full bg-[#A54B23] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow">
                <MessageCircle className="w-4 h-4" /> {tr("Onlayn chat")} <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <img src="/assets/profile_corner_chair.jpg" alt="Aloqa" className="w-full sm:w-48 h-28 sm:h-32 rounded-xl object-cover shadow" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: Phone, label: tr("Telefon"), val: '+998 90 123 45 67' },
              { icon: Mail, label: 'Email', val: 'info@seatspace.uz' },
              { icon: Send, label: 'Telegram', val: '@seatspace_uz' },
              { icon: MapPin, label: tr("Manzil"), val: 'Toshkent, Sergeli tumani, 267-maktab yonida' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#F5E6D9] text-[#A54B23] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[12px] font-extrabold text-[#241008]">{item.label}</div>
                      <div className="text-[11px] text-[#5B4539] truncate">{item.val}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8E7A6E] shrink-0" />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="bg-[#F6EAE0] border border-[#EADBD0] rounded-2xl p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#FFFDF9] text-[#A54B23] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[13.5px] font-extrabold text-[#241008]">{tr("Ish vaqti")}</div>
                  <div className="text-[12px] text-[#4E382C]">{tr("Dushanba – Shanba: 09:00 – 20:00")}</div>
                  <div className="text-[12px] text-[#4E382C]">{tr("Yakshanba: 10:00 – 18:00")}</div>
                </div>
              </div>
              <div>
                <div className="text-[14px] font-extrabold text-[#241008] mb-2">{tr("Ijtimoiy tarmoqlar")}</div>
                <div className="grid grid-cols-5 gap-2">
                  {['IG', 'YT', 'TG', 'FB', 'TT'].map((s) => (
                    <button key={s} className="h-11 rounded-2xl bg-[#F5E7DA] hover:bg-[#EAD6C5] text-[#6E3015] font-extrabold text-xs flex items-center justify-center transition">
                      {s === 'IG' && '◎'}
                      {s === 'YT' && '▶'}
                      {s === 'TG' && <Send className="w-4 h-4" />}
                      {s === 'FB' && 'f'}
                      {s === 'TT' && '♪'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-[#EADBD0] min-h-[150px]">
              <TashkentMapSVG variant="contact" />
              <div className="absolute right-3 top-3 bottom-3 w-[170px] sm:w-[195px] bg-[#FFFDF9]/95 backdrop-blur-sm rounded-xl p-3 flex flex-col justify-between shadow-md">
                <div>
                  <div className="text-[12px] font-extrabold text-[#241008]">{tr("Bizning manzil")}</div>
                  <div className="text-[10.5px] text-[#5B4539] leading-snug mt-0.5">
                    Toshkent, Sergeli tumani, 267-maktab yonida
                  </div>
                </div>
                <button className="w-full py-1.5 rounded-lg bg-[#C94B18] text-white text-[11px] font-bold flex items-center justify-center gap-1">
                  <Send className="w-3 h-3" /> {tr("Xaritada ochish")}
                </button>
              </div>
            </div>
          </div>
          <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="text-[15px] font-extrabold text-[#241008] flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#A54B23]" /> {tr('Bizga xabar qoldiring')}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!contactMsg.trim()) return;
                submitContactInquiry({
                  name: contactName,
                  phone: contactPhone,
                  topic: 'Mijoz murojaati',
                  message: contactMsg,
                });
                setContactMsg('');
                onToast?.('Xabaringiz yuborildi! Tez orada javob beramiz.');
              }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            >
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder={tr('Ism va familiya')}
                className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#A54B23]"
              />
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#A54B23]"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder={tr('Savolingizni yozing...')}
                  className="flex-1 min-w-0 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#A54B23]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#A54B23] hover:bg-[#8E3A17] text-white text-[12.5px] font-bold shrink-0 transition"
                >
                  {tr('Xabar yuborish')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
