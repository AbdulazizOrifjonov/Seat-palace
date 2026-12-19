import React, { useState } from 'react';
import {
  AlertCircle,
  BarChart2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  Eye,
  Hourglass,
  Image as ImageIcon,
  Mail,
  MapPin,
  MessageSquare,
  MousePointerClick,
  PauseCircle,
  Pencil,
  Percent,
  Phone,
  Printer,
  RefreshCw,
  Reply,
  ShoppingCart,
  Tag,
  Ticket,
  Trash2,
  Truck,
  X,
  XCircle,
} from 'lucide-react';
import {
  ADMIN_BANNERS,
  ADMIN_DELIVERIES,
  ADMIN_DISCOUNTS,
  ADMIN_PAYMENTS,
} from '../../data/adminData';
import { TashkentMapSVG } from '../../components/BrandIcons';
import { DonutChart, SmoothAreaChart } from '../../components/Charts';
import { AdminKpiCard, AdminStatusPill } from '../AdminShell';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { useStore } from '../../context/StoreContext';

// 45_Reviews.png / 47_Banners.png -> Bannerlar
export const AdminBannersScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [tab, setTab] = useState<'all' | 'active' | 'inactive'>('all');
  const [selected, setSelected] = useState(ADMIN_BANNERS[0]);

  const filtered =
    tab === 'all'
      ? ADMIN_BANNERS
      : tab === 'active'
      ? ADMIN_BANNERS.filter((b) => b.status === 'Faol')
      : ADMIN_BANNERS.filter((b) => b.status !== 'Faol');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<ImageIcon className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami bannerlar")} value="8" />
        <AdminKpiCard icon={<Eye className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Faol bannerlar")} value="6" trend="↑ +20%" />
        <AdminKpiCard icon={<PauseCircle className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Nofaol bannerlar")} value="2" />
        <AdminKpiCard icon={<MousePointerClick className="w-5 h-5 text-[#7C3AED]" />} iconBg="#EFE7FE" label={tr("Jami ko‘rishlar")} value="248,630" trend="↑ +15%" />
        <AdminKpiCard icon={<BarChart2 className="w-5 h-5 text-[#1D63D8]" />} iconBg="#E3EEFF" label={tr("Jami bosishlar")} value="12,840" trend="↑ +18%" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-2.5">
        <div className="flex items-center gap-2">
          {[
            { k: 'all' as const, label: 'Barcha bannerlar (8)' },
            { k: 'active' as const, label: 'Faol (6)' },
            { k: 'inactive' as const, label: 'Nofaol (2)' },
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
        <button className="px-4 py-2 rounded-xl bg-[#8E3A17] text-white text-[12.5px] font-bold">
          {tr("+ Yangi banner")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 overflow-x-auto min-w-0">
          <div className="text-[15px] font-extrabold mb-3">{tr("🖼 Bannerlar ro‘yxati")}</div>
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                <th className="py-2">#</th>
                <th className="py-2">Banner (ko‘rinish)</th>
                <th className="py-2">Nomi</th>
                <th className="py-2">{tr("Sahifa")}</th>
                <th className="py-2">{tr("Muddati")}</th>
                <th className="py-2">{tr("Ko‘rishlar")}</th>
                <th className="py-2">{tr("Bosishlar")}</th>
                <th className="py-2">{tr("Holat")}</th>
                <th className="py-2 text-right">{tr("Amallar")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EAE0]">
              {filtered.map((b, idx) => (
                <tr
                  key={b.id}
                  onClick={() => setSelected(b)}
                  className={`cursor-pointer ${selected.id === b.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/60'}`}
                >
                  <td className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                  <td className="py-2">{idx + 1}</td>
                  <td className="py-2">
                    <div
                      className={`w-28 h-10 rounded-lg overflow-hidden relative flex items-center justify-between px-2 text-[9px] font-bold ${
                        b.theme === 'dark'
                          ? 'bg-[#3D2214] text-white'
                          : b.theme === 'red'
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-[#F5E6D9] text-[#241008]'
                      }`}
                    >
                      <span className="leading-tight z-10 max-w-[60%] truncate">{b.title}</span>
                      <img src={b.image} alt="" className="w-9 h-8 rounded object-cover shrink-0" />
                    </div>
                  </td>
                  <td className="py-2 font-bold">{b.title}</td>
                  <td className="py-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#FAF2EB] border border-[#EADBD0] text-[10.5px]">
                      🏠 {b.page}
                    </span>
                  </td>
                  <td className="py-2 whitespace-nowrap">{b.period}</td>
                  <td className="py-2 font-bold tabular-nums">{b.views.toLocaleString()}</td>
                  <td className="py-2 font-bold tabular-nums">{b.clicks.toLocaleString()}</td>
                  <td className="py-2"><AdminStatusPill status={b.status} /></td>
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

        {/* Right Detail Panel */}
        <div
          key={selected.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold">{tr("🖼 Banner tafsilotlari")}</span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="relative rounded-2xl overflow-hidden h-32 bg-gradient-to-r from-[#3D2214] to-[#8C4E2B] text-white p-4 flex items-center justify-between">
            <div>
              <div className="text-[17px] font-extrabold leading-tight">{selected.title}</div>
              <div className="text-[11.5px] opacity-90 mt-1">{selected.subtitle}</div>
              <span className="inline-flex mt-2 w-7 h-7 rounded-full bg-white/25 items-center justify-center">→</span>
            </div>
            <img src={selected.image} alt="" className="w-28 h-24 rounded-xl object-cover shadow shrink-0" />
          </div>

          <div className="space-y-2 text-[12px]">
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Banner nomi:</span><span className="font-bold">{selected.title}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Sahifa:</span><span className="font-bold">{selected.page}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Muddati:</span><span className="font-semibold">{selected.fullPeriod}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Ko‘rishlar:</span><span className="font-bold">{selected.views.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Bosishlar:</span><span className="font-bold">{selected.clicks.toLocaleString()} ({selected.ctr})</span></div>
            <div className="flex justify-between items-center"><span className="text-[#6E5A4F]">Holat:</span><AdminStatusPill status={selected.status} /></div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold">✎ Tahrirlash</button>
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold">❐ Nusxa olish</button>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[12.5px] font-bold">
            🗑 Bannerni o‘chirish
          </button>
        </div>
      </div>
    </div>
  );
};

// 46_Discounts.png -> Chegirmalar va promo-kodlar
export const AdminDiscountsScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const { promoCodes, addPromoCode } = useStore();
  const [subTab, setSubTab] = useState<'discounts' | 'promos'>('discounts');
  const [selected, setSelected] = useState(ADMIN_DISCOUNTS[0]);
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState('15%');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<Tag className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Faol aksiyalar")} value="12" trend="↑ +20%" />
        <AdminKpiCard icon={<Ticket className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label="Promo-kodlar" value="8" trend="↑ +14%" />
        <AdminKpiCard icon={<Percent className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label="O‘rtacha chegirma" value="15%" />
        <AdminKpiCard icon={<ShoppingCart className="w-5 h-5 text-[#1D63D8]" />} iconBg="#E3EEFF" label="Chegirma bilan buyurtmalar" value="486" trend="↑ +18%" />
        <AdminKpiCard icon={<Tag className="w-5 h-5 text-[#7C3AED]" />} iconBg="#EFE7FE" label="Yutug‘ (aksiyalar orqali)" value="27,400,000 so‘m" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-2.5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('discounts')}
            className={`px-4 py-2 rounded-xl text-[12.5px] font-bold flex items-center gap-1.5 ${
              subTab === 'discounts' ? 'bg-[#8E3A17] text-white' : 'bg-[#FAF2EB] text-[#4E382C]'
            }`}
          >
            <Tag className="w-4 h-4" /> Aksiyalar (Chegirmalar)
          </button>
          <button
            onClick={() => setSubTab('promos')}
            className={`px-4 py-2 rounded-xl text-[12.5px] font-bold flex items-center gap-1.5 ${
              subTab === 'promos' ? 'bg-[#8E3A17] text-white' : 'bg-[#FAF2EB] text-[#4E382C]'
            }`}
          >
            <Ticket className="w-4 h-4" /> Promo-kodlar
          </button>
        </div>
        <button className="px-4 py-2 rounded-xl bg-[#8E3A17] text-white text-[12.5px] font-bold">
          + Yangi aksiya
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 overflow-x-auto min-w-0">
          {subTab === 'discounts' ? (
            <>
              <div className="text-[15px] font-extrabold mb-3">{tr("🏷 Chegirmalar ro‘yxati (12)")}</div>
              <table className="w-full text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                    <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                    <th className="py-2">#</th>
                    <th className="py-2">Aksiya nomi</th>
                    <th className="py-2">{tr("Chegirma")}</th>
                    <th className="py-2">Qo‘llanishi</th>
                    <th className="py-2">{tr("Muddati")}</th>
                    <th className="py-2">{tr("Holat")}</th>
                    <th className="py-2 text-right">{tr("Amallar")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EAE0]">
                  {ADMIN_DISCOUNTS.map((d) => (
                    <tr
                      key={d.id}
                      onClick={() => setSelected(d)}
                      className={`cursor-pointer ${selected.id === d.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'}`}
                    >
                      <td className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                      <td className="py-2">{d.id}</td>
                      <td className="py-2">
                        <div className="flex items-center gap-2">
                          <img src={d.image} alt="" className="w-9 h-8 rounded object-cover shrink-0" />
                          <div>
                            <div className="font-bold">{d.name}</div>
                            <div className="text-[10px] text-[#7D685C]">{d.desc}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#C82828] font-extrabold">
                          {d.percent}
                        </span>
                      </td>
                      <td className="py-2">{d.scope}</td>
                      <td className="py-2 whitespace-nowrap">{d.period}</td>
                      <td className="py-2"><AdminStatusPill status={d.status} /></td>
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
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="text-[15px] font-extrabold">🎟 Promo-kodlar ({promoCodes.length})</div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newCode.trim()) return;
                    addPromoCode({ code: newCode, discount: newDiscount, minOrder: '500,000 so‘m' });
                    setNewCode('');
                  }}
                  className="flex items-center gap-1.5"
                >
                  <input
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    placeholder="KOD (NEW20)"
                    className="w-28 bg-[#FAF2EB] border border-[#EADBD0] rounded-lg px-2 py-1 text-[11.5px] uppercase"
                  />
                  <input
                    value={newDiscount}
                    onChange={(e) => setNewDiscount(e.target.value)}
                    placeholder="15%"
                    className="w-14 bg-[#FAF2EB] border border-[#EADBD0] rounded-lg px-2 py-1 text-[11.5px]"
                  />
                  <button type="submit" className="px-2.5 py-1 rounded-lg bg-[#8E3A17] text-white text-[11.5px] font-bold">
                    + Kod
                  </button>
                </form>
              </div>
              <table className="w-full text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                    <th className="py-2">Kod</th>
                    <th className="py-2">{tr("Chegirma")}</th>
                    <th className="py-2">Minimal buyurtma</th>
                    <th className="py-2">Ishlatilgan</th>
                    <th className="py-2">{tr("Muddati")}</th>
                    <th className="py-2">{tr("Holat")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EAE0]">
                  {promoCodes.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2.5 font-mono font-extrabold text-[#A54B23]">{p.code}</td>
                      <td className="py-2.5 font-bold">{p.discount}</td>
                      <td className="py-2.5">{p.minOrder}</td>
                      <td className="py-2.5">{p.used}</td>
                      <td className="py-2.5">{p.expires}</td>
                      <td className="py-2.5"><AdminStatusPill status={p.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>

        <div
          key={selected.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold">{tr("🏷 Aksiya tafsilotlari")}</span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="relative rounded-2xl overflow-hidden h-32 bg-gradient-to-r from-[#3D2214] to-[#8C4E2B] text-white p-4 flex items-center justify-between">
            <div>
              <div className="text-[17px] font-extrabold leading-tight">{selected.name}</div>
              <div className="text-[11px] opacity-90 mt-1">{selected.desc}</div>
            </div>
            <img src={selected.image} alt="" className="w-24 h-20 rounded-xl object-cover shadow shrink-0" />
            <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-[#DC2626] text-white text-[12px] font-extrabold">
              {selected.percent}
            </span>
          </div>

          <div className="space-y-2 text-[12px]">
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Aksiya nomi:</span><span className="font-bold">{selected.name}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Chegirma:</span><span className="font-bold text-[#C82828]">{selected.percent.replace('-', '')}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Qo‘llanish doirasi:</span><span className="font-bold">{selected.detailScope}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Muddati:</span><span className="font-semibold">{selected.fullPeriod}</span></div>
            <div className="flex justify-between items-center"><span className="text-[#6E5A4F]">Holat:</span><AdminStatusPill status={selected.status} /></div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold">✎ Tahrirlash</button>
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold">❐ Nusxa olish</button>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[12.5px] font-bold">
            🗑 Aksiyani o‘chirish
          </button>
        </div>
      </div>
    </div>
  );
};

// 48_Inquiries.png -> Murojaatlar va so'rovlar
export const AdminInquiriesScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const { adminInquiries, updateAdminInquiry } = useStore();
  const [selectedId, setSelectedId] = useState(adminInquiries[0]?.id || 1);
  const selected = adminInquiries.find((i) => i.id === selectedId) || adminInquiries[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<Mail className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami murojaatlar")} value="1,264" trend="↑ +14%" />
        <AdminKpiCard icon={<MessageSquare className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Yangi murojaatlar")} value="86" trend="↑ +22%" />
        <AdminKpiCard icon={<Hourglass className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Ko‘rib chiqilmoqda")} value="124" />
        <AdminKpiCard icon={<CheckCircle2 className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Yakunlangan")} value="1,018" subText="(80.5%)" />
        <AdminKpiCard icon={<AlertCircle className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Hal qilinmagan")} value="36" subText="(2.8%)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 overflow-x-auto min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="text-[15px] font-extrabold">{tr("✉ Murojaatlar ro‘yxati (1,264)")}</div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">{tr("Export (Excel)")}</button>
              <button className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[11.5px] font-bold">{tr("+ Yangi murojaat")}</button>
            </div>
          </div>

          <table className="w-full min-w-[740px] text-left text-[11.5px]">
            <thead>
              <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                <th className="py-2">#</th>
                <th className="py-2">{tr("Mijoz")}</th>
                <th className="py-2">Mavzu</th>
                <th className="py-2">Xabar (qisqacha)</th>
                <th className="py-2">{tr("Sana")}</th>
                <th className="py-2">{tr("Holat")}</th>
                <th className="py-2">Ustuvorlik</th>
                <th className="py-2 text-right">{tr("Amallar")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EAE0]">
              {adminInquiries.map((inq) => (
                <tr
                  key={inq.id}
                  onClick={() => setSelectedId(inq.id)}
                  className={`cursor-pointer ${selected.id === inq.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'}`}
                >
                  <td className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                  <td className="py-2">{inq.id}</td>
                  <td className="py-2">
                    <div className="flex items-center gap-1.5">
                      <img src={inq.avatar} alt="" className="w-6 h-6 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
                      <span className="font-bold whitespace-nowrap">{inq.customer}</span>
                    </div>
                  </td>
                  <td className="py-2 font-semibold whitespace-nowrap">{inq.topic}</td>
                  <td className="py-2 text-[#574033] max-w-[160px] truncate">{inq.message}</td>
                  <td className="py-2 whitespace-nowrap">{inq.date}</td>
                  <td className="py-2"><AdminStatusPill status={inq.status} /></td>
                  <td className="py-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                        inq.priority === 'Yuqori'
                          ? 'bg-[#FEE2E2] text-[#C82828]'
                          : inq.priority === 'Past'
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#FEF0D7] text-[#C26D13]'
                      }`}
                    >
                      {inq.priority}
                    </span>
                  </td>
                  <td className="py-2 text-right">
                    <Eye className="w-3.5 h-3.5 inline" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Detail Panel */}
        <div
          key={selected.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold">{tr("✉ Murojaat tafsilotlari")}</span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFE7FE] text-[#7C3AED] text-[11px] font-bold">
              {selected.code}
            </span>
            <span className="text-[11px] text-[#6E5A4F]">{selected.date}</span>
          </div>

          <div className="flex items-center gap-3">
            <img src={selected.avatar} alt="" className="w-12 h-12 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
            <div>
              <div className="text-[14.5px] font-extrabold">{selected.customer}</div>
              <div className="text-[11px] text-[#574033]">📞 {selected.phone}</div>
              <div className="text-[11px] text-[#574033]">✉ {selected.email}</div>
            </div>
          </div>

          <div className="space-y-1.5 text-[12px] pt-1 border-t border-[#F3E7DC]">
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Mavzu:</span><span className="font-bold">{selected.topic}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Ustuvorlik:</span><span className="font-bold text-[#C26D13]">{selected.priority}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Holat:</span><AdminStatusPill status={selected.status} /></div>
          </div>

          <div className="space-y-2 text-[11.5px]">
            <div className="font-bold">💬 Murojaat matni:</div>
            <div className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl p-2.5 leading-relaxed">
              {selected.fullMessage}
            </div>
            {selected.reply && (
              <>
                <div className="font-bold">💬 Javob (admin):</div>
                <div className="bg-[#E5F6E3] border border-[#C3E6BF] rounded-xl p-2.5 leading-relaxed">
                  {selected.reply}
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-bold flex items-center justify-center gap-1">
              <Reply className="w-3.5 h-3.5" /> Javob
            </button>
            <button
              onClick={() => updateAdminInquiry(selected.id, { status: 'Yakunlangan' })}
              className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-bold flex items-center justify-center gap-1"
            >
              <Check className="w-3.5 h-3.5" /> Yakunlash
            </button>
            <button className="py-2 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[11.5px] font-bold flex items-center justify-center gap-1">
              <Trash2 className="w-3.5 h-3.5" /> {tr("O‘chirish")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 49_Payments.png -> To'lovlar
export const AdminPaymentsScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [selected, setSelected] = useState(ADMIN_PAYMENTS[0]);
  const payChart = [
    { label: 'Iyul', value: 2100000 },
    { label: 'Avg', value: 3600000 },
    { label: 'Sen', value: 4200000 },
    { label: 'Okt', value: 4700000 },
    { label: 'Nov', value: 5800000 },
    { label: 'Dek', value: 6800000, highlight: true },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <AdminKpiCard icon={<CreditCard className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami to‘lovlar")} value="27,200,000 so‘m" trend="↑ +18%" />
        <AdminKpiCard icon={<CheckCircle2 className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Muvaffaqiyatli")} value="25,940,000 so‘m" subText="(95.4%)" />
        <AdminKpiCard icon={<Clock className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Kutilmoqda")} value="860,000 so‘m" subText="(3.2%)" />
        <AdminKpiCard icon={<RefreshCw className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Qaytarilgan")} value="400,000 so‘m" subText="(1.4%)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 space-y-4 min-w-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
              <div className="text-[14.5px] font-extrabold mb-1">📊 To‘lovlar dinamikasi</div>
              <SmoothAreaChart
                data={payChart}
                yLabels={['8M', '6M', '4M', '2M', '0']}
                maxVal={8200000}
                formatTooltipVal={(v) => `${(v / 1000000).toFixed(1)}M`}
                height={155}
              />
            </div>

            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
              <div className="text-[14.5px] font-extrabold mb-2">{tr("💳 To‘lov usullari bo‘yicha")}</div>
              <DonutChart
                centerTop="27.2M"
                centerSub={tr("so‘m")}
                size={130}
                segments={[
                  { label: 'Click', value: '48.6%', percent: 48.6, color: '#38B000' },
                  { label: 'Payme', value: '26.4%', percent: 26.4, color: '#2563EB' },
                  { label: 'Uzcard', value: '12.1%', percent: 12.1, color: '#8B5CF6' },
                  { label: 'Humo', value: '8.7%', percent: 8.7, color: '#F97316' },
                  { label: tr("Naqd"), value: '4.2%', percent: 4.2, color: '#C7BDB6' },
                ]}
              />
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 overflow-x-auto min-w-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-extrabold">{tr("💳 To‘lovlar ro‘yxati (1,284)")}</span>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">{tr("Export (Excel)")}</button>
                <button className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[11.5px] font-bold">{tr("+ Yangi to‘lov")}</button>
              </div>
            </div>
            <table className="w-full min-w-[740px] text-left text-[11.5px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2">#</th>
                  <th className="py-2">{tr("Tranzaksiya ID")}</th>
                  <th className="py-2">Buyurtma</th>
                  <th className="py-2">{tr("Mijoz")}</th>
                  <th className="py-2">{tr("To‘lov usuli")}</th>
                  <th className="py-2">{tr("Summa")}</th>
                  <th className="py-2">{tr("Holat")}</th>
                  <th className="py-2">{tr("Sana")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {ADMIN_PAYMENTS.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className={`cursor-pointer ${selected.id === p.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'}`}
                  >
                    <td className="py-2">{p.id}</td>
                    <td className="py-2 font-bold text-[#A54B23] underline">{p.txId}</td>
                    <td className="py-2 font-semibold text-[#A54B23]">{p.orderId}</td>
                    <td className="py-2">
                      <div className="flex items-center gap-1.5">
                        <img src={p.avatar} alt="" className="w-5 h-5 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
                        <span className="font-bold whitespace-nowrap">{p.customer}</span>
                      </div>
                    </td>
                    <td className="py-2 font-semibold">{p.method}</td>
                    <td className="py-2 font-bold tabular-nums whitespace-nowrap">{p.amount}</td>
                    <td className="py-2"><AdminStatusPill status={p.status} /></td>
                    <td className="py-2 whitespace-nowrap">{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Detail Panel */}
        <div
          key={selected.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold">{tr("💳 To‘lov tafsilotlari")}</span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="flex items-center justify-between">
            <AdminStatusPill status={`${selected.status} to‘lov`} />
            <span className="font-extrabold text-[#A54B23]">{selected.txId}</span>
          </div>

          <div className="space-y-2 text-[12px] pt-1">
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Buyurtma raqami:</span><span className="font-bold text-[#A54B23] underline">{selected.orderId}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Mijoz:")}</span><span className="font-bold">{selected.customer}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("To‘lov usuli:")}</span><span className="font-bold">{selected.method}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Summa:</span><span className="font-extrabold">{selected.amount}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Sana va vaqt:</span><span>{selected.date}</span></div>
          </div>

          <div className="bg-[#FAF2EB] border border-[#EADBD0] rounded-xl p-3 space-y-1.5 text-[11.5px]">
            <div className="font-extrabold">{tr("Tranzaksiya ma’lumotlari")}</div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Provider ID:</span><span className="font-mono">{selected.providerId}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Transaction ID:</span><span className="font-mono">{selected.refId}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">To‘lov turi:</span><span>{selected.payType}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">To‘lov ID:</span><span>{selected.rawId}</span></div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold flex items-center justify-center gap-1">
              <Download className="w-3.5 h-3.5" /> Kvitansiya (PDF)
            </button>
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold flex items-center justify-center gap-1">
              <Printer className="w-3.5 h-3.5" /> Chop etish
            </button>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[12.5px] font-bold">
            ↻ To‘lovni qaytarish
          </button>
        </div>
      </div>
    </div>
  );
};

// 50_Delivery_Management.png -> Yetkazib berishni boshqarish
export const AdminDeliveryScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [selected, setSelected] = useState(ADMIN_DELIVERIES[1]); // #SS-01840

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<Truck className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami yetkazib berishlar")} value="1,842" trend="↑ +18%" />
        <AdminKpiCard icon={<CheckCircle2 className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Yetkazilgan")} value="1,524" subText="(82.7%)" />
        <AdminKpiCard icon={<Truck className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Jarayonda")} value="186" subText="(10.1%)" />
        <AdminKpiCard icon={<Clock className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Kechikkan")} value="64" subText="(3.5%)" />
        <AdminKpiCard icon={<XCircle className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Bekor qilingan")} value="68" subText="(3.7%)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 space-y-4 min-w-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
              <div className="text-[14.5px] font-extrabold mb-2">🛍 Yetkazib berish holati</div>
              <DonutChart
                centerTop="1,842"
                centerSub="buyurtma"
                size={130}
                segments={[
                  { label: tr("Yetkazilgan"), value: '1,524 (82.7%)', percent: 82.7, color: '#38B000' },
                  { label: tr("Jarayonda"), value: '186 (10.1%)', percent: 10.1, color: '#2563EB' },
                  { label: tr("Kechikkan"), value: '64 (3.5%)', percent: 3.5, color: '#F97316' },
                  { label: tr("Bekor qilingan"), value: '68 (3.7%)', percent: 3.7, color: '#EF4444' },
                ]}
              />
            </div>

            <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
              <div className="text-[14.5px] font-extrabold mb-2">📍 Kuryerlar xaritada (Real-time)</div>
              <div className="h-36 rounded-xl overflow-hidden border border-[#EADBD0]">
                <TashkentMapSVG variant="couriers" />
              </div>
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 overflow-x-auto min-w-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-extrabold">📦 Yetkazib berish buyurtmalari (1,842)</span>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">{tr("Export (Excel)")}</button>
                <button className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[11.5px] font-bold">{tr("+ Yangi yetkazib berish")}</button>
              </div>
            </div>
            <table className="w-full min-w-[740px] text-left text-[11.5px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2">#</th>
                  <th className="py-2">{tr("Buyurtma ID")}</th>
                  <th className="py-2">{tr("Mijoz")}</th>
                  <th className="py-2">{tr("Manzil")}</th>
                  <th className="py-2">{tr("Kuryer")}</th>
                  <th className="py-2">{tr("Holat")}</th>
                  <th className="py-2">{tr("Vaqt")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {ADMIN_DELIVERIES.map((d) => (
                  <tr
                    key={d.id}
                    onClick={() => setSelected(d)}
                    className={`cursor-pointer ${selected.id === d.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'}`}
                  >
                    <td className="py-2">{d.id}</td>
                    <td className="py-2 font-bold text-[#A54B23] underline">{d.orderId}</td>
                    <td className="py-2 font-bold whitespace-nowrap">{d.customer}</td>
                    <td className="py-2 text-[#574033] max-w-[160px] truncate">{d.address}</td>
                    <td className="py-2">
                      <div className="flex items-center gap-1.5">
                        <img src={d.courierAvatar} alt="" className="w-5 h-5 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
                        <span className="whitespace-nowrap">{d.courier}</span>
                      </div>
                    </td>
                    <td className="py-2"><AdminStatusPill status={d.status} /></td>
                    <td className="py-2 whitespace-nowrap">{d.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Detail Panel */}
        <div
          key={selected.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold">{tr("🚚 Yetkazib berish tafsilotlari")}</span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFE7FE] text-[#7C3AED] font-bold text-[12px]">
              {selected.orderId}
            </span>
            <AdminStatusPill status={selected.status} />
          </div>

          <div className="flex items-center justify-between bg-[#FAF2EB] rounded-xl p-2.5">
            <div className="flex items-center gap-2.5">
              <img src="/assets/prod_terracotta_chair.jpg" alt="" className="w-11 h-9 rounded-lg object-cover shrink-0" />
              <div>
                <div className="text-[13px] font-extrabold">Lounge kreslo</div>
                <div className="text-[10.5px] text-[#6E5A4F]">Soni: 1 ta</div>
              </div>
            </div>
            <span className="font-extrabold text-[13px]">3,200,000 so‘m</span>
          </div>

          <div className="space-y-1.5 text-[12px]">
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Mijoz:")}</span><span className="font-bold">{selected.customer}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Telefon:")}</span><span>{selected.phone}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Manzil:")}</span><span className="font-semibold text-right">{selected.address}</span></div>
            <div className="flex justify-between items-center">
              <span className="text-[#6E5A4F]">Kuryer:</span>
              <span className="flex items-center gap-1.5 font-bold">
                <img src={selected.courierAvatar} alt="" className="w-5 h-5 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
                {selected.courier}
              </span>
            </div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Yetkazib berish vaqti:</span><span>{selected.time}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">Taxminiy yetkazish:</span><span className="font-semibold">{selected.eta}</span></div>
          </div>

          <div className="pt-2 border-t border-[#F3E7DC] space-y-2 text-[11.5px]">
            <div className="font-extrabold">🚚 Yetkazib berish jarayoni</div>
            {[
              { label: tr("Buyurtma qabul qilindi"), time: '17 Dec, 14:25', done: true },
              { label: 'Kuryerga biriktirildi', time: '17 Dec, 14:40', done: true },
              { label: 'Yetkazib berilmoqda', time: '17 Dec, 15:10', active: true },
              { label: tr("Yetkazildi"), time: '—', done: false },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      s.done ? 'bg-[#1F8A24] text-white' : s.active ? 'border-2 border-[#2563EB] bg-[#DCEAFE]' : 'border border-[#C8B5A7]'
                    }`}
                  />
                  <span className={s.active ? 'font-bold text-[#2563EB]' : ''}>{s.label}</span>
                </span>
                <span className="text-[#7D685C]">{s.time}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold flex items-center justify-center gap-1">
              <Phone className="w-3.5 h-3.5" /> Kuryer bilan bog‘lanish
            </button>
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold flex items-center justify-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Xaritada ko‘rish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
