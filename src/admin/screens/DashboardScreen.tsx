import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart2,
  Box,
  ChevronDown,
  ChevronRight,
  Flame,
  ShoppingBag,
  ShoppingCart,
  Users,
  Wallet,
} from 'lucide-react';
import {
  DASHBOARD_SALES_DATA,
  TOP_SELLING_PRODUCTS,
} from '../../data/adminData';
import { DonutChart, SmoothAreaChart } from '../../components/Charts';
import type { AdminScreenId } from '../../types';
import { AdminStatusPill } from '../AdminShell';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { useStore } from '../../context/StoreContext';

export const DashboardScreen: React.FC<{ onNavigate: (s: AdminScreenId) => void }> = ({
  onNavigate,
}) => {
  const { tr } = useAppPrefs();
  const { adminOrders, setSelectedAdminOrderId } = useStore();
  const [range, setRange] = useState<'Oxirgi 15 kun' | 'Oxirgi 30 kun'>('Oxirgi 15 kun');

  return (
    <div className="space-y-4">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <div
          style={{ '--stagger-i': 0 } as React.CSSProperties}
          className="animate-stagger bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:border-[#A54B23]/30 hover:shadow-md transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#FBEBE2] text-[#C45626] flex items-center justify-center shrink-0">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[12px] text-[#6E5A4F] font-medium">{tr("Jami buyurtmalar")}</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[22px] font-extrabold tabular-nums">1,248</span>
              <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                ↑ +12%
              </span>
            </div>
            <div className="text-[11px] text-[#7D685C] mt-0.5">{tr("O‘tgan oyga nisbatan")}</div>
          </div>
        </div>

        <div
          style={{ '--stagger-i': 1 } as React.CSSProperties}
          className="animate-stagger bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:border-[#A54B23]/30 hover:shadow-md transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#E1F7E7] text-[#15803D] flex items-center justify-center shrink-0">
            <Wallet className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-[12px] text-[#6E5A4F] font-medium">{tr("Umumiy daromad")}</div>
            <div className="text-[20px] font-extrabold tabular-nums truncate">432,600,000 so‘m</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] text-[#7D685C]">{tr("O‘tgan oyga nisbatan")}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                ↑ +18%
              </span>
            </div>
          </div>
        </div>

        <div
          style={{ '--stagger-i': 2 } as React.CSSProperties}
          className="animate-stagger bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:border-[#A54B23]/30 hover:shadow-md transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#E3EEFF] text-[#1D63D8] flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[12px] text-[#6E5A4F] font-medium">{tr("Jami mijozlar")}</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[22px] font-extrabold tabular-nums">8,420</span>
              <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                ↑ +9%
              </span>
            </div>
            <div className="text-[11px] text-[#7D685C] mt-0.5">{tr("O‘tgan oyga nisbatan")}</div>
          </div>
        </div>

        <div
          style={{ '--stagger-i': 3 } as React.CSSProperties}
          className="animate-stagger bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:border-[#A54B23]/30 hover:shadow-md transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#EFE6FD] text-[#7C3AED] flex items-center justify-center shrink-0">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[12px] text-[#6E5A4F] font-medium">{tr("Mahsulotlar soni")}</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[22px] font-extrabold tabular-nums">1,356</span>
              <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                ↑ +6%
              </span>
            </div>
            <div className="text-[11px] text-[#7D685C] mt-0.5">{tr("O‘tgan oyga nisbatan")}</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-[14px] sm:text-[15px] font-extrabold">
              <BarChart2 className="w-4 h-4 text-[#A54B23]" /> {tr("Sotuvlar dinamikasi")}
            </div>
            <button
              onClick={() =>
                setRange(range === 'Oxirgi 15 kun' ? 'Oxirgi 30 kun' : 'Oxirgi 15 kun')
              }
              className="px-3 py-1 rounded-lg bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold flex items-center gap-1.5"
            >
              {range} <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <SmoothAreaChart
            data={DASHBOARD_SALES_DATA}
            yLabels={['100M', '80M', '60M', '40M', '20M', '0']}
            maxVal={100000000}
            formatTooltipVal={(v) => `${v.toLocaleString('en-US')} so‘m`}
            height={195}
          />
        </div>

        <div className="lg:col-span-5 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 flex flex-col justify-between min-w-0">
          <div className="text-[14px] sm:text-[15px] font-extrabold mb-2">{tr("Buyurtmalar holati")}</div>
          <DonutChart
            centerTop="1,248"
            centerSub={tr("Jami")}
            size={155}
            segments={[
              { label: tr("Bajarildi"), value: '820 (65.7%)', percent: 65.7, color: '#45B83E' },
              { label: tr("Jarayonda"), value: '244 (19.6%)', percent: 19.6, color: '#F59E0B' },
              { label: tr("Yetkazilmoqda"), value: '128 (10.3%)', percent: 10.3, color: '#3B82F6' },
              { label: tr("Bekor qilindi"), value: '56 (4.5%)', percent: 4.5, color: '#EF4444' },
            ]}
          />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-[14px] sm:text-[15px] font-extrabold">
              <ShoppingBag className="w-4 h-4 text-[#A54B23]" /> {tr("So‘nggi buyurtmalar")}
            </div>
            <button
              onClick={() => onNavigate('orders')}
              className="text-[12px] font-bold text-[#A54B23] flex items-center gap-1 hover:underline"
            >
              {tr("Barchasini ko‘rish")} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F] text-[11.5px]">
                  <th className="pb-2 font-semibold">#</th>
                  <th className="pb-2 font-semibold">{tr("Mijoz")}</th>
                  <th className="pb-2 font-semibold">{tr("Mahsulot")}</th>
                  <th className="pb-2 font-semibold">{tr("Summa")}</th>
                  <th className="pb-2 font-semibold">{tr("Holat")}</th>
                  <th className="pb-2 font-semibold">{tr("Sana")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {adminOrders.slice(0, 5).map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => {
                      setSelectedAdminOrderId(row.id);
                      onNavigate('order-details');
                    }}
                    className="hover:bg-[#FAF2EB]/70 cursor-pointer transition"
                  >
                    <td className="py-2.5 font-bold text-[#241008]">{row.id}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 bg-[#FDE8D7] text-[#A54B23]">
                          {row.customer.charAt(0).toUpperCase()}
                        </span>
                        <span className="font-semibold text-[#241008] whitespace-nowrap">{row.customer}</span>
                      </div>
                    </td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <img
                          src={row.items?.[0]?.image || '/assets/cat_living.jpg'}
                          alt=""
                          className="w-8 h-6 rounded object-cover shrink-0"
                        />
                        <span className="whitespace-nowrap">{tr(row.items?.[0]?.name || 'Lounge kreslo')}</span>
                      </div>
                    </td>
                    <td className="py-2.5 font-bold tabular-nums whitespace-nowrap">{tr(row.total)}</td>
                    <td className="py-2.5">
                      <AdminStatusPill status={row.status} />
                    </td>
                    <td className="py-2.5 text-[#6E5A4F] whitespace-nowrap">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex items-center gap-2 text-[15px] font-extrabold mb-3">
            <Flame className="w-4 h-4 text-[#D9531E]" /> {tr("Eng ko‘p sotilgan mahsulotlar")}
          </div>
          <div className="space-y-3">
            {TOP_SELLING_PRODUCTS.map((p, idx) => (
              <div
                key={p.rank}
                onClick={() => onNavigate('products')}
                style={{ '--stagger-i': idx } as React.CSSProperties}
                className="animate-stagger flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-[#FAF2EB] hover:translate-x-0.5 cursor-pointer transition-all duration-200"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-7 h-7 rounded-full text-white text-[12px] font-extrabold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: p.badgeBg }}
                  >
                    {p.rank}
                  </span>
                  <img src={p.image} alt={p.name} className="w-11 h-9 rounded-lg object-cover shrink-0" />
                  <span className="text-[13px] font-bold truncate">{tr(p.name)}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[13px] font-extrabold tabular-nums">{tr(p.sold)}</span>
                  <ChevronRight className="w-4 h-4 text-[#8E7A6E]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
