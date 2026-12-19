import React, { useState } from 'react';
import {
  Activity,
  BarChart2,
  Bell,
  Box,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Download,
  Eye,
  FileText,
  Globe,
  Key,
  Layers,
  Laptop,
  Lightbulb,
  Lock,
  Monitor,
  Palette,
  Pencil,
  Printer,
  RefreshCw,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Trash2,
  Trophy,
  User,
  UserCheck,
  UserMinus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { ACTIVITY_LOGS, ADMIN_USERS_LIST } from '../../data/adminData';
import { SeatSpaceChairIcon, UzbekFlagIcon, UzbekistanMapSVG } from '../../components/BrandIcons';
import { DonutChart, SmoothAreaChart } from '../../components/Charts';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { AdminKpiCard, AdminStatusPill } from '../AdminShell';

// 51_Reports.png -> Hisobotlar va analitika
export const AdminReportsScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [periodTab, setPeriodTab] = useState<'Kunlik' | 'Haftalik' | 'Oylik' | 'Yillik'>('Oylik');
  const [activeRegion, setActiveRegion] = useState('Toshkent');

  const salesSeries = [
    { label: 'Iyul', value: 9000000 },
    { label: 'Avg', value: 14000000 },
    { label: 'Sen', value: 17000000 },
    { label: 'Okt', value: 17200000 },
    { label: 'Nov', value: 24500000 },
    { label: 'Dek', value: 27400000, highlight: true },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<Wallet className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Umumiy savdo")} value="27,400,000 so‘m" trend="↑ +18%" />
        <AdminKpiCard icon={<ShoppingCart className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label="Buyurtmalar soni" value="1,842" trend="↑ +15%" />
        <AdminKpiCard icon={<Users className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Yangi mijozlar")} value="542" trend="↑ +22%" />
        <AdminKpiCard icon={<Box className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Sotilgan mahsulotlar")} value="3,920" trend="↑ +17%" />
        <AdminKpiCard icon={<BarChart2 className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("O‘rtacha buyurtma")} value="14,878 so‘m" trend="↑ +6%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-9 space-y-4 min-w-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[14.5px] font-extrabold">📈 Savdo dinamikasi</span>
                <div className="flex gap-1 bg-[#FAF2EB] p-0.5 rounded-xl border border-[#EADBD0] text-[11px]">
                  {(['Kunlik', 'Haftalik', 'Oylik', 'Yillik'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setPeriodTab(t)}
                      className={`px-2 py-1 rounded-lg font-semibold ${
                        periodTab === t ? 'bg-[#8E3A17] text-white' : 'text-[#4E382C]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <SmoothAreaChart
                data={salesSeries}
                yLabels={['32M', '28M', '24M', '20M', '16M', '12M', '8M', '4M', '0']}
                maxVal={32000000}
                formatTooltipVal={(v) => `${(v / 1000000).toFixed(1)}M`}
                height={175}
              />
            </div>

            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
              <div className="text-[14.5px] font-extrabold mb-3">{tr("🏷 Sotuvlar kategoriyalar bo‘yicha")}</div>
              <DonutChart
                centerTop="27.4M"
                centerSub={tr("so‘m")}
                size={145}
                segments={[
                  { label: tr("Kreslolar"), value: '42.6%', percent: 42.6, color: '#F97316' },
                  { label: tr("Divanlar"), value: '24.1%', percent: 24.1, color: '#A855F7' },
                  { label: tr("Stollar"), value: '12.4%', percent: 12.4, color: '#2563EB' },
                  { label: 'Lampalar', value: '8.7%', percent: 8.7, color: '#22C55E' },
                  { label: tr("Aksessuarlar"), value: '7.6%', percent: 7.6, color: '#EC4899' },
                  { label: tr("Boshqalar"), value: '4.6%', percent: 4.6, color: '#C7BDB6' },
                ]}
              />
            </div>
          </div>

          {/* Top Products & Regions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5">
              <div className="text-[14.5px] font-extrabold flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#A54B23]" /> Top sotiladigan mahsulotlar
              </div>
              {[
                { name: 'Lounge kreslo', val: 642, pct: 95, img: '/assets/prod_terracotta_chair.jpg', color: '#A54B23' },
                { name: 'Divan Comfort', val: 518, pct: 80, img: '/assets/prod_modena_sofa.jpg', color: '#E06D2B' },
                { name: 'Ish stoli Modern', val: 396, pct: 62, img: '/assets/prod_round_table.jpg', color: '#F28B3C' },
                { name: 'Ofis kreslosi Pro', val: 284, pct: 46, img: '/assets/prod_office_chair.jpg', color: '#F59E4D' },
                { name: 'Pol lampa Elegance', val: 231, pct: 35, img: '/assets/prod_arco_lamp.jpg', color: '#F6AA64' },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-2.5 text-[12px]">
                  <img src={p.img} alt="" className="w-8 h-7 rounded object-cover shrink-0" />
                  <span className="w-32 font-semibold truncate">{p.name}</span>
                  <div className="flex-1 h-4 rounded bg-[#F5EAE0] overflow-hidden">
                    <div className="h-full rounded animate-bar-grow" style={{ width: `${p.pct}%`, backgroundColor: p.color }} />
                  </div>
                  <span className="font-extrabold w-8 text-right">{p.val}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
              <div className="text-[14.5px] font-extrabold mb-2">{tr("📍 Sotuvlar hududlar bo‘yicha")}</div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <div className="sm:col-span-6 h-36">
                  <UzbekistanMapSVG activeRegion={activeRegion} onSelect={setActiveRegion} />
                </div>
                <div className="sm:col-span-6 space-y-2 text-[11.5px]">
                  {[
                    { r: 'Toshkent', p: 38.6 },
                    { r: 'Namangan', p: 12.4 },
                    { r: 'Farg‘ona', p: 9.8 },
                    { r: 'Andijon', p: 8.1 },
                    { r: 'Boshqa hududlar', p: 31.1 },
                  ].map((item) => (
                    <div key={item.r}>
                      <div className="flex justify-between font-bold">
                        <span>{item.r}</span>
                        <span>{item.p}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#F3E7DC] overflow-hidden mt-0.5">
                        <div className="h-full rounded-full bg-[#A54B23] animate-bar-grow" style={{ width: `${item.p * 2}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 overflow-x-auto">
              <div className="text-[14.5px] font-extrabold mb-2">{tr("📋 So‘nggi buyurtmalar")}</div>
              <table className="w-full text-left text-[11.5px]">
                <thead>
                  <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                    <th className="py-1.5">ID</th>
                    <th className="py-1.5">{tr("Mijoz")}</th>
                    <th className="py-1.5">{tr("Summa")}</th>
                    <th className="py-1.5">{tr("Holat")}</th>
                    <th className="py-1.5">{tr("Sana")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EAE0]">
                  {[
                    { id: '#SS-01841', name: 'Madina Karimova', sum: '3,200,000 so‘m', st: 'Yetkazilgan', dt: '17 Dec, 15:10' },
                    { id: '#SS-01840', name: 'Oybek Saidov', sum: '5,400,000 so‘m', st: 'Jarayonda', dt: '17 Dec, 14:25' },
                    { id: '#SS-01839', name: 'Dilnoza Aliyeva', sum: '4,320,000 so‘m', st: 'Kutilmoqda', dt: '17 Dec, 13:50' },
                    { id: '#SS-01838', name: 'Sanjar Rasulov', sum: '3,600,000 so‘m', st: 'Yetkazilgan', dt: '17 Dec, 12:28' },
                    { id: '#SS-01837', name: 'Sara Abduqodirova', sum: '1,250,000 so‘m', st: 'Yetkazilgan', dt: '17 Dec, 11:46' },
                  ].map((r) => (
                    <tr key={r.id}>
                      <td className="py-2 font-bold text-[#A54B23] underline">{r.id}</td>
                      <td className="py-2 font-semibold">{r.name}</td>
                      <td className="py-2 font-bold">{r.sum}</td>
                      <td className="py-2"><AdminStatusPill status={r.st} /></td>
                      <td className="py-2 text-[#6E5A4F]">{r.dt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:col-span-5 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2 text-[11.5px]">
              <div className="text-[14.5px] font-extrabold flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-4 h-4 text-[#A54B23]" /> Asosiy xulosalar
              </div>
              {[
                'Savdo o‘tgan davrga nisbatan 18% ga oshdi.',
                'Yangi mijozlar soni 22% ga ko‘paydi.',
                'Eng ko‘p sotilgan kategoriya: Kreslolar (42.6%).',
                'O‘rtacha buyurtma summasi: 14,878 so‘m.',
                'Toshkent hududi umumiy savdoning 38.6% ini tashkil etdi.',
              ].map((tip) => (
                <div key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Filter & Export Column */}
        <div className="lg:col-span-3 space-y-4 min-w-0">
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-3 text-[12px]">
            <div className="text-[14.5px] font-extrabold">▾ Hisobot filtrlari</div>
            <div>
              <label className="font-bold">Davr</label>
              <div className="mt-1 px-3 py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]">1 Dec, 2026 – 17 Dec, 2026</div>
            </div>
            <div>
              <label className="font-bold">{tr("Kategoriya")}</label>
              <select className="w-full mt-1 px-3 py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]"><option>{tr("Barchasi")}</option></select>
            </div>
            <div>
              <label className="font-bold">Brend</label>
              <select className="w-full mt-1 px-3 py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]"><option>{tr("Barchasi")}</option></select>
            </div>
            <div>
              <label className="font-bold">Yetkazib berish holati</label>
              <select className="w-full mt-1 px-3 py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]"><option>{tr("Barchasi")}</option></select>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-[#8E3A17] text-white font-bold">
              ↻ Hisobotni yangilash
            </button>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2 text-[12.5px]">
            <div className="text-[14.5px] font-extrabold mb-1">⬇ Hisobotni yuklab olish</div>
            {[
              { label: 'PDF hisobot', badge: 'PDF', bg: '#FEE2E2', col: '#C82828' },
              { label: 'Excel (XLSX)', badge: 'X', bg: '#DCFCE7', col: '#15803D' },
              { label: 'CSV (jadval)', badge: 'CSV', bg: '#EFE7FE', col: '#7C3AED' },
              { label: 'Chop etish', badge: '🖨', bg: '#FBEBE2', col: '#A54B23' },
            ].map((b) => (
              <button
                key={b.label}
                className="w-full p-2.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] flex items-center justify-between font-semibold hover:bg-[#F3E4D7]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold" style={{ backgroundColor: b.bg, color: b.col }}>
                    {b.badge}
                  </span>
                  {b.label}
                </span>
                <span>›</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 52_Admin_Users.png -> Administratorlar va rollar
export const AdminUsersScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [tab, setTab] = useState<'admins' | 'roles' | 'perms'>('admins');
  const [selected, setSelected] = useState(ADMIN_USERS_LIST[0]);

  const permissions = [
    'Boshqaruv paneli',
    'Aksiyalar va chegirmalar',
    'Buyurtmalarni boshqarish',
    'Bannerlar',
    'Mahsulotlarni boshqarish',
    'Administratorlar va rollar',
    'Mijozlar',
    'Sozlamalar',
    'Hisobotlar va analitika',
    'Barcha ruxsatlar',
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<Users className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label="Jami adminlar" value="12" trend="↑ +20%" />
        <AdminKpiCard icon={<UserCheck className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label="Faol adminlar" value="10" subText="(83.3%)" />
        <AdminKpiCard icon={<UserMinus className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label="Nofaol adminlar" value="2" subText="(16.7%)" />
        <AdminKpiCard icon={<Layers className="w-5 h-5 text-[#7C3AED]" />} iconBg="#EFE7FE" label="Jami rollar" value="5" />
        <AdminKpiCard icon={<Key className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label="Ruxsatlar (permissions)" value="28" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-2.5">
        <div className="flex items-center gap-2">
          {[
            { k: 'admins' as const, label: 'Administratorlar (12)' },
            { k: 'roles' as const, label: 'Rollar (5)' },
            { k: 'perms' as const, label: 'Ruxsatlar (28)' },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`px-3.5 py-1.5 rounded-xl text-[12px] font-bold ${
                tab === t.k ? 'bg-[#8E3A17] text-white' : 'bg-[#FAF2EB] text-[#4E382C]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button className="px-4 py-2 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">
          {tr("+ Yangi administrator")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 overflow-x-auto min-w-0">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[15px] font-extrabold">{tr("👥 Administratorlar ro‘yxati")}</span>
            <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">
              {tr("Export (Excel)")}
            </button>
          </div>
          <table className="w-full min-w-[740px] text-left text-[11.5px]">
            <thead>
              <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                <th className="py-2">#</th>
                <th className="py-2">{tr("Foto")}</th>
                <th className="py-2">{tr("To‘liq ism")}</th>
                <th className="py-2">Email</th>
                <th className="py-2">{tr("Rol")}</th>
                <th className="py-2">{tr("Bo‘lim")}</th>
                <th className="py-2">{tr("Holat")}</th>
                <th className="py-2">{tr("Oxirgi kirish")}</th>
                <th className="py-2 text-right">{tr("Amallar")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EAE0]">
              {ADMIN_USERS_LIST.map((u) => (
                <tr
                  key={u.id}
                  onClick={() => setSelected(u)}
                  className={`cursor-pointer ${selected.id === u.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'}`}
                >
                  <td className="py-2">{u.id}</td>
                  <td className="py-2 pr-2"><img src={u.avatar} alt="" className="w-7 h-7 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" /></td>
                  <td className="py-2 font-bold whitespace-nowrap">{u.name}</td>
                  <td className="py-2 text-[#574033]">{u.email}</td>
                  <td className="py-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#FEF0D7] text-[#C26D13] text-[10.5px] font-bold">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2">{u.department}</td>
                  <td className="py-2"><AdminStatusPill status={u.status} /></td>
                  <td className="py-2 whitespace-nowrap">{u.lastLogin}</td>
                  <td className="py-2 text-right">
                    <div className="inline-flex gap-1">
                      <button className="p-1 rounded bg-[#FAF2EB]"><Pencil className="w-3.5 h-3.5" /></button>
                      <button className="p-1 rounded bg-[#FEE2E2] text-[#C82828]"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0">
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold">{tr("👥 Administrator ma’lumotlari")}</span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <img src={selected.avatar} alt="" className="w-14 h-14 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
              <div>
                <div className="text-[15px] font-extrabold">{selected.name}</div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FEF0D7] text-[#C26D13] text-[10.5px] font-bold">
                  👑 {selected.role}
                </span>
              </div>
            </div>
            <AdminStatusPill status={selected.status} />
          </div>

          <div className="space-y-1.5 text-[11.5px] pt-1">
            <div>✉ {selected.email}</div>
            <div>📞 {selected.phone}</div>
            <div>📅 Qo‘shilgan sana: {selected.joined}</div>
            <div>🕒 Oxirgi kirish: {selected.lastLogin}</div>
          </div>

          <div className="pt-2 border-t border-[#F3E7DC]">
            <div className="text-[12.5px] font-extrabold mb-1.5">👑 Rol va ruxsatlar</div>
            <select className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-1.5 text-[12px] font-bold mb-2">
              <option>{selected.role}</option>
              <option>Admin</option>
              <option>Manager</option>
            </select>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5 text-[10.5px]">
              {permissions.map((perm) => (
                <label key={perm} className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-[#15803D] text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span className="truncate">{perm}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-bold">↻ Rolni o‘zgartirish</button>
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-bold">🔑 Parolni yangilash</button>
          </div>
          <button className="w-full py-2 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[12px] font-bold">
            🗑 Administratorni o‘chirish
          </button>
        </div>
      </div>
    </div>
  );
};

// 53_Settings.png -> Sozlamalar
export const AdminSettingsScreen: React.FC = () => {
  const { tr, lang, setLang, theme: appTheme, setTheme: setAppTheme } = useAppPrefs();
  const [section, setSection] = useState('Umumiy sozlamalar');
  const [themeMode, setThemeMode] = useState<'Yorug‘' | 'Qorong‘i' | 'Tizim bo‘yicha'>(
    appTheme === 'dark' ? 'Qorong‘i' : 'Yorug‘'
  );
  const [accent, setAccent] = useState('#A5522D');
  const [maint, setMaint] = useState(false);
  const [notifOrder, setNotifOrder] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  const tabs = [
    { t: 'Umumiy sozlamalar', sub: tr("Do‘kon ma’lumotlari"), icon: Settings },
    { t: 'Ko‘rinish', sub: 'Tema, ranglar, logotip', icon: Palette },
    { t: 'Tizim sozlamalari', sub: 'Valyuta, til, vaqt', icon: Globe },
    { t: 'Bildirishnomalar', sub: 'Email, SMS, Telegram', icon: Bell },
    { t: 'Integratsiyalar', sub: 'To‘lov, yetkazib berish, API', icon: Layers },
    { t: 'Xavfsizlik', sub: 'Parol, 2FA, kirishlar', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = section === item.t;
          return (
            <button
              key={item.t}
              onClick={() => setSection(item.t)}
              className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition ${
                active ? 'bg-[#8E3A17] border-[#8E3A17] text-white shadow' : 'bg-[#FFFDFB] border-[#EADBD0] text-[#241008]'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <div className="min-w-0">
                <div className="text-[12px] font-bold truncate">{tr(item.t)}</div>
                <div className={`text-[10px] truncate ${active ? 'text-white/80' : 'text-[#6E5A4F]'}`}>{tr(item.sub)}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3.5 sm:p-5 space-y-4 min-w-0">
          <div className="flex items-center gap-2.5 pb-2 border-b border-[#F3E7DC]">
            <Store className="w-5 h-5 text-[#A54B23]" />
            <div>
              <div className="text-[15px] font-extrabold">{tr('Umumiy sozlamalar')}</div>
              <div className="text-[11px] text-[#6E5A4F]">{tr('Do‘kon haqida asosiy ma’lumotlar')}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 space-y-3">
              <div>
                <label className="text-[12px] font-bold">{tr("Do‘kon nomi *")}</label>
                <input defaultValue="Seat & Space" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px] font-semibold" />
              </div>
              <div>
                <label className="text-[12px] font-bold">Qisqa tavsif</label>
                <textarea rows={2} defaultValue="Zamonaviy ofis va uy mebellari do‘koni" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]" />
              </div>
              <div>
                <label className="text-[12px] font-bold">To‘liq tavsif</label>
                <textarea
                  rows={3}
                  defaultValue="Seat & Space — ofis, uy va tijorat uchun sifatli, zamonaviy va qulay mebellar. Keng assortiment, ishonchli yetkazib berish va kafolat."
                  className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12px]"
                />
              </div>
            </div>

            <div className="md:col-span-5 space-y-4">
              <div>
                <label className="text-[12px] font-bold">Logo</label>
                <div className="mt-1 flex items-center gap-3">
                  <div className="w-24 h-20 rounded-xl border border-dashed border-[#DFC9B7] bg-[#FAF2EB] flex flex-col items-center justify-center">
                    <SeatSpaceChairIcon className="w-8 h-8" />
                    <span className="text-[10px] font-extrabold">Seat &amp; Space</span>
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <button className="w-full py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">{tr("O‘zgartirish")}</button>
                    <button className="w-full py-1.5 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[11.5px] font-semibold">{tr("O‘chirish")}</button>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[12px] font-bold">Favicon (16×16, 32×32)</label>
                <div className="mt-1 flex items-center gap-2">
                  <div className="w-12 h-12 rounded-xl border border-[#EADBD0] bg-[#FAF2EB] flex items-center justify-center">
                    <SeatSpaceChairIcon className="w-6 h-6" />
                  </div>
                  <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11px] font-semibold">{tr("O‘zgartirish")}</button>
                  <button className="px-2.5 py-1.5 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[11px] font-semibold">{tr("O‘chirish")}</button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#F3E7DC] text-[12px]">
            <div className="space-y-2">
              <div className="text-[13.5px] font-extrabold">{tr("📞 Aloqa ma’lumotlari")}</div>
              <div className="flex justify-between items-center bg-[#FAF2EB] rounded-xl px-3 py-2"><span>{tr("Telefon raqam *")}</span><span className="font-bold">+998 90 123 45 67</span></div>
              <div className="flex justify-between items-center bg-[#FAF2EB] rounded-xl px-3 py-2"><span>Email *</span><span className="font-bold">info@seatspace.uz</span></div>
              <div className="flex justify-between items-center bg-[#FAF2EB] rounded-xl px-3 py-2"><span>{tr("Manzil")}</span><span className="font-semibold">Toshkent, Sergeli tumani, 3-mavze, 12A</span></div>
              <div className="flex justify-between items-center bg-[#FAF2EB] rounded-xl px-3 py-2"><span>{tr("Ish vaqti")}</span><span className="font-semibold">Dush–Yak, 09:00 – 20:00</span></div>
            </div>

            <div className="space-y-2">
              <div className="text-[13.5px] font-extrabold">{tr("🔗 Ijtimoiy tarmoqlar")}</div>
              {['instagram.com/seatspace', 't.me/seatspace', 'youtube.com/@seatspace', 'facebook.com/seatspace'].map((s) => (
                <div key={s} className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 flex justify-between items-center font-medium">
                  <span>{s}</span>
                  <span>↗</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4 min-w-0">
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3">
            <div className="text-[14.5px] font-extrabold">{tr('🎨 Do‘kon ko‘rinishi (Tema)')}</div>
            <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-2 text-[11px] font-bold">
              {(['Yorug‘', 'Qorong‘i', 'Tizim bo‘yicha'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setThemeMode(m);
                    if (m === 'Qorong‘i') setAppTheme('dark');
                    else if (m === 'Yorug‘') setAppTheme('light');
                    else {
                      const sysDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
                      setAppTheme(sysDark ? 'dark' : 'light');
                    }
                  }}
                  className={`p-2 rounded-xl border text-center ${
                    themeMode === m ? 'border-[#8E3A17] bg-[#FBEBE2]' : 'border-[#EADBD0] bg-[#FAF2EB]'
                  }`}
                >
                  <div className={`h-8 rounded-lg mb-1.5 ${m === 'Qorong‘i' ? 'bg-[#1F242D]' : 'bg-white border border-[#EADBD0]'}`} />
                  {tr(m)}
                </button>
              ))}
            </div>

            <div>
              <div className="text-[12px] font-bold mb-1.5">{tr("Asosiy rang (Accent)")}</div>
              <div className="flex flex-wrap items-center gap-1.5">
                {['#A5522D', '#EA580C', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setAccent(c)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center ${accent === c ? 'ring-2 ring-offset-2 ring-[#241008]' : ''}`}
                    style={{ backgroundColor: c }}
                  >
                    {accent === c && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                ))}
                <span className="px-2 py-1 rounded-lg bg-[#FAF2EB] border border-[#EADBD0] text-[11px] font-mono">{accent}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12px]">
            <div className="text-[14.5px] font-extrabold">{tr('🌐 Til va valyuta')}</div>
            <div className="grid grid-cols-3 gap-1.5">
              {([
                { id: 'uz' as const, label: tr("O‘zbekcha") },
                { id: 'en' as const, label: 'English' },
                { id: 'ru' as const, label: 'Русский' },
              ]).map((lOpt) => (
                <button
                  key={lOpt.id}
                  type="button"
                  onClick={() => setLang(lOpt.id)}
                  className={`rounded-xl px-2 py-2 font-bold border transition flex items-center justify-center gap-1 text-[11px] ${
                    lang === lOpt.id
                      ? 'bg-[#A54B23] text-white border-[#A54B23]'
                      : 'bg-[#FAF2EB] border-[#EADBD0] text-[#241008]'
                  }`}
                >
                  {lOpt.id === 'uz' && <UzbekFlagIcon />}
                  <span>{lOpt.label}</span>
                </button>
              ))}
            </div>
            <div className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 font-semibold truncate">
              UZS – O‘zbekiston so‘mi
            </div>
            <div className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 font-semibold">
              🕒 (UTC+05:00) Toshkent
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12px]">
            <div className="text-[14.5px] font-extrabold">{tr("⚙ Boshqa sozlamalar")}</div>
            {[
              { label: tr("Saytni texnik xizmat rejimiga o‘tkazish"), val: maint, set: setMaint },
              { label: tr("Yangi buyurtma haqida adminga xabar berish"), val: notifOrder, set: setNotifOrder },
              { label: tr("Email bildirishnomalarini yuborish"), val: emailNotif, set: setEmailNotif },
              { label: tr("Avtomatik zaxira nusxa (backup)"), val: autoBackup, set: setAutoBackup },
            ].map((t) => (
              <div key={t.label} className="flex items-center justify-between gap-2">
                <span>{t.label}</span>
                <button
                  onClick={() => t.set(!t.val)}
                  className={`w-9 h-5 rounded-full p-0.5 shrink-0 transition ${t.val ? 'bg-[#16A34A]' : 'bg-[#D1C1B5]'}`}
                >
                  <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${t.val ? 'translate-x-4' : ''}`} />
                </button>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button className="py-2 rounded-xl border border-[#DFC9B7] font-bold">{tr("↻ Bekor qilish")}</button>
              <button className="py-2 rounded-xl bg-[#8E3A17] text-white font-bold">{tr("✓ Saqlash")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 54_Profile_Settings.png -> Profil sozlamalari
export const AdminProfileSettingsScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [tab, setTab] = useState<'Profil' | 'Xavfsizlik' | 'Bildirishnomalar' | 'Ko‘rinish' | 'Faollik'>('Profil');
  const [twoFA, setTwoFA] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-2">
        {(['Profil', 'Xavfsizlik', 'Bildirishnomalar', 'Ko‘rinish', 'Faollik'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-[12.5px] font-bold ${
              tab === t ? 'bg-[#8E3A17] text-white' : 'bg-[#FAF2EB] text-[#4E382C]'
            }`}
          >
            {tr(t)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3.5 sm:p-5 space-y-4 min-w-0">
          <div className="pb-2 border-b border-[#F3E7DC]">
            <div className="text-[15px] font-extrabold">{tr("👥 Profil ma’lumotlari")}</div>
            <div className="text-[11.5px] text-[#6E5A4F]">Shaxsiy ma’lumotlaringizni ko‘rish va tahrirlash</div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <img src="/assets/avatar_abdulaziz.jpg" alt="" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[18px] sm:text-[20px] font-extrabold">Abdulaziz Orifjonov</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FEF0D7] text-[#C26D13] text-[11px] font-bold">
                  👑 Super Admin
                </span>
              </div>
              <div className="text-[12px] text-[#574033] mt-0.5">administrator@seatspace.uz</div>
              <div className="text-[12px] text-[#574033]">📅 Tizimda: 1 Jan, 2025</div>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                ✓ Faol
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px]">
            <div>
              <label className="font-bold">{tr("To‘liq ism *")}</label>
              <input defaultValue="Abdulaziz Orifjonov" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 font-semibold" />
            </div>
            <div>
              <label className="font-bold">Lavozim (Rol)</label>
              <select className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 font-semibold"><option>Super Admin</option></select>
            </div>
            <div>
              <label className="font-bold">Email *</label>
              <input defaultValue="administrator@seatspace.uz" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
            </div>
            <div>
              <label className="font-bold">{tr("Telefon raqam")}</label>
              <input defaultValue="+998 90 123 45 67" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
            </div>
            <div>
              <label className="font-bold">{tr("Tug‘ilgan sana")}</label>
              <input defaultValue="17 May, 2002" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
            </div>
            <div>
              <label className="font-bold">{tr("Jins")}</label>
              <select className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2"><option>{tr("Erkak")}</option><option>{tr("Ayol")}</option></select>
            </div>
          </div>

          <div className="text-[12px]">
            <label className="font-bold">{tr("Manzil")}</label>
            <input defaultValue="Toshkent, Sergeli tumani" className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
          </div>

          <div className="text-[12px]">
            <label className="font-bold">Profil haqida (bio)</label>
            <textarea
              rows={2}
              defaultValue="Seat & Space do‘konining asosiy administratori. Tizimni boshqarish, jarayonlarni nazorat qilish va rivojlantirish bilan shug‘ullanaman."
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="py-2.5 rounded-xl border border-[#DFC9B7] font-bold text-[13px]">{tr("↻ Bekor qilish")}</button>
            <button className="py-2.5 rounded-xl bg-[#8E3A17] text-white font-bold text-[13px]">{tr("✓ O‘zgarishlarni saqlash")}</button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 min-w-0">
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12px]">
            <div className="text-[14.5px] font-extrabold">🔑 Parolni o‘zgartirish</div>
            <input type="password" placeholder={tr("Joriy parolingizni kiriting")} className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
            <input type="password" placeholder="Yangi parol (kamida 8 ta belgi)" className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
            <input type="password" placeholder={tr("Yangi parolni qayta kiriting")} className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2" />
            <button className="px-4 py-2 rounded-xl bg-[#8E3A17] text-white font-bold float-right">↻ Parolni yangilash</button>
            <div className="clear-both" />
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12px]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold">🛡 Ikki bosqichli himoya (2FA)</div>
                <div className="text-[11px] text-[#6E5A4F]">Hisobingiz xavfsizligini oshirish uchun 2FA ni yoqing.</div>
              </div>
              <button
                onClick={() => setTwoFA(!twoFA)}
                className={`w-10 h-5 rounded-full p-0.5 ${twoFA ? 'bg-[#16A34A]' : 'bg-[#D1C1B5]'}`}
              >
                <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${twoFA ? 'translate-x-5' : ''}`} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] flex justify-between items-center">
                <span className="font-semibold">SMS orqali</span>
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold">✓ Faol</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] flex justify-between items-center">
                <span className="font-semibold">Authenticator</span>
                <span className="text-[10.5px] font-bold text-[#A54B23]">Sozlash</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2 text-[11.5px]">
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-extrabold">🖥 Faol sessiyalar</span>
              <button className="px-2.5 py-1 rounded-lg bg-[#FEE2E2] text-[#C82828] font-bold text-[10.5px]">Barcha sessiyalarni yopish</button>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F3E7DC]">
              <span>💻 Windows · Chrome <span className="px-1.5 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold">Joriy sessiya</span></span>
              <span className="text-[#6E5A4F]">17 Dec, 2026, 10:24</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F3E7DC]">
              <span>📱 Android · Telegram Web</span>
              <span className="text-[#6E5A4F]">16 Dec, 2026, 21:40</span>
            </div>
            <div className="flex justify-between py-1">
              <span>💻 macOS · Safari</span>
              <span className="text-[#6E5A4F]">15 Dec, 2026, 18:05</span>
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-1.5 text-[11.5px]">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[14px] font-extrabold">📈 So‘nggi faollik</span>
              <span className="text-[#A54B23] font-bold">Barcha faoliyatlar →</span>
            </div>
            <div className="flex justify-between"><span>🟢 Profil ma’lumotlari yangilandi</span><span className="text-[#6E5A4F]">17 Dec, 10:24</span></div>
            <div className="flex justify-between"><span>🟢 Tizimga kirish (Windows · Chrome)</span><span className="text-[#6E5A4F]">17 Dec, 10:20</span></div>
            <div className="flex justify-between"><span>🟢 Parol o‘zgartirildi</span><span className="text-[#6E5A4F]">10 Dec, 14:18</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 55_Activity_Logs.png -> Faoliyat jurnali
export const AdminActivityLogsScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const logChart = [
    { label: '11 Dec', value: 380 },
    { label: '12 Dec', value: 540 },
    { label: '13 Dec', value: 580 },
    { label: '14 Dec', value: 550 },
    { label: '15 Dec', value: 840 },
    { label: '16 Dec', value: 880 },
    { label: '17 Dec', value: 1024, highlight: true },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <AdminKpiCard icon={<Activity className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label="Jami yozuvlar" value="12,840" trend="↑ +18%" />
        <AdminKpiCard icon={<User className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label="Administrator amallari" value="8,926" subText="(69.5%)" />
        <AdminKpiCard icon={<Settings className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label="Tizim amallari" value="2,614" subText="(20.4%)" />
        <AdminKpiCard icon={<Shield className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label="Xavfsizlik amallari" value="1,300" subText="(10.1%)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="text-[14.5px] font-extrabold mb-1">📈 Faoliyat dinamikasi</div>
          <SmoothAreaChart
            data={logChart}
            yLabels={['1,200', '1,000', '800', '600', '400', '200', '0']}
            maxVal={1200}
            height={175}
          />
        </div>

        <div className="lg:col-span-5 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="text-[14.5px] font-extrabold mb-2">⏱ Amallar turi bo‘yicha</div>
          <DonutChart
            centerTop="12,840"
            centerSub="yozuv"
            size={145}
            segments={[
              { label: 'Yaratish (Create)', value: '32.8%', percent: 32.8, color: '#F97316' },
              { label: 'Yangilash (Update)', value: '26.4%', percent: 26.4, color: '#2563EB' },
              { label: 'O‘chirish (Delete)', value: '14.9%', percent: 14.9, color: '#EF4444' },
              { label: 'Ko‘rish (View)', value: '12.6%', percent: 12.6, color: '#22C55E' },
              { label: 'Kirish/Chiqish (Auth)', value: '7.8%', percent: 7.8, color: '#A855F7' },
              { label: 'Boshqa', value: '5.5%', percent: 5.5, color: '#C7BDB6' },
            ]}
          />
        </div>
      </div>

      <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[15px] font-extrabold">📑 Jurnal yozuvlari</span>
          <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
            <span className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]">📅 Davr: 1 Dec – 17 Dec, 2026</span>
            <span className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]">👤 Administrator: Barchasi</span>
            <span className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0]">⚡ Amal turi: Barchasi</span>
            <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] font-semibold">⬇ Export (Excel)</button>
          </div>
        </div>

        <table className="w-full min-w-[760px] text-left text-[11.5px]">
          <thead>
            <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
              <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
              <th className="py-2">#</th>
              <th className="py-2">{tr("Vaqt")}</th>
              <th className="py-2">Administrator</th>
              <th className="py-2">Amal</th>
              <th className="py-2">{tr("Resurs")}</th>
              <th className="py-2">{tr("Tafsilotlar (IP, qurilma)")}</th>
              <th className="py-2 text-right">{tr("Qurilma")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F5EAE0]">
            {ACTIVITY_LOGS.map((l) => (
              <tr key={l.id} className="hover:bg-[#FAF2EB]/70">
                <td className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                <td className="py-2">{l.id}</td>
                <td className="py-2 whitespace-nowrap">{l.time}</td>
                <td className="py-2">
                  <div className="flex items-center gap-1.5">
                    <img src={l.avatar} alt="" className="w-6 h-6 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
                    <span className="font-bold whitespace-nowrap">{l.admin}</span>
                  </div>
                </td>
                <td className="py-2 font-bold">
                  <span
                    className={
                      l.action === 'Yaratildi' || l.action === 'Kirish'
                        ? 'text-[#15803D]'
                        : l.action === 'Yangilandi'
                        ? 'text-[#1D63D8]'
                        : l.action === 'O‘chirildi' || l.action === 'Xavfsizlik' || l.action === 'Chiqish'
                        ? 'text-[#C82828]'
                        : 'text-[#241008]'
                    }
                  >
                    {l.action}
                  </span>
                </td>
                <td className="py-2 font-semibold">{l.resource}</td>
                <td className="py-2 text-[#4E382C]">{l.details}</td>
                <td className="py-2 text-right whitespace-nowrap text-[#574033]">
                  {l.isMobile ? '📱' : '🖥'} {l.device}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
