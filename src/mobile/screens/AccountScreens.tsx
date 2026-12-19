import React, { useState } from 'react';
import {
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  EyeOff,
  Globe,
  Headphones,
  Home,
  Info,
  Landmark,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Pencil,
  Percent,
  Phone,
  Plus,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Star,
  Tag,
  Trash2,
  Truck,
  User,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import {
  CUSTOMER_NOTIFICATIONS,
  CUSTOMER_ORDERS,
  PROFILE_SAVED_ADDRESSES,
} from '../../data/storeData';
import {
  ClickBadge,
  HumoBadge,
  MastercardBadge,
  PaymeBadge,
  ShieldLockIllustration,
  TashkentMapSVG,
  UzbekFlagIcon,
  UzcardBadge,
  VisaBadge,
} from '../../components/BrandIcons';
import type { CustomerScreenId } from '../../types';

interface AccountScreensProps {
  screen: CustomerScreenId;
  onNavigate: (s: CustomerScreenId) => void;
  onBack: () => void;
}

const AccountHeroSubheader: React.FC<{
  title: string;
  subtitle: string;
  onBack?: () => void;
  showBack?: boolean;
}> = ({ title, subtitle, onBack, showBack = true }) => (
  <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 pb-3 flex items-center justify-between gap-4 relative">
    <div className="flex items-center gap-3 min-w-0 z-10">
      {showBack && onBack && (
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-[#F3E5D8] hover:bg-[#EAD6C5] flex items-center justify-center text-[#241008] shrink-0 transition"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}
      <div className="min-w-0">
        <h1 className="text-[20px] sm:text-[26px] font-extrabold text-[#241008] leading-tight truncate">
          {title}
        </h1>
        <p className="text-[12px] sm:text-[13px] text-[#6E5A4F] mt-0.5 truncate">{subtitle}</p>
      </div>
    </div>
    <img
      src="/assets/profile_corner_chair.jpg"
      alt=""
      className="hidden sm:block w-36 h-20 rounded-2xl object-cover opacity-90 border border-[#EADBD0]"
    />
  </div>
);

export const AccountScreens: React.FC<AccountScreensProps> = ({ screen, onNavigate, onBack }) => {
  const [notifToggle, setNotifToggle] = useState(true);
  const [orderTab, setOrderTab] = useState<'Barchasi' | 'Jarayonda' | 'Yetkazildi' | 'Bekor qilingan'>('Barchasi');
  const [selectedCard, setSelectedCard] = useState('visa');
  const [selectedProfileAddr, setSelectedProfileAddr] = useState('p-addr-1');
  const [notifTab, setNotifTab] = useState<'Barchasi' | 'Buyurtmalar' | 'Aksiyalar' | 'Tizim'>('Barchasi');
  const [gender, setGender] = useState<'Erkak' | 'Ayol'>('Erkak');
  const [fullName, setFullName] = useState('Abdulaziz Orifjonov');
  const [email, setEmail] = useState('abdulaziz@gmail.com');
  const [phoneNum, setPhoneNum] = useState('90 123 45 67');
  const [birthDate, setBirthDate] = useState('2003-05-14');
  const [city, setCity] = useState('Toshkent, O‘zbekiston');
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfPw, setShowConfPw] = useState(false);
  const [newPw, setNewPw] = useState('Seatspace');

  // 23 & 32 -> Mening profilim + Logout Modal
  if (screen === 'profile' || screen === 'logout-modal') {
    const menuItems = [
      { icon: ShoppingBag, label: 'Mening buyurtmalarim', to: 'my-orders' as const },
      { icon: Bookmark, label: 'Saqlangan mahsulotlar', to: 'favorites' as const },
      { icon: MapPin, label: 'Manzillarim', to: 'my-addresses' as const },
      { icon: CreditCard, label: 'To‘lov usullari', to: 'payment-methods' as const },
      { icon: Bell, label: 'Bildirishnomalar', toggle: true },
      { icon: Globe, label: 'Til', value: 'O‘zbekcha' },
      { icon: Lock, label: 'Parolni o‘zgartirish', to: 'change-password' as const },
      { icon: Headphones, label: 'Yordam va qo‘llab-quvvatlash', to: 'contact' as const },
      { icon: Info, label: 'Ilova haqida', to: 'about' as const },
    ];

    return (
      <div className="relative pb-6">
        <AccountHeroSubheader
          title="Mening profilim"
          subtitle="Shaxsiy ma’lumotlaringiz va sozlamalar"
          showBack={false}
        />

        <div className="max-w-5xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left User Card */}
          <div className="lg:col-span-4 space-y-3">
            <div
              onClick={() => onNavigate('edit-profile')}
              className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer shadow-sm hover:border-[#A54B23] transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src="/assets/avatar_abdulaziz.jpg"
                    alt="Abdulaziz Orifjonov"
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#EADBD0]"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-[#8E3A17] text-white flex items-center justify-center border-2 border-[#FFFDF9]">
                    <Camera className="w-3 h-3" />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-[16px] font-extrabold text-[#241008] truncate">{fullName}</div>
                  <div className="text-[11.5px] text-[#4E382C] flex items-center gap-1.5 mt-0.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#8E4B2B] shrink-0" />
                    <span className="truncate">{email}</span>
                  </div>
                  <div className="text-[11.5px] text-[#4E382C] flex items-center gap-1.5 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-[#8E4B2B] shrink-0" /> +998 {phoneNum}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6E5A4F] shrink-0" />
            </div>

            <button
              onClick={() => onNavigate('logout-modal')}
              className="w-full py-3 rounded-2xl bg-[#FFFDF9] border border-[#E5D3C4] text-[#C93B2B] text-[13.5px] font-bold flex items-center justify-center gap-2 hover:bg-[#FDEEEB] transition"
            >
              <LogOut className="w-4 h-4" /> Tizimdan chiqish
            </button>
          </div>

          {/* Right Settings Menu */}
          <div className="lg:col-span-8 bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl divide-y divide-[#F3E7DC] overflow-hidden">
            {menuItems.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  onClick={() => {
                    if (m.to) onNavigate(m.to);
                  }}
                  className="px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-[#FAF2EB]/70 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-[#8E4B2B] shrink-0" />
                    <span className="text-[13.5px] font-semibold text-[#241008] truncate">{m.label}</span>
                  </div>
                  {m.toggle ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setNotifToggle(!notifToggle);
                      }}
                      className={`w-10 h-5 rounded-full p-0.5 transition shrink-0 ${
                        notifToggle ? 'bg-[#6D2E13]' : 'bg-[#D9C7B9]'
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                          notifToggle ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-[12px] text-[#6E5A4F] shrink-0">
                      {m.value && <span>{m.value}</span>}
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 32 -> Logout Modal */}
        {screen === 'logout-modal' && (
          <div className="fixed inset-0 bg-[#1B0D06]/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-sm bg-[#FFFDF9] rounded-3xl p-6 shadow-2xl border border-[#EADBD0] text-center relative animate-scale-in">
              <button
                onClick={() => onNavigate('profile')}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full hover:bg-[#F6EAE0] flex items-center justify-center text-[#241008]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-[#FDE4DF] text-[#C93B2B] flex items-center justify-center mx-auto mb-3">
                <LogOut className="w-6 h-6" />
              </div>
              <h2 className="text-[19px] font-extrabold text-[#241008]">Hisobdan chiqish</h2>
              <p className="text-[13px] text-[#6E5A4F] mt-1 leading-snug">
                Haqiqatan ham hisobingizdan chiqmoqchimisiz?
              </p>

              <div className="grid grid-cols-2 gap-2.5 mt-5">
                <button
                  onClick={() => onNavigate('profile')}
                  className="py-2.5 rounded-xl bg-[#FFFDF9] border border-[#DFC9B7] text-[#241008] text-[13px] font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  onClick={() => onNavigate('login')}
                  className="py-2.5 rounded-xl bg-[#8E3A17] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 shadow"
                >
                  <LogOut className="w-3.5 h-3.5" /> Chiqish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 24 -> Profilni tahrirlash
  if (screen === 'edit-profile') {
    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Profilni tahrirlash" subtitle="Shaxsiy ma’lumotlaringizni yangilang" onBack={onBack} />

        <div className="max-w-2xl mx-auto px-3 sm:px-6">
          <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-3xl p-5 sm:p-7 flex flex-col items-center">
            <div className="relative">
              <img src="/assets/avatar_abdulaziz.jpg" alt="Avatar" className="w-24 h-24 rounded-full object-cover border-2 border-[#EADBD0]" />
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#8E3A17] text-white flex items-center justify-center border-2 border-[#FAF2EB] shadow">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <div className="text-[11px] font-bold text-[#6E5A4F]">To‘liq ism</div>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full mt-1 bg-[#FAF2EB] border border-[#E5D3C4] rounded-xl px-3 py-2 text-[13px] font-medium"
                />
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#6E5A4F]">Email</div>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-1 bg-[#FAF2EB] border border-[#E5D3C4] rounded-xl px-3 py-2 text-[13px] font-medium"
                />
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#6E5A4F]">Telefon raqam</div>
                <div className="flex gap-2 mt-1">
                  <div className="flex items-center gap-1 bg-[#FAF2EB] border border-[#E5D3C4] rounded-xl px-2.5 py-2 text-[12px] font-semibold shrink-0">
                    <UzbekFlagIcon /> +998
                  </div>
                  <input
                    value={phoneNum}
                    onChange={(e) => setPhoneNum(e.target.value)}
                    className="flex-1 bg-[#FAF2EB] border border-[#E5D3C4] rounded-xl px-3 py-2 text-[13px] font-medium min-w-0"
                  />
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#6E5A4F]">Tug‘ilgan sana</div>
                <input
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full mt-1 bg-[#FAF2EB] border border-[#E5D3C4] rounded-xl px-3 py-2 text-[13px] font-medium"
                />
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#6E5A4F]">Manzil</div>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full mt-1 bg-[#FAF2EB] border border-[#E5D3C4] rounded-xl px-3 py-2 text-[13px] font-medium"
                >
                  <option>Toshkent, O‘zbekiston</option>
                  <option>Samarqand, O‘zbekiston</option>
                </select>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#6E5A4F]">Jins</div>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {(['Erkak', 'Ayol'] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`py-2 px-3 rounded-xl border flex items-center gap-2 text-[12.5px] font-semibold ${
                        gender === g ? 'bg-[#F6EAE0] border-[#8E3A17] text-[#241008]' : 'bg-[#FAF2EB] border-[#E5D3C4] text-[#5B4539]'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${gender === g ? 'border-[#8E3A17]' : 'border-[#C8B5A7]'}`}>
                        {gender === g && <span className="w-2 h-2 rounded-full bg-[#8E3A17]" />}
                      </span>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              <button
                onClick={onBack}
                className="py-2.5 rounded-full bg-[#FFFDF9] border border-[#DFC9B7] text-[#241008] text-[13px] font-bold flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Bekor qilish
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className="py-3 rounded-full bg-[#8E3A17] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Check className="w-4 h-4" /> O‘zgarishlarni saqlash
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 25 -> Mening buyurtmalarim
  if (screen === 'my-orders') {
    const filtered =
      orderTab === 'Barchasi'
        ? CUSTOMER_ORDERS
        : CUSTOMER_ORDERS.filter((o) =>
            orderTab === 'Jarayonda' ? o.status === 'Jarayonda' || o.status === 'Yetkazib berilmoqda' : o.status === orderTab
          );

    const statusBadge = (status: (typeof CUSTOMER_ORDERS)[number]['status']) => {
      switch (status) {
        case 'Yetkazildi':
          return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold"><Truck className="w-3 h-3" /> Yetkazildi</span>;
        case 'Jarayonda':
          return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DCEAFE] text-[#1D63D8] text-[11px] font-bold"><Package className="w-3 h-3" /> Jarayonda</span>;
        case 'Yetkazib berilmoqda':
          return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF0D7] text-[#C26D13] text-[11px] font-bold">Yetkazib berilmoqda</span>;
        case 'Bekor qilingan':
          return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#C82828] text-[11px] font-bold"><XCircle className="w-3 h-3" /> Bekor qilingan</span>;
      }
    };

    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Mening buyurtmalarim" subtitle="Barcha buyurtmalaringiz holati va tafsilotlari" onBack={onBack} />
        <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {[
              { k: 'Barchasi' as const, label: 'Barchasi (12)' },
              { k: 'Jarayonda' as const, label: 'Jarayonda (2)' },
              { k: 'Yetkazildi' as const, label: 'Yetkazildi (8)' },
              { k: 'Bekor qilingan' as const, label: 'Bekor qilingan (2)' },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setOrderTab(t.k)}
                className={`shrink-0 px-3.5 py-1.5 rounded-xl text-[12px] font-semibold border transition ${
                  orderTab === t.k ? 'bg-[#8E3A17] text-white border-[#8E3A17]' : 'bg-[#FFFDF9] text-[#241008] border-[#EADBD0]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.map((ord) => (
              <div
                key={ord.id}
                onClick={() => onNavigate('order-details')}
                className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3.5 cursor-pointer hover:border-[#A54B23]/50 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between text-[11.5px] pb-2 border-b border-[#F3E7DC]">
                  <span className="font-extrabold text-[#241008]">Buyurtma {ord.id}</span>
                  <span className="text-[#7D685C]">{ord.date}</span>
                </div>
                <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={ord.image} alt={ord.productName} className="w-16 h-13 rounded-xl object-cover shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[14px] font-extrabold text-[#241008] truncate">{ord.productName}</div>
                      <div className="text-[11px] text-[#7D685C]">{ord.subtitle}</div>
                      <div className="text-[13.5px] font-extrabold text-[#8E3A17] mt-0.5 tabular-nums">{ord.totalUzs}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {statusBadge(ord.status)}
                    <ChevronRight className="w-4 h-4 text-[#8E7A6E]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 26 -> Buyurtma tafsilotlari
  if (screen === 'order-details') {
    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Buyurtma tafsilotlari" subtitle="Buyurtma haqida to‘liq ma’lumot" onBack={onBack} />
        <div className="max-w-4xl mx-auto px-3 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7 space-y-3">
            <div
              onClick={() => onNavigate('track-order')}
              className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer hover:border-[#A54B23]"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#F6EAE0] text-[#8E3A17] flex items-center justify-center"><Calendar className="w-4 h-4" /></span>
                <div>
                  <div className="text-[14px] font-extrabold">Buyurtma #SS-10248</div>
                  <div className="text-[11px] text-[#7D685C]">14 Dek, 2026 · 10:24</div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" /> Yetkazildi
              </span>
            </div>

            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <img src="/assets/prod_terracotta_chair.jpg" alt="Lounge kreslo" className="w-16 h-12 rounded-xl object-cover shrink-0" />
                <div className="min-w-0">
                  <div className="text-[14px] font-extrabold truncate">Lounge kreslo</div>
                  <div className="text-[11px] text-[#6E5A4F] flex items-center gap-1.5">
                    Rang: Terrakota <span className="w-2.5 h-2.5 rounded-full bg-[#A5481B] inline-block" />
                  </div>
                  <div className="text-[11px] text-[#6E5A4F]">Soni: 1 dona</div>
                </div>
              </div>
              <div className="text-[14px] font-extrabold text-[#8E3A17] tabular-nums shrink-0">2 490 000 so‘m</div>
            </div>

            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl divide-y divide-[#F3E7DC] text-[12.5px]">
              <div className="p-3.5 flex items-start gap-2.5"><MapPin className="w-4 h-4 text-[#8E4B2B] mt-0.5 shrink-0" /><div><div className="font-bold">Manzil</div><div className="text-[11.5px] text-[#574033]">Toshkent, Sergeli tumani, 268-maktab yonida</div></div></div>
              <div className="p-3.5 flex items-start gap-2.5"><Truck className="w-4 h-4 text-[#8E4B2B] mt-0.5 shrink-0" /><div><div className="font-bold">Yetkazib berish turi</div><div className="text-[11.5px] text-[#574033]">Kuryer orqali</div></div></div>
              <div className="p-3.5 flex items-start gap-2.5"><Calendar className="w-4 h-4 text-[#8E4B2B] mt-0.5 shrink-0" /><div><div className="font-bold">Yetkazib berilgan sana</div><div className="text-[11.5px] text-[#574033]">14 Dek, 2026 · 16:30</div></div></div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3">
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12.5px]">
              <div className="flex justify-between"><span className="text-[#574033] flex items-center gap-2"><Tag className="w-3.5 h-3.5 text-[#8E4B2B]" /> Mahsulotlar (1 dona)</span><span className="font-bold">2 490 000 so‘m</span></div>
              <div className="flex justify-between"><span className="text-[#574033] flex items-center gap-2"><Truck className="w-3.5 h-3.5 text-[#8E4B2B]" /> Yetkazib berish</span><span className="font-bold text-[#15803D]">Bepul</span></div>
              <div className="flex justify-between"><span className="text-[#574033] flex items-center gap-2"><Percent className="w-3.5 h-3.5 text-[#8E4B2B]" /> Chegirma</span><span className="font-bold text-[#C94B18]">– 100 000 so‘m</span></div>
              <div className="pt-2.5 border-t border-[#EADBD0] flex justify-between items-center">
                <span className="font-extrabold text-[14px] flex items-center gap-2"><Wallet className="w-4 h-4 text-[#8E4B2B]" /> Jami to‘lov</span>
                <span className="font-extrabold text-[16px] text-[#8E3A17]">2 390 000 so‘m</span>
              </div>
            </div>

            <button onClick={() => onNavigate('track-order')} className="w-full py-3 rounded-full bg-[#8E3A17] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 shadow-md">
              <ShoppingCart className="w-4 h-4" /> Qayta buyurtma berish / Kuzatish
            </button>
            <button onClick={() => onNavigate('contact')} className="w-full py-2.5 rounded-full bg-[#FFFDF9] border border-[#8E3A17] text-[#241008] text-[13px] font-bold flex items-center justify-center gap-2">
              <Headphones className="w-4 h-4" /> Yordam markazi
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 27 -> Buyurtmani kuzatish
  if (screen === 'track-order') {
    const timeline = [
      { title: 'Buyurtma qabul qilindi', time: '14 Dek, 10:24', done: true, active: false, icon: Package },
      { title: 'Tayyorlanmoqda', time: '14 Dek, 11:05', done: true, active: false, icon: Package },
      { title: 'Yetkazib berildi (yo‘lda)', time: '14 Dek, 14:20', done: true, active: true, icon: Truck },
      { title: 'Yetkazib berildi', time: 'Taxminiy vaqt: 14 Dek, 16:30', done: false, active: false, icon: Home },
    ];

    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Buyurtmani kuzatish" subtitle="Buyurtmangizning joriy holatini real vaqtda kuzating" onBack={onBack} />
        <div className="max-w-4xl mx-auto px-3 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 space-y-3">
            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#8E4B2B]" />
                <div>
                  <div className="text-[13.5px] font-extrabold">Buyurtma #SS-10248</div>
                  <div className="text-[10.5px] text-[#7D685C]">14 Dek, 2026 · 10:24</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10.5px] font-bold flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" /> Yetkazilmoqda
              </span>
            </div>

            <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 space-y-2.5">
              {timeline.map((t) => {
                const Icon = t.icon;
                return (
                  <div key={t.title} className={`flex items-center gap-2.5 rounded-xl p-2 ${t.active ? 'bg-[#F8DEC9]/75' : ''}`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${t.done ? 'bg-[#1F8A24] text-white' : 'border-2 border-[#B5A194] bg-white'}`}>
                      {t.done && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <Icon className="w-4 h-4 text-[#8E4B2B] shrink-0" />
                    <div>
                      <div className="text-[12.5px] font-bold text-[#241008]">{t.title}</div>
                      <div className="text-[10.5px] text-[#6E5A4F]">{t.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-6 space-y-3">
            <div className="relative rounded-2xl overflow-hidden border border-[#EADBD0] h-48 sm:h-56">
              <TashkentMapSVG variant="tracking" />
              <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-[#FFFDF9]/95 rounded-xl px-3 py-1.5 shadow text-[11px] whitespace-nowrap">
                <div className="text-[9.5px] text-[#6E5A4F]">Taxminiy yetkazib berish vaqti</div>
                <div className="font-extrabold text-[#8E3A17]">16:30 <span className="font-normal text-[#4E382C]">(30 daqiqa qoldi)</span></div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button onClick={() => onNavigate('contact')} className="py-2.5 rounded-full bg-[#8E3A17] text-white text-[12.5px] font-bold flex items-center justify-center gap-1.5 shadow">
                <MessageSquare className="w-3.5 h-3.5" /> Kuryer bilan bog‘lanish
              </button>
              <button onClick={() => onNavigate('contact')} className="py-2.5 rounded-full bg-[#FFFDF9] border border-[#DFC9B7] text-[#241008] text-[12.5px] font-bold flex items-center justify-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Qo‘llab-quvvatlash
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 28 -> Mening manzillarim
  if (screen === 'my-addresses') {
    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Mening manzillarim" subtitle="Buyurtmalarni yetkazib berish manzillari" onBack={onBack} />
        <div className="max-w-4xl mx-auto px-3 sm:px-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PROFILE_SAVED_ADDRESSES.map((addr) => {
              const active = selectedProfileAddr === addr.id;
              const Icon = addr.icon === 'home' ? Home : addr.icon === 'work' ? Briefcase : MapPin;
              return (
                <div key={addr.id} onClick={() => setSelectedProfileAddr(addr.id)} className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3.5 cursor-pointer hover:border-[#A54B23]">
                  {addr.isDefault && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#8E3A17] text-white text-[10px] font-bold mb-2">
                      <Star className="w-3 h-3 fill-white" /> Asosiy manzil
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-[#F6EAE0] text-[#8E4B2B] flex items-center justify-center shrink-0"><Icon className="w-5 h-5" /></span>
                      <div className="text-[11.5px] space-y-0.5 min-w-0">
                        <div className="text-[14px] font-extrabold text-[#241008]">{addr.label}</div>
                        <div className="text-[#4E382C] flex items-start gap-1"><MapPin className="w-3.5 h-3.5 text-[#8E4B2B] shrink-0 mt-0.5" /> <span>{addr.address}</span></div>
                        <div className="text-[#241008] font-medium flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-[#8E4B2B]" /> {addr.phone}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between gap-4 shrink-0">
                      <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? 'border-[#8E3A17]' : 'border-[#C8B5A7]'}`}>
                        {active && <span className="w-2.5 h-2.5 rounded-full bg-[#8E3A17]" />}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="w-7 h-7 rounded-lg bg-[#F6EAE0] text-[#8E4B2B] flex items-center justify-center"><Pencil className="w-3.5 h-3.5" /></span>
                        <span className="w-7 h-7 rounded-lg bg-[#F6EAE0] text-[#C93B2B] flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button onClick={() => onNavigate('delivery')} className="max-w-sm w-full py-3 rounded-full bg-[#8E3A17] text-white text-[13.5px] font-bold flex items-center justify-center gap-1.5 shadow-md">
            <Plus className="w-4 h-4" /> Yangi manzil qo‘shish
          </button>
        </div>
      </div>
    );
  }

  // 29 -> To'lov usullari
  if (screen === 'payment-methods') {
    const cards = [
      { id: 'visa', title: 'Visa •••• 4821', sub: 'Amal qilish muddati: 08/29', badge: <VisaBadge />, primary: true },
      { id: 'mc', title: 'Mastercard •••• 9907', sub: 'Amal qilish muddati: 05/28', badge: <MastercardBadge /> },
      { id: 'humo', title: 'Humo •••• 1234', badge: <HumoBadge /> },
      { id: 'uzcard', title: 'Uzcard •••• 5678', badge: <UzcardBadge /> },
    ];

    return (
      <div className="pb-6">
        <AccountHeroSubheader title="To‘lov usullari" subtitle="Buyurtmalaringiz uchun qulay to‘lov usullarini boshqaring" onBack={onBack} />
        <div className="max-w-4xl mx-auto px-3 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2.5">
            <div className="text-[14px] font-extrabold">Saqlangan to‘lov usullari</div>
            {cards.map((c) => {
              const active = selectedCard === c.id;
              return (
                <button key={c.id} onClick={() => setSelectedCard(c.id)} className="w-full bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center justify-between text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-14 flex justify-center">{c.badge}</div>
                    <div>
                      <div className="text-[13px] font-extrabold">{c.title}</div>
                      {c.sub && <div className="text-[10.5px] text-[#7D685C]">{c.sub}</div>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.primary && <span className="px-2 py-0.5 rounded-full bg-[#F6EAE0] text-[#8E3A17] text-[10px] font-bold">★ Asosiy</span>}
                    <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? 'border-[#8E3A17]' : 'border-[#C8B5A7]'}`}>
                      {active && <span className="w-2.5 h-2.5 rounded-full bg-[#8E3A17]" />}
                    </span>
                  </div>
                </button>
              );
            })}
            <button className="w-full py-2.5 rounded-full bg-[#FFFDF9] border border-[#8E3A17] text-[#241008] text-[13px] font-bold flex items-center justify-center gap-1.5">
              <Plus className="w-4 h-4" /> Yangi karta qo‘shish
            </button>
          </div>

          <div className="space-y-2.5">
            <div className="text-[14px] font-extrabold">Boshqa to‘lov usullari</div>
            {[
              { icon: <ClickBadge />, title: 'Click orqali to‘lov', sub: 'Click ilovasi orqali tezkor to‘lov' },
              { icon: <PaymeBadge />, title: 'Payme orqali to‘lov', sub: 'Payme ilovasi orqali to‘lov' },
              { icon: <Wallet className="w-5 h-5 text-[#241008]" />, title: 'Naqd to‘lov', sub: 'Buyurtmani olganda to‘lash' },
              { icon: <Landmark className="w-5 h-5 text-[#241008]" />, title: 'Bank o‘tkazmasi', sub: 'Hisob raqamiga o‘tkazma qilish' },
            ].map((o) => (
              <div key={o.title} className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 flex justify-center">{o.icon}</div>
                  <div>
                    <div className="text-[13px] font-extrabold">{o.title}</div>
                    <div className="text-[10.5px] text-[#7D685C]">{o.sub}</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8E7A6E]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 30 -> Bildirishnomalar
  if (screen === 'notifications') {
    const iconBadge = (type: string) => {
      switch (type) {
        case 'truck': return <span className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center shrink-0"><Truck className="w-5 h-5" /></span>;
        case 'percent': return <span className="w-10 h-10 rounded-xl bg-[#FEE2E2] text-[#C82828] flex items-center justify-center shrink-0"><Percent className="w-5 h-5" /></span>;
        case 'package': return <span className="w-10 h-10 rounded-xl bg-[#DCEAFE] text-[#1D63D8] flex items-center justify-center shrink-0"><Package className="w-5 h-5" /></span>;
        case 'star': return <span className="w-10 h-10 rounded-xl bg-[#FEF0D7] text-[#C26D13] flex items-center justify-center shrink-0"><Star className="w-5 h-5" /></span>;
        case 'bell': return <span className="w-10 h-10 rounded-xl bg-[#EFE7FE] text-[#7C3AED] flex items-center justify-center shrink-0"><Bell className="w-5 h-5" /></span>;
        default: return <span className="w-10 h-10 rounded-xl bg-[#EDE6E0] text-[#4E382C] flex items-center justify-center shrink-0"><Package className="w-5 h-5" /></span>;
      }
    };
    const filterGroup = (arr: typeof CUSTOMER_NOTIFICATIONS.bugun) =>
      notifTab === 'Barchasi' ? arr : arr.filter((n) => n.group === notifTab);

    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Bildirishnomalar" subtitle="Buyurtmalar, aksiya va boshqa muhim xabarlar" onBack={onBack} />
        <div className="max-w-3xl mx-auto px-3 sm:px-6 space-y-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {[
              { k: 'Barchasi' as const, label: 'Barchasi (12)' },
              { k: 'Buyurtmalar' as const, label: 'Buyurtmalar (5)' },
              { k: 'Aksiyalar' as const, label: 'Aksiyalar (4)' },
              { k: 'Tizim' as const, label: 'Tizim (3)' },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setNotifTab(t.k)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold border ${
                  notifTab === t.k ? 'bg-[#8E3A17] text-white border-[#8E3A17]' : 'bg-[#FFFDF9] text-[#241008] border-[#EADBD0]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {[
            { label: 'Bugun', list: filterGroup(CUSTOMER_NOTIFICATIONS.bugun) },
            { label: 'Kecha', list: filterGroup(CUSTOMER_NOTIFICATIONS.kecha) },
            { label: 'Oldingi bildirishnomalar', list: filterGroup(CUSTOMER_NOTIFICATIONS.oldingi) },
          ].map(
            (sec) =>
              sec.list.length > 0 && (
                <div key={sec.label}>
                  <div className="text-[13.5px] font-extrabold text-[#241008] mb-2">{sec.label}</div>
                  <div className="space-y-2">
                    {sec.list.map((n: any) => (
                      <div key={n.id} className="bg-[#FFFDF9] border border-[#EADBD0] rounded-2xl p-3 flex items-center justify-between gap-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          {iconBadge(n.iconType)}
                          <div className="min-w-0">
                            <div className="text-[13px] font-extrabold text-[#241008] truncate">{n.title}</div>
                            <div className="text-[11px] text-[#574033] leading-snug">{n.body}</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className="text-[10.5px] text-[#7D685C]">{n.time}</span>
                          {n.unread && <span className="w-2.5 h-2.5 rounded-full bg-[#A54B23]" />}
                          {n.thumb && <img src={n.thumb} alt="" className="w-10 h-8 rounded-lg object-cover" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
          )}
        </div>
      </div>
    );
  }

  // 31 -> Parolni o'zgartirish
  if (screen === 'change-password') {
    const hasLen = newPw.length >= 8;
    const hasUpper = /[A-Z]/.test(newPw);
    const hasNum = /\d/.test(newPw);
    const hasSpec = /[!@#$%^&*(),.?":{}|<>]/.test(newPw);

    return (
      <div className="pb-6">
        <AccountHeroSubheader title="Parolni o‘zgartirish" subtitle="Hisobingiz xavfsizligi uchun yangi parol o‘rnating" onBack={onBack} />
        <div className="max-w-lg mx-auto px-3 sm:px-6">
          <div className="bg-[#FFFDF9] border border-[#EADBD0] rounded-3xl p-5 sm:p-6 space-y-3">
            <ShieldLockIllustration />

            <div>
              <label className="text-[12px] font-bold">Joriy parol</label>
              <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#DFC9B7] rounded-full px-3.5 py-2.5">
                <Lock className="w-4 h-4 text-[#8E4B2B]" />
                <input type={showOldPw ? 'text' : 'password'} placeholder="Hozirgi parolingizni kiriting" className="flex-1 bg-transparent text-[12.5px] focus:outline-none min-w-0" />
                <button onClick={() => setShowOldPw(!showOldPw)}>{showOldPw ? <Eye className="w-4 h-4 text-[#6E5A4F]" /> : <EyeOff className="w-4 h-4 text-[#6E5A4F]" />}</button>
              </div>
            </div>

            <div>
              <label className="text-[12px] font-bold">Yangi parol</label>
              <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#DFC9B7] rounded-full px-3.5 py-2.5">
                <Lock className="w-4 h-4 text-[#8E4B2B]" />
                <input type={showNewPw ? 'text' : 'password'} value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder="Yangi parolni kiriting" className="flex-1 bg-transparent text-[12.5px] focus:outline-none min-w-0" />
                <button onClick={() => setShowNewPw(!showNewPw)}>{showNewPw ? <Eye className="w-4 h-4 text-[#6E5A4F]" /> : <EyeOff className="w-4 h-4 text-[#6E5A4F]" />}</button>
              </div>
            </div>

            <div>
              <label className="text-[12px] font-bold">Yangi parolni tasdiqlang</label>
              <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#DFC9B7] rounded-full px-3.5 py-2.5">
                <Lock className="w-4 h-4 text-[#8E4B2B]" />
                <input type={showConfPw ? 'text' : 'password'} placeholder="Yangi parolni qayta kiriting" className="flex-1 bg-transparent text-[12.5px] focus:outline-none min-w-0" />
                <button onClick={() => setShowConfPw(!showConfPw)}>{showConfPw ? <Eye className="w-4 h-4 text-[#6E5A4F]" /> : <EyeOff className="w-4 h-4 text-[#6E5A4F]" />}</button>
              </div>
            </div>

            <div className="bg-[#EEF4E8] border border-[#D4E2C8] rounded-2xl p-3 space-y-1.5 text-[11.5px]">
              <div className="font-extrabold flex items-center gap-2 text-[#241008]"><Info className="w-4 h-4" /> Parol talablari:</div>
              {[
                { ok: hasLen, text: 'Kamida 8 ta belgi' },
                { ok: hasUpper, text: 'Kamida bitta katta harf (A–Z)' },
                { ok: hasNum, text: 'Kamida bitta raqam (0–9)' },
                { ok: hasSpec, text: 'Kamida bitta maxsus belgi (!@#$% etc.)' },
              ].map((r) => (
                <div key={r.text} className="flex items-center gap-2">
                  {r.ok ? (
                    <span className="w-4 h-4 rounded-full bg-[#389E34] text-white flex items-center justify-center shrink-0"><Check className="w-2.5 h-2.5 stroke-[3]" /></span>
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-[#8E7A6E] shrink-0" />
                  )}
                  <span>{r.text}</span>
                </div>
              ))}
            </div>

            <button onClick={() => onNavigate('profile')} className="w-full py-3 rounded-full bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md">
              <Check className="w-4 h-4" /> Parolni yangilash
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
