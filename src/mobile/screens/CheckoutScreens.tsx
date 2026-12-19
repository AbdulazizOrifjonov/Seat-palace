import React, { useState } from 'react';
import {
  Box,
  Briefcase,
  Check,
  ChevronRight,
  CreditCard,
  Heart,
  Home,
  Info,
  Lock,
  MapPin,
  Minus,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Ticket,
  Trash2,
  Truck,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  ApelsinBadge,
  ClickBadge,
  HumoBadge,
  MastercardBadge,
  PaymeBadge,
  UzcardBadge,
  UzumBadge,
  VisaBadge,
} from '../../components/BrandIcons';
import type { CartItem, CustomerScreenId, StoreProduct, UserAddress } from '../../types';
import { MobilePageHeader } from '../MobileShell';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { useStore } from '../../context/StoreContext';

interface CheckoutScreensProps {
  screen: CustomerScreenId;
  onNavigate: (s: CustomerScreenId) => void;
  onBack: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onToggleSelect: (id: string) => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onClearSelectedCart?: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onSelectProduct: (p: StoreProduct) => void;
  addresses: UserAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  onAddAddress: (a: Omit<UserAddress, 'id'>) => void;
  globalSearch?: string;
  onClearGlobalSearch?: () => void;
  onToast?: (t: string) => void;
}

const CheckoutStepper: React.FC<{ step: 1 | 2 | 3 | 4 }> = ({ step }) => {
  const { tr } = useAppPrefs();
  const steps = [
    { num: 1, label: tr("Savatcha"), icon: ShoppingCart },
    { num: 2, label: tr("Yetkazib berish"), icon: MapPin },
    { num: 3, label: tr("To‘lov"), icon: CreditCard },
    { num: 4, label: tr("Tasdiq"), icon: Check },
  ];
  return (
    <div className="max-w-2xl mx-auto px-4 py-3">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-6 right-6 top-4 h-[2px] bg-[#E5D5C7]" />
        <div
          className="absolute left-6 top-4 h-[2px] bg-[#A54B23] transition-all duration-300"
          style={{ width: `${((step - 1) / 3) * 84}%` }}
        />
        {steps.map((s) => {
          const Icon = s.icon;
          const active = s.num <= step;
          return (
            <div key={s.num} className="relative z-10 flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition ${
                  active
                    ? 'bg-[#A54B23] border-[#A54B23] text-white'
                    : 'bg-[#F5E7DA] border-[#E5D5C7] text-[#6E5A4F]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className={`text-[10px] sm:text-[11.5px] font-semibold ${active ? 'text-[#241008]' : 'text-[#8E7A6E]'}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const CheckoutScreens: React.FC<CheckoutScreensProps> = ({
  screen,
  onNavigate,
  onBack,
  cart,
  onUpdateQty,
  onToggleSelect,
  onRemoveFromCart,
  onClearCart,
  onClearSelectedCart,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
  globalSearch = '',
  onClearGlobalSearch,
  onToast,
}) => {
  const { tr } = useAppPrefs();
  const { storeProducts, promoCodes, placeOrder, lastPlacedOrder, currentUser } = useStore();
  const [promo, setPromo] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>(null);
  const [favTab, setFavTab] = useState<'Barchasi' | 'Mebel' | 'Yoritish' | 'Dekor'>('Barchasi');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [payMethod, setPayMethod] = useState<'card' | 'click' | 'apelsin' | 'cash'>('card');

  const [newLabel, setNewLabel] = useState('');
  const [newRecipient, setNewRecipient] = useState(currentUser?.fullName || '');
  const [newPhone, setNewPhone] = useState(currentUser?.phone || '+998 90 123 45 67');
  const [newCity, setNewCity] = useState('Toshkent');
  const [newFullAddr, setNewFullAddr] = useState('');
  const [makeDefault, setMakeDefault] = useState(true);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const cartDetailed = cart
    .map((ci) => ({
      ...ci,
      product: storeProducts.find((p) => p.id === ci.productId)!,
    }))
    .filter((x) => x.product);
  const selectedCartItems = cartDetailed.filter((i) => i.selected);
  const orderItems = selectedCartItems.length > 0 ? selectedCartItems : cartDetailed;
  const orderSubtotal = orderItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const promoDiscount =
    orderSubtotal > 0 && appliedPromo ? Math.round((orderSubtotal * appliedPromo.percent) / 100) : 0;
  const deliveryCost = orderSubtotal > 0 ? (shippingMethod === 'express' ? 99 : 49) : 0;
  const orderTotal = Math.max(0, orderSubtotal - promoDiscount + deliveryCost);

  const handleApplyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (!code) return;
    const match = promoCodes.find((p) => p.code.toUpperCase() === code && p.status === 'Faol');
    if (match) {
      const pct = parseInt(match.discount.replace(/\D/g, ''), 10) || 10;
      setAppliedPromo({ code: match.code, percent: pct });
      onToast?.('Promo-kod qo‘llandi!');
    } else {
      onToast?.('Bunday faol promo-kod topilmadi');
    }
  };

  // 06 -> Savatcha
  if (screen === 'cart') {
    const items = cartDetailed;
    const subtotal = selectedCartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const discount = subtotal > 0 && appliedPromo ? Math.round((subtotal * appliedPromo.percent) / 100) : 0;
    const delivery = subtotal > 0 ? (shippingMethod === 'express' ? 99 : 49) : 0;
    const total = Math.max(0, subtotal - discount + delivery);

    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Savatcha")}
          subtitle={`Tanlangan mahsulotlar (${items.length} ta)`}
          onBack={onBack}
          rightSlot={
            items.length > 0 && (
              <button onClick={onClearCart} className="text-[12px] font-semibold text-[#A54B23] flex items-center gap-1">
                <Trash2 className="w-3.5 h-3.5" /> {tr("Barchasini o‘chirish")}
              </button>
            )
          }
        />

        {items.length === 0 ? (
          <div className="max-w-xl mx-auto px-4 py-12 text-center bg-[#FFFDF9] border border-[#EADBD0] rounded-3xl mt-4 space-y-3">
            <ShoppingCart className="w-10 h-10 text-[#A54B23] mx-auto" />
            <div className="text-[16px] font-extrabold text-[#241008]">{tr('Savatchangiz bo‘sh')}</div>
            <button
              onClick={() => onNavigate('catalog')}
              className="px-5 py-2.5 rounded-full bg-[#A54B23] text-white text-[13px] font-bold"
            >
              {tr('Katalogga o‘tish')}
            </button>
          </div>
        ) : (
        <div className="max-w-6xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 mt-1">
          <div className="lg:col-span-7 space-y-3">
            {items.map((item, idx) => (
              <div
                key={item.productId}
                style={{ '--stagger-i': Math.min(idx, 10) } as React.CSSProperties}
                className="animate-stagger bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center gap-3 hover:border-[#A54B23]/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
              >
                <button
                  onClick={() => onToggleSelect(item.productId)}
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                    item.selected ? 'bg-[#A54B23] border-[#A54B23] text-white' : 'border-[#D5C3B5]'
                  }`}
                >
                  {item.selected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </button>

                <img
                  src={item.product.image}
                  alt={item.product.name}
                  onClick={() => {
                    onSelectProduct(item.product);
                    onNavigate('product-details');
                  }}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 cursor-pointer"
                />

                <div className="flex-1 min-w-0">
                  <div className="text-[14px] sm:text-[15.5px] font-extrabold text-[#241008] truncate">
                    {item.product.name}
                  </div>
                  <div className="text-[11.5px] text-[#7D685C]">{item.product.subtitle}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[14.5px] font-extrabold text-[#241008] tabular-nums">
                      ${item.product.price.toLocaleString()}
                    </span>
                    {item.product.oldPrice && (
                      <span className="text-[11.5px] text-[#8E7A6E] line-through tabular-nums">
                        ${item.product.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 inline-flex items-center gap-3 bg-[#F6EAE0] rounded-full px-3 py-1">
                    <button onClick={() => onUpdateQty(item.productId, -1)}>
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-[12.5px] font-bold tabular-nums">{item.quantity}</span>
                    <button onClick={() => onUpdateQty(item.productId, 1)}>
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => onToggleFavorite(item.productId)}
                    className="w-8 h-8 rounded-full bg-[#F6EAE0] hover:bg-[#EAD7C6] active:scale-95 flex items-center justify-center transition"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        favorites.includes(item.productId) ? 'fill-[#A54B23] text-[#A54B23] animate-heart-beat' : 'text-[#241008]'
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => onRemoveFromCart(item.productId)}
                    className="w-8 h-8 rounded-full bg-[#F6EAE0] flex items-center justify-center text-[#5B3623]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-20 self-start">
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 bg-[#FFFDF9] border border-[#EADBD0] rounded-xl px-3 py-2.5">
                <Ticket className="w-4 h-4 text-[#A54B23] shrink-0" />
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder={tr("Promo kodni kiriting")}
                  className="flex-1 bg-transparent text-[12.5px] focus:outline-none min-w-0"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2.5 rounded-xl bg-[#A54B23] text-white text-[12.5px] font-bold shrink-0"
              >
                {tr("Qo‘llash")}
              </button>
            </div>
            {appliedPromo && (
              <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#DCFCE7] text-[#15803D] text-[12px] font-bold">
                <span>✓ {appliedPromo.code} (-{appliedPromo.percent}%)</span>
                <button type="button" onClick={() => setAppliedPromo(null)} className="underline">×</button>
              </div>
            )}

            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#574033]">Mahsulotlar ({items.filter((i) => i.selected).length} ta)</span>
                <span className="font-bold tabular-nums">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#574033]">{tr("Chegirma")} {appliedPromo ? `(${appliedPromo.code})` : ''}</span>
                <span className="font-bold text-[#C94B18] tabular-nums">-${discount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#574033] flex items-center gap-1">
                  {tr("Yetkazib berish")} <Info className="w-3.5 h-3.5 text-[#8E7A6E]" />
                </span>
                <span className="font-bold tabular-nums">${delivery}</span>
              </div>
              <div className="pt-2.5 border-t border-[#EADBD0] flex justify-between items-center">
                <span className="text-[16px] font-extrabold text-[#241008]">{tr("Jami to‘lov")}</span>
                <span className="text-[20px] font-extrabold text-[#241008] tabular-nums">${total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-3.5 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md transition active:scale-[0.98]"
            >
              <CreditCard className="w-4 h-4" /> {tr("Buyurtmani rasmiylashtirish")} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        )}
      </div>
    );
  }

  // 07 -> Sevimlilar
  if (screen === 'favorites') {
    const q = globalSearch.trim().toLowerCase();
    const favProducts = favorites
      .map((id) => storeProducts.find((p) => p.id === id))
      .filter((p): p is StoreProduct => Boolean(p));
    const items = favProducts
      .filter((p) => (favTab === 'Barchasi' ? true : p.savedGroup === favTab))
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.uzCategory.toLowerCase().includes(q)
      );

    return (
      <div className="pb-6">
        <MobilePageHeader title={tr("Sevimlilar")} subtitle={`${tr("Sevimlilar")} (${favProducts.length} ta)`} onBack={onBack} />
        <div className="max-w-[1680px] mx-auto px-3 sm:px-6 xl:px-10 space-y-4">
          {q && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFDF9] border border-[#E5D3C4] text-[12.5px] animate-scale-in">
              <span className="font-semibold text-[#241008]">
                Qidiruv: <strong className="text-[#A54B23]">“{globalSearch.trim()}”</strong> — {items.length} ta natija
              </span>
              {onClearGlobalSearch && (
                <button
                  onClick={onClearGlobalSearch}
                  className="px-2.5 py-1 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008] text-[11.5px] font-bold transition"
                >
                  Tozalash ×
                </button>
              )}
            </div>
          )}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {[
              { k: 'Barchasi' as const, label: `${tr("Barchasi")} (${favProducts.length})` },
              { k: 'Mebel' as const, label: 'Mebel' },
              { k: 'Yoritish' as const, label: tr("Yoritish") },
              { k: 'Dekor' as const, label: tr("Dekor") },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setFavTab(t.k)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-semibold border transition ${
                  favTab === t.k
                    ? 'bg-[#A54B23] text-white border-[#A54B23]'
                    : 'bg-[#FFFDF9] text-[#241008] border-[#E5D4C5]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {items.length === 0 ? (
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-8 text-center space-y-3">
              <div className="text-[14px] font-bold text-[#241008]">{tr('Hozircha saqlangan mahsulotlar yo‘q')}</div>
              <button
                onClick={() => onNavigate('catalog')}
                className="px-4 py-2 rounded-full bg-[#A54B23] text-white text-[12.5px] font-bold"
              >
                {tr('Katalogga o‘tish')}
              </button>
            </div>
          ) : (
          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {items.map((p, idx) => (
              <div
                key={p.id}
                style={{ '--stagger-i': Math.min(idx, 10) } as React.CSSProperties}
                className="animate-stagger bg-[#FFFDF9] rounded-[18px] p-2.5 border border-[#EFE2D7] hover:border-[#A54B23]/40 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div
                  onClick={() => {
                    onSelectProduct(p);
                    onNavigate('product-details');
                  }}
                  className="relative rounded-[13px] overflow-hidden aspect-[1.35/1] bg-[#EFE3D7] cursor-pointer group"
                >
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(p.id);
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 hover:scale-110 active:scale-95 flex items-center justify-center shadow transition"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        favorites.includes(p.id) ? 'fill-[#C94B18] text-[#C94B18] animate-heart-beat' : 'text-[#241008]'
                      }`}
                    />
                  </button>
                </div>
                <div className="pt-2 px-0.5 flex-1">
                  <div className="text-[13.5px] font-extrabold truncate">{p.name}</div>
                  <div className="text-[11px] text-[#7D685C] truncate">{p.subtitle}</div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[14.5px] font-extrabold tabular-nums">${p.price.toLocaleString()}</span>
                    {p.oldPrice && (
                      <>
                        <span className="text-[10.5px] text-[#8E7A6E] line-through">${p.oldPrice.toLocaleString()}</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-[#C94B18] text-white text-[9.5px] font-bold">
                          -{p.discountPercent}%
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => onAddToCart(p.id)}
                    className="w-9 h-7 rounded-lg bg-[#A54B23] text-white flex items-center justify-center shrink-0"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </div>
    );
  }

  // 08 -> Checkout
  if (screen === 'checkout') {
    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Buyurtmani rasmiylashtirish")}
          subtitle={tr("Buyurtma ma’lumotlarini tekshiring va tasdiqlang")}
          onBack={onBack}
        />
        <CheckoutStepper step={2} />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 mt-2">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-[13.5px] font-extrabold">
                  <MapPin className="w-4 h-4 text-[#241008]" /> {tr("Yetkazib berish manzili")}
                </span>
                <button
                  onClick={() => onNavigate('delivery')}
                  className="text-[12px] font-bold text-[#A54B23] flex items-center gap-1"
                >
                  <Pencil className="w-3 h-3" /> {tr("O‘zgartirish")}
                </button>
              </div>
              <div
                onClick={() => onNavigate('delivery')}
                className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#F6EAE0] flex items-center justify-center text-[#A54B23] shrink-0">
                    <Home className="w-4 h-4" />
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-[#F6EAE0] text-[#A54B23] text-[11px] font-bold shrink-0">
                    {selectedAddress?.label || 'Uy'}
                  </span>
                  <div className="text-[11.5px] leading-snug text-[#3B2317] min-w-0">
                    <div className="truncate">{selectedAddress?.address}</div>
                    <div className="font-semibold text-[#241008] mt-0.5">{selectedAddress?.phone}</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8E7A6E] shrink-0" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold mb-1.5">
                <Truck className="w-4 h-4" /> Yetkazib berish usuli
              </div>
              <div className="space-y-2">
                {[
                  { id: 'standard' as const, title: tr("Standart yetkazib berish"), sub: '2–4 ish kuni', price: '$49', icon: Truck },
                  { id: 'express' as const, title: tr("Tezkor yetkazib berish"), sub: '1 ish kuni', price: '$99', icon: Zap },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = shippingMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setShippingMethod(opt.id)}
                      className={`w-full rounded-2xl p-3 border flex items-center justify-between text-left transition ${
                        active ? 'bg-[#FFFDF9] border-[#A54B23]' : 'bg-[#FFFDF9] border-[#EADBD0]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? 'border-[#A54B23]' : 'border-[#C8B5A7]'
                          }`}
                        >
                          {active && <span className="w-2 h-2 rounded-full bg-[#A54B23]" />}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#F6EAE0] text-[#A54B23] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="text-[13px] font-bold">{opt.title}</div>
                          <div className="text-[11px] text-[#7D685C]">{opt.sub}</div>
                        </div>
                      </div>
                      <span className={`text-[13.5px] font-extrabold ${active ? 'text-[#A54B23]' : 'text-[#241008]'}`}>
                        {opt.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold mb-1.5">
                <CreditCard className="w-4 h-4" /> {tr("To‘lov usuli")}
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setPayMethod('card');
                    onNavigate('payment');
                  }}
                  className={`w-full rounded-2xl p-3 border flex items-center justify-between gap-2 ${
                    payMethod === 'card' ? 'bg-[#FFFDF9] border-[#A54B23]' : 'bg-[#FFFDF9] border-[#EADBD0]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full border-2 border-[#A54B23] flex items-center justify-center shrink-0">
                      <span className="w-2 h-2 rounded-full bg-[#A54B23]" />
                    </span>
                    <CreditCard className="w-4 h-4 text-[#5B3623]" />
                    <span className="text-[13px] font-bold">{tr("Karta orqali to‘lov")}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <VisaBadge />
                    <MastercardBadge />
                  </div>
                </button>

                <button
                  onClick={() => onNavigate('payment')}
                  className="w-full rounded-2xl p-3 border border-[#EADBD0] bg-[#FFFDF9] flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full border-2 border-[#C8B5A7] shrink-0" />
                    <Wallet className="w-4 h-4 text-[#5B3623]" />
                    <div className="text-left">
                      <div className="text-[13px] font-bold">Click / Payme</div>
                      <div className="text-[10.5px] text-[#7D685C]">Click, Payme, Uzum Pay</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <ClickBadge />
                    <PaymeBadge />
                    <UzumBadge />
                  </div>
                </button>

                <button
                  onClick={() => setPayMethod('cash')}
                  className="w-full rounded-2xl p-3 border border-[#EADBD0] bg-[#FFFDF9] flex items-center gap-2.5 text-left"
                >
                  <span className="w-4 h-4 rounded-full border-2 border-[#C8B5A7] shrink-0" />
                  <Wallet className="w-4 h-4 text-[#5B3623]" />
                  <div>
                    <div className="text-[13px] font-bold">Naqd pulda</div>
                    <div className="text-[10.5px] text-[#7D685C]">Mahsulotni olganda to‘lov qilasiz</div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-20 self-start">
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12.5px]">
              <div className="font-extrabold text-[14px] mb-1">{tr("Buyurtma tafsilotlari")}</div>
              {orderItems.map((it) => (
                <div key={it.productId} className="flex items-center justify-between gap-2 pb-2 border-b border-[#F3E7DC]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={it.product.image} alt={it.product.name} className="w-11 h-8 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <div className="font-bold text-[#241008] truncate">{it.product.name}</div>
                      <div className="text-[10.5px] text-[#7D685C]">{it.product.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[#7D685C]">×{it.quantity}</span>
                    <span className="font-extrabold tabular-nums">${(it.product.price * it.quantity).toLocaleString()}</span>
                  </div>
                </div>
              ))}
              <div className="flex justify-between">
                <span className="text-[#574033]">Mahsulotlar ({orderItems.length} ta)</span>
                <span className="font-bold">${orderSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#574033]">{tr("Yetkazib berish")}</span>
                <span className="font-bold">${deliveryCost}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#574033]">
                    {tr("Chegirma")} <span className="text-[#C94B18]">({appliedPromo?.code})</span>
                  </span>
                  <span className="font-bold text-[#C94B18]">-${promoDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#EADBD0] flex justify-between items-center">
                <span className="text-[15px] font-extrabold">{tr("Jami to‘lov")}</span>
                <span className="text-[19px] font-extrabold tabular-nums">${orderTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('payment')}
              className="w-full py-3.5 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              <Lock className="w-4 h-4" /> {tr("Buyurtmani tasdiqlash")} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 09 -> Delivery Address
  if (screen === 'delivery') {
    return (
      <div className="pb-6">
        <MobilePageHeader
          title={tr("Yetkazib berish manzili")}
          subtitle={tr("Buyurtma uchun manzilni tanlang yoki yangisini qo‘shing")}
          onBack={onBack}
        />
        <CheckoutStepper step={2} />

        <div className="max-w-5xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 mt-2">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold">
              <MapPin className="w-4 h-4" /> Saqlangan manzillarim
            </div>
            {addresses.map((addr) => {
              const active = addr.id === selectedAddressId;
              const Icon = addr.icon === 'home' ? Home : addr.icon === 'work' ? Briefcase : MapPin;
              return (
                <div
                  key={addr.id}
                  onClick={() => onSelectAddress(addr.id)}
                  className={`rounded-2xl p-3 border flex items-center justify-between gap-2 cursor-pointer transition ${
                    active ? 'bg-[#FFFDF9] border-[#A54B23]' : 'bg-[#FFFDF9] border-[#EADBD0]'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`mt-2 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? 'border-[#A54B23]' : 'border-[#C8B5A7]'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-[#A54B23]" />}
                    </span>
                    <span className="w-9 h-9 rounded-xl bg-[#F6EAE0] text-[#A54B23] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="text-[11.5px] leading-snug min-w-0">
                      <div className="text-[13.5px] font-extrabold text-[#241008]">{addr.label}</div>
                      <div className="text-[#4E382C]">{addr.address}</div>
                      <div className="font-semibold text-[#241008] mt-0.5">{addr.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#8E5B42] shrink-0">
                    <Pencil className="w-3.5 h-3.5" />
                    <Trash2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-[14px] font-extrabold">
              <Plus className="w-4 h-4 text-[#A54B23]" /> Yangi manzil ma’lumotlari
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-bold">{tr("Manzil nomi *")}</label>
                <div className="mt-1 flex items-center gap-1.5 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-2.5 py-2">
                  <Home className="w-3.5 h-3.5 text-[#7D685C]" />
                  <input
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="Masalan: Uy, Ish..."
                    className="w-full bg-transparent text-[12px] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold">{tr("Qabul qiluvchi *")}</label>
                <div className="mt-1 flex items-center gap-1.5 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-2.5 py-2">
                  <User className="w-3.5 h-3.5 text-[#7D685C]" />
                  <input
                    value={newRecipient}
                    onChange={(e) => setNewRecipient(e.target.value)}
                    placeholder={tr("To‘liq ism-sharifingiz")}
                    className="w-full bg-transparent text-[12px] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold">{tr("Telefon raqam *")}</label>
                <div className="mt-1 flex items-center gap-1.5 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-2.5 py-2">
                  <Phone className="w-3.5 h-3.5 text-[#7D685C]" />
                  <input
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full bg-transparent text-[12px] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold">{tr("Hudud / Shahar *")}</label>
                <div className="mt-1 flex items-center gap-1.5 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-2.5 py-2">
                  <MapPin className="w-3.5 h-3.5 text-[#7D685C]" />
                  <select
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full bg-transparent text-[12px] focus:outline-none"
                  >
                    <option>Toshkent</option>
                    <option>Samarqand</option>
                    <option>Namangan</option>
                  </select>
                </div>
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold">{tr("To‘liq manzil *")}</label>
              <div className="mt-1 flex items-center gap-1.5 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-2.5 py-2">
                <MapPin className="w-3.5 h-3.5 text-[#7D685C]" />
                <input
                  value={newFullAddr}
                  onChange={(e) => setNewFullAddr(e.target.value)}
                  placeholder="Ko‘cha, uy raqami, kvartira, qavat va h.k."
                  className="w-full bg-transparent text-[12px] focus:outline-none"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-[12px] cursor-pointer">
              <input
                type="checkbox"
                checked={makeDefault}
                onChange={(e) => setMakeDefault(e.target.checked)}
                className="accent-[#A54B23] w-4 h-4 rounded"
              />
              <span>{tr("Ushbu manzilni asosiy manzil sifatida saqlash")}</span>
            </label>
            <button
              onClick={() => {
                if (newLabel.trim() && newFullAddr.trim()) {
                  onAddAddress({
                    label: newLabel.trim(),
                    icon: 'pin',
                    recipient: newRecipient.trim() || 'Abdulaziz Orifjonov',
                    address: `${newCity}, ${newFullAddr.trim()}`,
                    phone: newPhone,
                    isDefault: makeDefault,
                  });
                }
                onNavigate('checkout');
              }}
              className="w-full py-3 rounded-full bg-[#A54B23] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 shadow-md"
            >
              <MapPin className="w-4 h-4" /> {tr("Manzilni saqlash")} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 10 -> Payment Method
  if (screen === 'payment') {
    return (
      <div className="pb-6">
        <MobilePageHeader title={tr("To‘lov usuli")} subtitle={tr("Sizga qulay to‘lov usulini tanlang")} onBack={onBack} />
        <CheckoutStepper step={3} />

        <div className="max-w-5xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 mt-2">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold">
              <CreditCard className="w-4 h-4" /> To‘lov usullar
            </div>
            <div className="space-y-2">
              {[
                {
                  id: 'card' as const,
                  title: tr("Karta orqali to‘lov"),
                  sub: 'Visa, Mastercard, Uzcard, Humo',
                  badges: (
                    <div className="flex items-center gap-1 flex-wrap justify-end">
                      <VisaBadge />
                      <MastercardBadge />
                      <UzcardBadge compact />
                      <HumoBadge compact />
                    </div>
                  ),
                },
                {
                  id: 'click' as const,
                  title: 'Click / Payme',
                  sub: 'Click, Payme, Uzum Pay',
                  badges: (
                    <div className="flex items-center gap-1">
                      <ClickBadge />
                      <PaymeBadge />
                      <UzumBadge />
                    </div>
                  ),
                },
                {
                  id: 'apelsin' as const,
                  title: 'Apelsin',
                  sub: tr("Tez va xavfsiz to‘lov"),
                  badges: <ApelsinBadge />,
                },
                {
                  id: 'cash' as const,
                  title: 'Naqd pulda',
                  sub: 'Mahsulotni olganda to‘lov qilasiz',
                  badges: <Wallet className="w-5 h-5 text-[#5B3623]" />,
                },
              ].map((m) => {
                const active = payMethod === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setPayMethod(m.id)}
                    className={`w-full rounded-2xl p-3 border flex items-center justify-between gap-2 text-left transition ${
                      active ? 'bg-[#FFFDF9] border-[#A54B23]' : 'bg-[#FFFDF9] border-[#EADBD0]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active ? 'border-[#A54B23]' : 'border-[#C8B5A7]'
                        }`}
                      >
                        {active && <span className="w-2 h-2 rounded-full bg-[#A54B23]" />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-bold">{m.title}</div>
                        <div className="text-[10.5px] text-[#7D685C]">{m.sub}</div>
                      </div>
                    </div>
                    {m.badges}
                  </button>
                );
              })}
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[13px] font-extrabold mb-1.5">
                <Ticket className="w-4 h-4" /> Promo kod
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 bg-[#FFFDF9] border border-[#EADBD0] rounded-xl px-3 py-2">
                  <Tag className="w-4 h-4 text-[#7D685C]" />
                  <input
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder={tr("Promo kodni kiriting")}
                    className="w-full bg-transparent text-[12px] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-xl bg-[#A54B23] text-white text-[12px] font-bold"
                >
                  {tr("Qo‘llash")}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12.5px]">
              <div className="font-extrabold text-[14px]">{tr("Buyurtma tafsilotlari")}</div>
              {orderItems.map((it) => (
                <div key={it.productId} className="flex items-center justify-between gap-2 pb-2 border-b border-[#F3E7DC]">
                  <div className="flex items-center gap-2 min-w-0">
                    <img src={it.product.image} alt={it.product.name} className="w-11 h-8 rounded object-cover shrink-0" />
                    <div className="min-w-0">
                      <div className="font-bold truncate">{it.product.name}</div>
                      <div className="text-[10.5px] text-[#7D685C]">{it.product.subtitle} ×{it.quantity}</div>
                    </div>
                  </div>
                  <span className="font-extrabold shrink-0">${(it.product.price * it.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between"><span>Mahsulotlar ({orderItems.length} ta)</span><span className="font-bold">${orderSubtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>{tr("Yetkazib berish")}</span><span className="font-bold">${deliveryCost}</span></div>
              {promoDiscount > 0 && (
                <div className="flex justify-between">
                  <span>{tr("Chegirma")} <span className="text-[#C94B18]">({appliedPromo?.code})</span></span>
                  <span className="font-bold text-[#C94B18]">-${promoDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#EADBD0] flex justify-between items-center">
                <span className="text-[15px] font-extrabold">{tr("Jami to‘lov")}</span>
                <span className="text-[19px] font-extrabold">${orderTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => {
                placeOrder({
                  cart: orderItems.map((o) => ({ productId: o.productId, quantity: o.quantity, selected: true })),
                  addressText: selectedAddress?.address || 'Toshkent shahri',
                  shippingMethod,
                  payMethod,
                  promoCode: appliedPromo?.code,
                  discountPercent: appliedPromo?.percent || 0,
                });
                onClearSelectedCart?.();
                onToast?.('Buyurtma muvaffaqiyatli rasmiylashtirildi!');
                onNavigate('order-success');
              }}
              className="w-full py-3.5 rounded-full bg-[#A54B23] hover:bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              <ShieldCheck className="w-4 h-4" /> {tr("To‘lovni amalga oshirish")} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 11 -> Order Success
  if (screen === 'order-success') {
    const shownItems = lastPlacedOrder?.items || orderItems.map((o) => ({
      productId: o.productId,
      name: o.product.name,
      subtitle: o.product.subtitle,
      price: o.product.price,
      quantity: o.quantity,
      image: o.product.image,
    }));
    const shownSubtotal = lastPlacedOrder?.subtotalUsd ?? orderSubtotal;
    const shownDiscount = lastPlacedOrder?.discountUsd ?? promoDiscount;
    const shownDelivery = lastPlacedOrder?.deliveryUsd ?? deliveryCost;
    const shownTotal = lastPlacedOrder?.totalUsd ?? orderTotal;

    return (
      <div className="max-w-xl mx-auto px-4 py-8 flex flex-col items-center text-center animate-scale-in">
        <div className="relative w-24 h-24 rounded-full bg-[#E1F3DF] flex items-center justify-center mb-3">
          <div className="w-16 h-16 rounded-full bg-[#249A1D] flex items-center justify-center text-white shadow-md">
            <Check className="w-9 h-9 stroke-[3]" />
          </div>
          <span className="absolute -top-1 left-1 w-2 h-2 rounded-full bg-[#F59E0B]" />
          <span className="absolute top-3 -right-2 w-2.5 h-1.5 rounded bg-[#EC4899] rotate-12" />
          <span className="absolute bottom-2 -left-3 w-2 h-2 rounded-full bg-[#3B82F6]" />
          <span className="absolute -bottom-1 right-1 w-2.5 h-2 rounded bg-[#EA580C]" />
        </div>

        <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#241008] leading-tight">
          {tr("Buyurtma muvaffaqiyatli qabul qilindi!")}
        </h1>
        <div className="text-[12.5px] text-[#6E5A4F] mt-2">{tr("Buyurtmangiz raqami:")}</div>
        <div className="mt-1 px-6 py-1.5 rounded-full bg-[#F3DDD0] text-[#A54B23] text-[16px] font-extrabold tracking-wide">
          {lastPlacedOrder?.id || '#SS-784392'}
        </div>
        <p className="text-[12px] text-[#5B4539] mt-2 max-w-[320px]">
          Buyurtma tafsilotlari elektron pochtangiz va telefon raqamingizga yuborildi.
        </p>

        <div className="w-full grid grid-cols-4 gap-1 mt-5 relative">
          <div className="absolute left-8 right-8 top-4 h-[2px] bg-[#E5D5C7]" />
          {[
            { label: 'Qabul qilindi', sub: '17 Dek, 21:41', done: true, icon: Box },
            { label: 'Tayyorlanmoqda', sub: '', done: false, icon: Box },
            { label: 'Yetkazib berilmoqda', sub: '', done: false, icon: Truck },
            { label: 'Yetkazib berildi', sub: '', done: false, icon: Check },
          ].map((st) => {
            const Icon = st.icon;
            return (
              <div key={st.label} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    st.done ? 'bg-[#A54B23] text-white' : 'bg-[#F5E7DA] text-[#6E5A4F] border border-[#E5D5C7]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[9.5px] sm:text-[11px] font-bold mt-1 leading-tight">{st.label}</span>
                {st.sub && <span className="text-[9px] text-[#7D685C]">{st.sub}</span>}
              </div>
            );
          })}
        </div>

        <div className="w-full mt-5 bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 text-left space-y-2.5 text-[12.5px]">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-[14px] flex items-center gap-1.5">
              <Box className="w-4 h-4" /> {tr("Buyurtma tafsilotlari")}
            </span>
            <button onClick={() => onNavigate('order-details')} className="text-[12px] font-bold text-[#A54B23]">
              Batafsil &gt;
            </button>
          </div>
          {shownItems.map((it) => (
            <div key={it.productId} className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
              <div className="flex items-center gap-2 min-w-0">
                <img src={it.image} alt={it.name} className="w-11 h-8 rounded object-cover shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold truncate">{it.name}</div>
                  <div className="text-[10.5px] text-[#7D685C]">{it.subtitle} ×{it.quantity}</div>
                </div>
              </div>
              <span className="font-extrabold shrink-0">${(it.price * it.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between"><span>Mahsulotlar ({shownItems.length} ta)</span><span className="font-bold">${shownSubtotal.toLocaleString()}</span></div>
          <div className="flex justify-between"><span>{tr("Yetkazib berish")}</span><span className="font-bold">${shownDelivery}</span></div>
          {shownDiscount > 0 && (
            <div className="flex justify-between">
              <span>{tr("Chegirma")} {lastPlacedOrder?.promoCode ? <span className="text-[#C94B18]">({lastPlacedOrder.promoCode})</span> : null}</span>
              <span className="font-bold text-[#C94B18]">-${shownDiscount.toLocaleString()}</span>
            </div>
          )}
          <div className="pt-2 border-t border-[#EADBD0] flex justify-between items-center">
            <span className="text-[15.5px] font-extrabold">{tr("Jami to‘lov")}</span>
            <span className="text-[19px] font-extrabold">${shownTotal.toLocaleString()}</span>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <button
            onClick={() => onNavigate('catalog')}
            className="py-3 rounded-xl bg-[#FFFDF9] border border-[#D8C2B2] text-[#241008] text-[13.5px] font-bold flex items-center justify-center gap-1.5"
          >
            <Home className="w-4 h-4" /> {tr("Bosh sahifa")}
          </button>
          <button
            onClick={() => onNavigate('my-orders')}
            className="py-3 rounded-xl bg-[#A54B23] text-white text-[13.5px] font-bold flex items-center justify-center gap-1.5 shadow"
          >
            <Box className="w-4 h-4" /> {tr("Buyurtmalarim")}
          </button>
        </div>
      </div>
    );
  }

  return null;
};
