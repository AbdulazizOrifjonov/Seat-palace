import React, { useState } from 'react';
import {
  BarChart2,
  Box,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  CreditCard,
  Crown,
  Download,
  Eye,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Package,
  Pencil,
  Phone,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Star,
  Tag,
  Trash2,
  Truck,
  Upload,
  User,
  UserPlus,
  Users,
  Wallet,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { TashkentMapSVG } from '../../components/BrandIcons';
import { SmoothAreaChart } from '../../components/Charts';
import type { AdminScreenId } from '../../types';
import { AdminKpiCard, AdminStatusPill } from '../AdminShell';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { useStore } from '../../context/StoreContext';

// 41_Orders.png
export const AdminOrdersScreen: React.FC<{ onNavigate: (s: AdminScreenId) => void; searchQuery?: string }> = ({
  onNavigate,
  searchQuery = '',
}) => {
  const { tr } = useAppPrefs();
  const { adminOrders, selectedAdminOrderId, setSelectedAdminOrderId, updateAdminOrderStatus } = useStore();
  const selectedOrder =
    adminOrders.find((o) => o.id === selectedAdminOrderId) || adminOrders[0];
  const oq = searchQuery.trim().toLowerCase();
  const filteredOrders = oq
    ? adminOrders.filter(
        (ord) =>
          ord.id.toLowerCase().includes(oq) ||
          ord.customer.toLowerCase().includes(oq) ||
          ord.phone.toLowerCase().includes(oq) ||
          ord.address.toLowerCase().includes(oq) ||
          ord.status.toLowerCase().includes(oq)
      )
    : adminOrders;

  const cycleStatus = (ord: typeof adminOrders[number]) => {
    const order: typeof ord.status[] = ['Jarayonda', 'Yetkazilmoqda', 'Bajarilgan', 'Bekor qilingan'];
    const next = order[(order.indexOf(ord.status) + 1) % order.length];
    updateAdminOrderStatus(ord.id, next);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<ShoppingCart className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami buyurtmalar")} value="1,842" trend="↑ +12%" />
        <AdminKpiCard icon={<CheckCircle2 className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Bajarilgan")} value="1,560" trend="↑ +14%" />
        <AdminKpiCard icon={<Package className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Jarayonda")} value="162" />
        <AdminKpiCard icon={<Truck className="w-5 h-5 text-[#1D63D8]" />} iconBg="#E3EEFF" label={tr("Yetkazilmoqda")} value="84" />
        <AdminKpiCard icon={<XCircle className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Bekor qilingan")} value="36" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="text-[15px] font-extrabold flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-[#A54B23]" /> {tr("Buyurtmalar ro‘yxati (1,842)")}
            </div>
            <div className="flex items-center gap-2">
              <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">
                <Download className="w-3.5 h-3.5 inline mr-1" /> {tr("Export (Excel)")}
              </button>
              <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">
                <Upload className="w-3.5 h-3.5 inline mr-1" /> {tr("Import")}
              </button>
              <button className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[11.5px] font-bold">
                {tr("+ Yangi buyurtma")}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 text-[11.5px]">
            {['Barcha sana', 'Barcha holat', 'Barcha yetkazib berish', 'Barcha to‘lov'].map((f) => (
              <div key={f} className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] flex justify-between items-center font-medium">
                <span className="truncate">{f}</span>
                <span>▾</span>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                  <th className="py-2">#</th>
                  <th className="py-2">{tr("Buyurtma raqami")}</th>
                  <th className="py-2">{tr("Mijoz")}</th>
                  <th className="py-2">{tr("Jami summa")}</th>
                  <th className="py-2">{tr("To‘lov")}</th>
                  <th className="py-2">{tr("Holat")}</th>
                  <th className="py-2">{tr("Sana")}</th>
                  <th className="py-2 text-right">{tr("Amallar")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {filteredOrders.map((ord, idx) => (
                  <tr
                    key={ord.id}
                    onClick={() => setSelectedAdminOrderId(ord.id)}
                    className={`cursor-pointer transition ${
                      selectedOrder?.id === ord.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'
                    }`}
                  >
                    <td className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                    <td className="py-2 font-semibold">{idx + 1}</td>
                    <td className="py-2 font-bold text-[#A54B23] underline">{ord.id}</td>
                    <td className="py-2">
                      <div className="font-bold">{ord.customer}</div>
                      <div className="text-[10.5px] text-[#7D685C]">{ord.phone}</div>
                    </td>
                    <td className="py-2 font-bold tabular-nums whitespace-nowrap">{ord.total}</td>
                    <td className="py-2">{ord.payment}</td>
                    <td className="py-2"><AdminStatusPill status={ord.status} /></td>
                    <td className="py-2 text-[#574033] whitespace-nowrap">{ord.date}</td>
                    <td className="py-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedAdminOrderId(ord.id);
                            onNavigate('order-details');
                          }}
                          className="p-1 rounded hover:bg-[#EFE0D4]"
                          title="To'liq tafsilotlar"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 rounded hover:bg-[#EFE0D4]"><MoreHorizontal className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Drawer */}
        <div
          key={selectedOrder.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-[#A54B23]" /> {tr("Buyurtma tafsilotlari")}
            </span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('order-details')}
              className="text-[18px] font-extrabold text-[#A54B23] hover:underline"
            >
              {selectedOrder.id}
            </button>
            <AdminStatusPill status={selectedOrder.status} />
          </div>

          <div className="space-y-1.5 text-[12px] pb-2 border-b border-[#F3E7DC]">
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Mijoz:")}</span><span className="font-bold">{selectedOrder.customer}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Telefon:")}</span><span className="font-semibold">{selectedOrder.phone}</span></div>
            <div className="flex justify-between gap-2"><span className="text-[#6E5A4F]">{tr("Manzil:")}</span><span className="font-medium text-right">{selectedOrder.address}</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("To‘lov usuli:")}</span><span className="font-semibold">{selectedOrder.payment} (Online)</span></div>
            <div className="flex justify-between"><span className="text-[#6E5A4F]">{tr("Buyurtma sanasi:")}</span><span className="font-semibold">{selectedOrder.date}</span></div>
          </div>

          <div className="space-y-2 text-[12px]">
            <div className="font-extrabold">{tr("Buyurtma tarkibi")}</div>
            {(selectedOrder.items?.length
              ? selectedOrder.items
              : [
                  { productId: '1', name: 'Lounge kreslo', subtitle: 'To‘q sariq, Mato', price: 288, quantity: 1, image: '/assets/prod_terracotta_chair.jpg' },
                ]
            ).map((it) => (
              <div key={it.productId + it.name} className="flex items-center justify-between bg-[#FAF2EB] rounded-xl p-2">
                <div className="flex items-center gap-2 min-w-0">
                  <img src={it.image} alt="" className="w-9 h-8 rounded object-cover shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold truncate">{it.name}</div>
                    <div className="text-[10px] text-[#7D685C] truncate">{it.subtitle}</div>
                  </div>
                </div>
                <span className="text-[#7D685C] shrink-0">×{it.quantity}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#F3E7DC] space-y-1 text-[12px]">
            <div className="flex justify-between items-center pt-1">
              <span className="font-extrabold text-[13.5px]">Jami summa:</span>
              <span className="font-extrabold text-[15px] text-[#A54B23]">{selectedOrder.total}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onNavigate('order-details')}
              className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" /> Batafsil
            </button>
            <button
              onClick={() => cycleStatus(selectedOrder)}
              className="py-2 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold flex items-center justify-center gap-1"
            >
              {tr("✓ Holatni yangilash ▾")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 42_Order_Details.png
export const AdminOrderDetailsScreen: React.FC<{
  onNavigate: (s: AdminScreenId) => void;
  onToast?: (t: string) => void;
}> = ({
  onNavigate,
  onToast,
}) => {
  const { tr } = useAppPrefs();
  const { adminOrders, selectedAdminOrderId, updateAdminOrderStatus } = useStore();
  const ord = adminOrders.find((o) => o.id === selectedAdminOrderId) || adminOrders[0];
  const ordItems = ord.items?.length
    ? ord.items
    : [
        { productId: '1', name: 'Lounge kreslo', subtitle: 'To‘q sariq, Mato', price: 288, quantity: 1, image: '/assets/prod_terracotta_chair.jpg' },
        { productId: '2', name: 'Pufik', subtitle: 'To‘q sariq, 60×40 cm', price: 288, quantity: 1, image: '/assets/prod_pouf.jpg' },
      ];
  return (
    <div className="space-y-4">
      {/* Top Order Banner */}
      <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-[#FBEBE2] text-[#A54B23] flex items-center justify-center">
            <ShoppingCart className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[19px] font-extrabold">{ord.id}</div>
            <div className="text-[11.5px] text-[#6E5A4F]">{ord.date}</div>
          </div>
          <div className="ml-2">
            <AdminStatusPill status={ord.status} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-[#A54B23]" />
            <div>
              <div className="text-[11px] text-[#6E5A4F]">{tr("Mahsulotlar")}</div>
              <div className="text-[15px] font-extrabold">{ordItems.length} ta</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#A54B23]" />
            <div>
              <div className="text-[11px] text-[#6E5A4F]">{tr("To‘lov usuli")}</div>
              <div className="text-[14px] font-extrabold">{ord.payment}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#A54B23]" />
            <div>
              <div className="text-[11px] text-[#6E5A4F]">{tr("Jami summa")}</div>
              <div className="text-[16px] font-extrabold text-[#A54B23]">{ord.total}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Col Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-4 min-w-0">
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12.5px]">
            <div className="text-[14.5px] font-extrabold flex items-center gap-2">
              <User className="w-4 h-4 text-[#A54B23]" /> {tr("Mijoz ma’lumotlari")}
            </div>
            <div className="flex items-center gap-2"><User className="w-3.5 h-3.5 text-[#8E4B2B]" /> <span className="font-semibold">{ord.customer}</span></div>
            <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#8E4B2B]" /> <span>{ord.phone}</span></div>
            <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#8E4B2B]" /> <span>{ord.email}</span></div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5">
            <div className="text-[14.5px] font-extrabold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#A54B23]" /> {tr("Yetkazib berish manzili")}
            </div>
            <div className="text-[12px] text-[#4E382C] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#A54B23] shrink-0 mt-0.5" />
              <span>{ord.address}</span>
            </div>
            <div className="h-24 rounded-xl overflow-hidden border border-[#EADBD0]">
              <TashkentMapSVG variant="mini" />
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12px]">
            <div className="text-[14.5px] font-extrabold flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#A54B23]" /> {tr("Holat")}
            </div>
            <select
              value={ord.status}
              onChange={(e) => {
                updateAdminOrderStatus(ord.id, e.target.value as typeof ord.status);
                onToast?.('Holat yangilandi');
              }}
              className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 font-bold"
            >
              <option value="Jarayonda">{tr("Jarayonda")}</option>
              <option value="Yetkazilmoqda">{tr("Yetkazilmoqda")}</option>
              <option value="Bajarilgan">{tr("Bajarilgan")}</option>
              <option value="Bekor qilingan">{tr("Bekor qilingan")}</option>
            </select>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 min-w-0">
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-3">
            <div className="text-[14.5px] font-extrabold flex items-center gap-2">
              <Box className="w-4 h-4 text-[#A54B23]" /> {tr("Buyurtma tarkibi")} <span className="font-normal text-[#6E5A4F]">({ordItems.length} ta mahsulot)</span>
            </div>
            <div className="space-y-2">
              {ordItems.map((it) => (
                <div key={it.productId + it.name} className="flex items-center justify-between bg-[#FAF2EB] rounded-xl p-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={it.image} alt="" className="w-12 h-10 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold truncate">{it.name}</div>
                      <div className="text-[11px] text-[#6E5A4F] truncate">{it.subtitle}</div>
                    </div>
                  </div>
                  <span className="font-bold text-[12.5px] shrink-0">×{it.quantity}</span>
                  <span className="font-extrabold text-[13px] shrink-0">${(it.price * it.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-[#F3E7DC] space-y-1.5 text-[12.5px]">
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-[15px] font-extrabold">{tr("Jami to‘lov:")}</span>
                <span className="text-[17px] font-extrabold text-[#A54B23]">{ord.total}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5 text-[12.5px]">
            <div className="text-[14.5px] font-extrabold flex items-center gap-2 pb-1">
              <CreditCard className="w-4 h-4 text-[#A54B23]" /> {tr("To‘lov ma’lumotlari")}
            </div>
            <div className="flex justify-between py-1 border-b border-[#F5EAE0]"><span className="text-[#6E5A4F]">{tr("To‘lov holati:")}</span><span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-[11px]">{tr("✓ To‘lov qabul qilingan")}</span></div>
            <div className="flex justify-between py-1 border-b border-[#F5EAE0]"><span className="text-[#6E5A4F]">{tr("To‘lov usuli:")}</span><span className="font-bold">Karta (Online)</span></div>
            <div className="flex justify-between py-1 border-b border-[#F5EAE0]"><span className="text-[#6E5A4F]">{tr("Tranzaksiya ID:")}</span><span className="font-mono font-semibold">pay_9a7b3c2e1d5f</span></div>
            <div className="flex justify-between py-1"><span className="text-[#6E5A4F]">{tr("To‘lov vaqti:")}</span><span className="font-semibold">17 Dec, 13:10</span></div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4 min-w-0">
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-3">
            <div className="text-[14.5px] font-extrabold flex items-center gap-2">
              <Box className="w-4 h-4 text-[#A54B23]" /> Buyurtma holati
            </div>
            <div className="space-y-3 text-[12px]">
              {[
                { label: tr("Buyurtma qabul qilindi"), time: '17 Dec, 13:10', done: true },
                { label: 'To‘lov tasdiqlandi', time: '17 Dec, 13:11', done: true },
                { label: 'Tayyorlandi (omborda)', time: '17 Dec, 13:40', done: true },
                { label: tr("Yetkazilmoqda"), time: '17 Dec, 14:05', active: true },
                { label: 'Yetkazib berildi', time: '', done: false },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        s.done
                          ? 'bg-[#1F8A24] text-white'
                          : s.active
                          ? 'border-2 border-[#1D63D8] bg-[#DCEAFE] text-[#1D63D8]'
                          : 'border-2 border-[#C8B5A7]'
                      }`}
                    >
                      {s.done && <Check className="w-3 h-3 stroke-[3]" />}
                      {s.active && <Truck className="w-3 h-3" />}
                    </span>
                    <span className={`font-semibold ${s.active ? 'text-[#1D63D8] font-bold' : ''}`}>
                      {s.label}
                    </span>
                  </div>
                  <span className="text-[10.5px] text-[#7D685C]">{s.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2">
            <div className="text-[14.5px] font-extrabold mb-1">{tr("✎ Amallar")}</div>
            <button className="w-full py-2.5 rounded-xl bg-[#8E3A17] text-white text-[12.5px] font-bold">
              {tr("✓ Holatni yangilash ▾")}
            </button>
            <button className="w-full py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold flex items-center justify-center gap-1.5">
              <Download className="w-3.5 h-3.5" /> {tr("Kvitansiyani yuklab olish (PDF)")}
            </button>
            <button className="w-full py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold flex items-center justify-center gap-1.5">
              <Pencil className="w-3.5 h-3.5" /> {tr("Buyurtmani tahrirlash")}
            </button>
            <button
              onClick={() => onNavigate('orders')}
              className="w-full py-2 rounded-xl bg-[#FEE2E2]/70 border border-[#FECACA] text-[#C82828] text-[12px] font-bold flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> {tr("Buyurtmani bekor qilish")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 43_Customers.png
export const AdminCustomersScreen: React.FC<{
  onNavigate: (s: AdminScreenId) => void;
  searchQuery?: string;
  onToast?: (t: string) => void;
}> = ({
  onNavigate,
  searchQuery = '',
  onToast,
}) => {
  const { tr } = useAppPrefs();
  const {
    adminCustomers,
    selectedAdminCustomerId,
    setSelectedAdminCustomerId,
    addAdminCustomer,
    deleteAdminCustomer,
  } = useStore();
  const selected =
    adminCustomers.find((c) => c.id === selectedAdminCustomerId) || adminCustomers[0];
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('+998 ');

  const cq = searchQuery.trim().toLowerCase();
  const filteredCustomers = cq
    ? adminCustomers.filter(
        (c) =>
          c.name.toLowerCase().includes(cq) ||
          c.phone.toLowerCase().includes(cq) ||
          c.email.toLowerCase().includes(cq) ||
          c.cid.toLowerCase().includes(cq) ||
          c.group.toLowerCase().includes(cq)
      )
    : adminCustomers;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        <AdminKpiCard icon={<Users className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami mijozlar")} value={String(adminCustomers.length)} trend="↑ +12%" />
        <AdminKpiCard icon={<UserPlus className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Yangi mijozlar (30 kun)")} value={String(adminCustomers.length)} trend="↑ +18%" />
        <AdminKpiCard icon={<ShoppingBag className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Faol mijozlar")} value={String(adminCustomers.filter((c) => c.status === 'Faol').length)} />
        <AdminKpiCard icon={<Crown className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("VIP mijozlar")} value={String(adminCustomers.filter((c) => c.group === 'VIP').length)} />
        <AdminKpiCard icon={<User className="w-5 h-5 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Nofaol mijozlar")} value={String(adminCustomers.filter((c) => c.status === 'Nofaol').length)} />
      </div>

      {addOpen && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (newName.trim().length < 2 || newPhone.replace(/\D/g, '').length < 9) return;
            addAdminCustomer({ name: newName, phone: newPhone });
            setNewName('');
            setNewPhone('+998 ');
            setAddOpen(false);
            onToast?.('Yangi mijoz qo‘shildi');
          }}
          className="bg-[#FFFDFB] border border-[#A54B23]/40 rounded-2xl p-3.5 flex flex-wrap items-center gap-2.5 animate-scale-in"
        >
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={tr('Ism va familiya')}
            className="flex-1 min-w-[160px] bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]"
          />
          <input
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
            placeholder="+998 90 123 45 67"
            className="flex-1 min-w-[150px] bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">
            {tr('Saqlash')}
          </button>
          <button type="button" onClick={() => setAddOpen(false)} className="px-3 py-2 rounded-xl bg-[#FAF2EB] text-[12px] font-bold">
            {tr('Bekor qilish')}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="text-[15px] font-extrabold flex items-center gap-2">
              <Users className="w-4 h-4 text-[#A54B23]" /> {tr("Mijozlar")} ({filteredCustomers.length})
            </div>
            <div className="flex items-center gap-2">
              <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">{tr("Export (Excel)")}</button>
              <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">{tr("Import")}</button>
              <button
                onClick={() => setAddOpen((v) => !v)}
                className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[11.5px] font-bold"
              >
                {tr("+ Yangi mijoz")}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2 pr-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                  <th className="py-2 pr-2">#</th>
                  <th className="py-2 pr-3">{tr("Mijoz")}</th>
                  <th className="py-2 pr-3">{tr("Telefon")}</th>
                  <th className="py-2 pr-3">Email</th>
                  <th className="py-2 px-2 text-center">{tr("Buyurtmalar")}</th>
                  <th className="py-2 pr-3">{tr("Jami summa")}</th>
                  <th className="py-2 pr-3">{tr("Holat")}</th>
                  <th className="py-2 pr-3">{tr("Guruh")}</th>
                  <th className="py-2 text-right">{tr("Amallar")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {filteredCustomers.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedAdminCustomerId(c.id)}
                    className={`cursor-pointer transition ${
                      selected.id === c.id ? 'bg-[#FBEBE2]/65' : 'hover:bg-[#FAF2EB]/70'
                    }`}
                  >
                    <td className="py-2 pr-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                    <td className="py-2 pr-2 font-semibold whitespace-nowrap">{c.id}</td>
                    <td className="py-2 pr-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-7 h-7 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]"
                        />
                        <span className="font-bold whitespace-nowrap">{c.name}</span>
                      </div>
                    </td>
                    <td className="py-2 pr-3 whitespace-nowrap">{c.phone}</td>
                    <td className="py-2 pr-3 text-[#574033] whitespace-nowrap">{c.email}</td>
                    <td className="py-2 px-2 font-bold text-center">{c.orders}</td>
                    <td className="py-2 pr-3 font-bold tabular-nums whitespace-nowrap">{c.total}</td>
                    <td className="py-2 pr-3"><AdminStatusPill status={c.status} /></td>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold inline-block ${
                          c.group === 'VIP' ? 'bg-[#FEF0D7] text-[#C26D13]' : 'bg-[#DCEAFE] text-[#1D63D8]'
                        }`}
                      >
                        {tr(c.group === 'VIP' ? '👑 VIP' : '👤 Oddiy')}
                      </span>
                    </td>
                    <td className="py-2 text-right">
                      <div className="inline-flex gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedAdminCustomerId(c.id);
                            onNavigate('customer-details');
                          }}
                          className="p-1 rounded bg-[#FAF2EB]"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteAdminCustomer(c.id);
                          }}
                          className="p-1 rounded bg-[#FEE2E2] text-[#C82828]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Drawer */}
        <div
          key={selected.id}
          className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0 animate-slide-right"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
            <span className="text-[14.5px] font-extrabold flex items-center gap-2">
              <User className="w-4 h-4 text-[#A54B23]" /> {tr("Mijoz ma’lumotlari")}
            </span>
            <X className="w-4 h-4 text-[#7D685C]" />
          </div>

          <div className="flex items-center gap-3">
            <img
              src={selected.avatar}
              alt={selected.name}
              className="w-16 h-16 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]"
            />
            <div className="min-w-0">
              <button
                onClick={() => onNavigate('customer-details')}
                className="text-[16px] font-extrabold hover:text-[#A54B23] text-left truncate block"
              >
                {selected.name}
              </button>
              <div className="mt-1">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold inline-block ${
                    selected.group === 'VIP' ? 'bg-[#FEF0D7] text-[#C26D13]' : 'bg-[#DCEAFE] text-[#1D63D8]'
                  }`}
                >
                  {tr(selected.group === 'VIP' ? '👑 VIP' : '👤 Oddiy')}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[12px] pt-1">
            <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#8E4B2B]" /> {selected.phone}</div>
            <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#8E4B2B]" /> {selected.email}</div>
            <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#8E4B2B]" /> {selected.address}</div>
            <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-[#8E4B2B]" /> Ro‘yxatdan o‘tgan: {selected.joined}</div>
            <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-[#8E4B2B]" /> Oxirgi faollik: {selected.lastSeen}</div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="bg-[#FAF2EB] rounded-xl p-2.5 text-center">
              <div className="text-[16px] font-extrabold">{selected.orders}</div>
              <div className="text-[10px] text-[#6E5A4F]">{tr("Buyurtmalar")}</div>
            </div>
            <div className="bg-[#FAF2EB] rounded-xl p-2.5 text-center">
              <div className="text-[14px] font-extrabold truncate">{selected.total.replace(' so‘m', '')}</div>
              <div className="text-[10px] text-[#6E5A4F]">{tr("Jami summa")}</div>
            </div>
            <div className="bg-[#FAF2EB] rounded-xl p-2.5 text-center">
              <div className="text-[16px] font-extrabold">{selected.rating}</div>
              <div className="text-[10px] text-[#6E5A4F]">{tr("Reyting")}</div>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <button
              onClick={() => onNavigate('customer-details')}
              className="w-full py-2.5 rounded-xl bg-[#8E3A17] text-white text-[12.5px] font-bold"
            >
              {tr("🛒 Mijoz buyurtmalari")}
            </button>
            <button
              onClick={() => onNavigate('customer-details')}
              className="w-full py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12.5px] font-bold"
            >
              {tr("✎ Ma’lumotlarni tahrirlash")}
            </button>
            <button className="w-full py-2 rounded-xl bg-[#FEE2E2]/70 border border-[#FECACA] text-[#C82828] text-[12.5px] font-bold">
              {tr("🗑 Mijozni o‘chirish")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 44_Customer_Details.png
export const AdminCustomerDetailsScreen: React.FC<{ onNavigate: (s: AdminScreenId) => void }> = ({
  onNavigate,
}) => {
  const { tr } = useAppPrefs();
  const { adminCustomers, selectedAdminCustomerId } = useStore();
  const cust =
    adminCustomers.find((c) => c.id === selectedAdminCustomerId) || adminCustomers[0];
  const [note, setNote] = useState(
    'Doimiy mijoz. Katta buyurtmalar qiladi. Aksiya va yangi mahsulotlar haqida xabar berish.'
  );
  const purchaseChart = [
    { label: 'Iyul', value: 1800000 },
    { label: 'Avg', value: 2900000 },
    { label: 'Sen', value: 2800000 },
    { label: 'Okt', value: 4500000 },
    { label: 'Nov', value: 5000000 },
    { label: 'Dek', value: 7200000, highlight: true },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left Profile */}
      <div className="lg:col-span-3 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-4 min-w-0">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <img src={cust.avatar} alt={cust.name} className="w-20 h-20 rounded-full object-cover object-top shrink-0 border border-[#EADBD0]" />
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#16A34A] border-2 border-white" />
          </div>
          <span className="px-3 py-1 rounded-full bg-[#FEF0D7] text-[#C26D13] text-[12px] font-bold">
            {tr(cust.group === 'VIP' ? '👑 VIP' : '👤 Oddiy')}
          </span>
        </div>

        <div>
          <div className="text-[20px] font-extrabold">{cust.name}</div>
          <div className="text-[12px] text-[#6E5A4F]">Mijoz ID: {cust.cid}</div>
        </div>

        <div className="space-y-2 text-[12px] pt-2 border-t border-[#F3E7DC]">
          <div className="flex items-center justify-between"><span>📞 {cust.phone}</span><Copy className="w-3.5 h-3.5 text-[#7D685C]" /></div>
          <div className="flex items-center justify-between"><span>✉ {cust.email}</span><Copy className="w-3.5 h-3.5 text-[#7D685C]" /></div>
          <div className="flex items-start gap-1.5"><span>📍 {cust.address}</span></div>
          <div>📅 Ro‘yxatdan o‘tgan: {cust.joined}</div>
          <div>🕒 Oxirgi faollik: {cust.lastSeen}</div>
        </div>

        <div>
          <div className="text-[12.5px] font-bold mb-1">👑 Mijoz guruhi</div>
          <select className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px] font-bold">
            <option>{tr("👑 VIP")}</option>
            <option>{tr("👤 Oddiy")}</option>
          </select>
        </div>

        <div>
          <div className="text-[12.5px] font-bold mb-1">📋 Izoh (admin uchun)</div>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full bg-[#FAF2EB] border border-[#EADBD0] rounded-xl p-2.5 text-[11.5px]"
          />
        </div>
      </div>

      {/* Right Analytics & Orders */}
      <div className="lg:col-span-9 space-y-4 min-w-0">
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-3">
          <AdminKpiCard icon={<ShoppingCart className="w-5 h-5 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Jami buyurtmalar")} value="18" />
          <AdminKpiCard icon={<Box className="w-5 h-5 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami summa")} value="27,200,000 so‘m" />
          <AdminKpiCard icon={<BarChart2 className="w-5 h-5 text-[#1D63D8]" />} iconBg="#E3EEFF" label={tr("O‘rtacha buyurtma")} value="1,511,111 so‘m" />
          <AdminKpiCard icon={<Star className="w-5 h-5 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Reyting")} value="4.9" />
        </div>

        <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[15px] font-extrabold">{tr("🛒 Mijoz buyurtmalari (18)")}</div>
            <button className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">{tr("+ Yangi buyurtma")}</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2">#</th>
                  <th className="py-2">{tr("Buyurtma raqami")}</th>
                  <th className="py-2">{tr("Sana")}</th>
                  <th className="py-2">{tr("Mahsulotlar")}</th>
                  <th className="py-2">{tr("Jami summa")}</th>
                  <th className="py-2">{tr("Holat")}</th>
                  <th className="py-2 text-right">{tr("Amallar")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {[
                  { id: '#SS-01841', date: '17 Dec, 13:10', img: '/assets/prod_terracotta_chair.jpg', extra: '+1', sum: '7,200,000 so‘m', status: 'Bajarilgan' },
                  { id: '#SS-01796', date: '10 Dec, 19:24', img: '/assets/prod_modena_sofa.jpg', sum: '5,400,000 so‘m', status: 'Bajarilgan' },
                  { id: '#SS-01735', date: '3 Dec, 14:07', img: '/assets/cat_dining.jpg', sum: '4,320,000 so‘m', status: 'Yetkazilmoqda' },
                  { id: '#SS-01688', date: '25 Nov, 15:30', img: '/assets/prod_arco_lamp.jpg', sum: '1,800,000 so‘m', status: 'Bajarilgan' },
                  { id: '#SS-01647', date: '18 Nov, 11:52', img: '/assets/prod_dining_chair.jpg', sum: '3,600,000 so‘m', status: 'Bekor qilingan' },
                ].map((o, idx) => (
                  <tr key={o.id} className="hover:bg-[#FAF2EB]/70">
                    <td className="py-2">{idx + 1}</td>
                    <td className="py-2 font-bold text-[#A54B23] underline cursor-pointer" onClick={() => onNavigate('order-details')}>{o.id}</td>
                    <td className="py-2">{o.date}</td>
                    <td className="py-2">
                      <div className="flex items-center gap-1.5">
                        <img src={o.img} alt="" className="w-9 h-7 rounded object-cover shrink-0" />
                        {o.extra && <span className="px-1.5 py-0.5 rounded bg-[#FAF2EB] text-[10px] font-bold">{o.extra}</span>}
                      </div>
                    </td>
                    <td className="py-2 font-bold">{o.sum}</td>
                    <td className="py-2"><AdminStatusPill status={o.status} /></td>
                    <td className="py-2 text-right">
                      <button onClick={() => onNavigate('order-details')} className="p-1"><Eye className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[14px] font-extrabold">{tr("Xaridlar dinamikasi")}</span>
              <span className="px-2 py-0.5 rounded-lg bg-[#FAF2EB] text-[11px] font-semibold">So‘nggi 6 oy ▾</span>
            </div>
            <SmoothAreaChart
              data={purchaseChart}
              yLabels={['8M', '6M', '4M', '2M', '0']}
              maxVal={8500000}
              formatTooltipVal={(v) => `${(v / 1000000).toFixed(1)}M`}
              height={150}
            />
          </div>

          <div className="md:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5">
            <div className="text-[14px] font-extrabold">{tr("🏷 Sevimli kategoriyalar")}</div>
            {[
              { name: 'Kreslolar', pct: 42, img: '/assets/prod_terracotta_chair.jpg' },
              { name: 'Divanlar', pct: 28, img: '/assets/prod_modena_sofa.jpg' },
              { name: 'Stullar', pct: 17, img: '/assets/prod_dining_chair.jpg' },
              { name: 'Aksessuarlar', pct: 13, img: '/assets/prod_arco_lamp.jpg' },
            ].map((k) => (
              <div key={k.name} className="flex items-center gap-2 text-[12px]">
                <img src={k.img} alt="" className="w-7 h-6 rounded object-cover shrink-0" />
                <span className="w-20 font-semibold truncate">{k.name}</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F3E7DC] overflow-hidden">
                  <div className="h-full rounded-full bg-[#A54B23] animate-bar-grow" style={{ width: `${k.pct * 2}%` }} />
                </div>
                <span className="font-bold w-8 text-right">{k.pct}%</span>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2">
            <div className="text-[14px] font-extrabold">{tr("⚡ Amallar")}</div>
            <button className="w-full py-2 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">{tr("✉ Xabar yuborish")}</button>
            <button className="w-full py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">{tr("✎ Ma’lumotlarni tahrirlash")}</button>
            <button className="w-full py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">{tr("👑 VIP maqomini o‘zgartirish")}</button>
            <button className="w-full py-2 rounded-xl bg-[#FEE2E2] text-[#C82828] text-[12px] font-bold">{tr("🗑 Mijozni o‘chirish")}</button>
          </div>
        </div>
      </div>
    </div>
  );
};
