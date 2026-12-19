import React, { useState } from 'react';
import {
  Armchair,
  Bold,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Flame,
  Italic,
  LayoutGrid,
  Link,
  List,
  ListOrdered,
  PauseCircle,
  Pencil,
  Plus,
  Save,
  Search,
  Settings,
  Sofa,
  Star,
  Tag,
  Trash2,
  Truck,
  Underline,
  Upload,
  X,
  LampFloor,
} from 'lucide-react';
import { ADMIN_PRODUCTS } from '../../data/adminData';
import type { AdminScreenId } from '../../types';
import { AdminKpiCard, AdminStatusPill } from '../AdminShell';

// 34_Products.png
export const AdminProductsScreen: React.FC<{ onNavigate: (s: AdminScreenId) => void; searchQuery?: string }> = ({
  onNavigate,
  searchQuery = '',
}) => {
  const [activeCat, setActiveCat] = useState('Barchasi');
  const [search, setSearch] = useState('');
  const [items, setItems] = useState(ADMIN_PRODUCTS);

  const cats = [
    { name: 'Barchasi', count: 1356, icon: LayoutGrid },
    { name: 'Kreslolar', count: 412, icon: Armchair },
    { name: 'Divanlar', count: 198, icon: Sofa },
    { name: 'Stullar', count: 286, icon: Armchair },
    { name: 'Stollar', count: 124, icon: Box },
    { name: 'Aksessuarlar', count: 96, icon: LampFloor },
  ];

  const effectiveSearch = (search || searchQuery).trim().toLowerCase();
  const filtered = items.filter((p) => {
    const matchCat = activeCat === 'Barchasi' || p.category === activeCat;
    const matchSearch =
      !effectiveSearch ||
      p.name.toLowerCase().includes(effectiveSearch) ||
      p.sku.toLowerCase().includes(effectiveSearch) ||
      p.category.toLowerCase().includes(effectiveSearch);
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <AdminKpiCard
          icon={<Box className="w-6 h-6 text-[#A54B23]" />}
          iconBg="#FBEBE2"
          label="Jami mahsulotlar"
          value="1,356"
          trend="↑ +6%"
        />
        <AdminKpiCard
          icon={<CheckCircle2 className="w-6 h-6 text-[#15803D]" />}
          iconBg="#E1F7E7"
          label="Faol mahsulotlar"
          value="1,248"
          trend="↑ +7%"
        />
        <AdminKpiCard
          icon={<PauseCircle className="w-6 h-6 text-[#C82828]" />}
          iconBg="#FEE2E2"
          label="Nofaol mahsulotlar"
          value="72"
          trend="↓ -4%"
          trendDown
        />
        <AdminKpiCard
          icon={<Box className="w-6 h-6 text-[#1D63D8]" />}
          iconBg="#E3EEFF"
          label="Ombordagi zaxira"
          value="8,920 dona"
          trend="↑ +11%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Category Panel */}
        <div className="lg:col-span-3 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3.5 flex flex-col justify-between min-w-0">
          <div>
            <h2 className="text-[15px] font-extrabold mb-3">Kategoriyalar</h2>
            <div className="space-y-1.5">
              {cats.map((c) => {
                const Icon = c.icon;
                const active = activeCat === c.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => setActiveCat(c.name)}
                    className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-[13px] font-semibold transition ${
                      active
                        ? 'bg-[#A54B23] text-white shadow-sm'
                        : 'bg-[#FAF2EB] text-[#241008] hover:bg-[#F3E4D7]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{c.name}</span>
                    </span>
                    <span className="tabular-nums text-[12px] opacity-90">{c.count.toLocaleString()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => onNavigate('add-category')}
            className="w-full mt-4 py-2.5 rounded-xl bg-[#FBEBE2] border border-[#EAD2C0] text-[#8E3A17] text-[13px] font-bold flex items-center justify-center gap-1.5 hover:bg-[#F6DCCB] transition"
          >
            <Plus className="w-4 h-4" /> Yangi kategoriya
          </button>
        </div>

        {/* Right Table */}
        <div className="lg:col-span-9 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-[15px] font-extrabold">
              <Box className="w-4 h-4 text-[#A54B23]" /> Mahsulotlar ro‘yxati (1,356)
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" /> Import (Excel)
              </button>
              <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Export (Excel)
              </button>
              <button
                onClick={() => onNavigate('add-product')}
                className="px-3.5 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold flex items-center gap-1.5 shadow-sm hover:bg-[#7A3012]"
              >
                <Plus className="w-3.5 h-3.5" /> Yangi mahsulot
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 mb-3">
            <div className="sm:col-span-5 flex items-center gap-2 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2">
              <Search className="w-4 h-4 text-[#7D685C]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nomi bo‘yicha qidirish"
                className="w-full bg-transparent text-[12.5px] focus:outline-none"
              />
            </div>
            {['Barcha kategoriya', 'Barcha holat', 'Saralash: Yangi'].map((f, i) => (
              <button
                key={f}
                className={`${i === 2 ? 'sm:col-span-3' : 'sm:col-span-2'} px-2.5 py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-medium flex items-center justify-between`}
              >
                <span className="truncate">{f}</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F] text-[11.5px]">
                  <th className="py-2 pr-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                  <th className="py-2 pr-2 font-semibold">#</th>
                  <th className="py-2 pr-2 font-semibold">Mahsulot</th>
                  <th className="py-2 pr-2 font-semibold">Kategoriya</th>
                  <th className="py-2 pr-2 font-semibold">Narx</th>
                  <th className="py-2 pr-2 font-semibold">Zaxira</th>
                  <th className="py-2 pr-2 font-semibold">Holat</th>
                  <th className="py-2 font-semibold text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF2EB]/70 transition">
                    <td className="py-2.5 pr-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                    <td className="py-2.5 pr-2 font-semibold">{p.id}</td>
                    <td className="py-2.5 pr-2">
                      <div className="flex items-center gap-2.5">
                        <img src={p.image} alt={p.name} className="w-10 h-9 rounded-lg object-cover shrink-0 border border-[#EADBD0]" />
                        <div>
                          <div className="font-bold text-[#241008]">{p.name}</div>
                          <div className="text-[10.5px] text-[#7D685C]">SKU: {p.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF2EB] border border-[#EADBD0] text-[11px] font-semibold">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-2.5 pr-2 font-bold tabular-nums whitespace-nowrap">
                      {p.price.toLocaleString('en-US')} so‘m
                    </td>
                    <td className="py-2.5 pr-2 whitespace-nowrap">{p.stock} dona</td>
                    <td className="py-2.5 pr-2">
                      <AdminStatusPill status={p.status} />
                    </td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => onNavigate('edit-product')}
                          className="p-1.5 rounded-lg bg-[#FAF2EB] hover:bg-[#F3E2D4] text-[#5B3623]"
                          title="Tahrirlash"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            setItems((prev) => [
                              ...prev,
                              { ...p, id: prev.length + 1, sku: `SS-00${prev.length + 1}` },
                            ])
                          }
                          className="p-1.5 rounded-lg bg-[#FAF2EB] hover:bg-[#F3E2D4] text-[#5B3623]"
                          title="Nusxa olish"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setItems((prev) => prev.filter((x) => x.id !== p.id))}
                          className="p-1.5 rounded-lg bg-[#FEE2E2]/70 hover:bg-[#FEE2E2] text-[#C82828]"
                          title="O'chirish"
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

          <div className="mt-4 pt-3 border-t border-[#F3E7DC] flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <div className="flex items-center gap-3 text-[#574033]">
              <span>Sahifada:</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF2EB] border border-[#EADBD0] font-semibold">
                10 ta ▾
              </span>
              <span>Jami: 1,356 ta mahsulot</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="w-7 h-7 rounded-lg bg-[#FAF2EB] border border-[#EADBD0] flex items-center justify-center">
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button className="w-7 h-7 rounded-lg bg-[#8E3A17] text-white font-bold">1</button>
              <button className="w-7 h-7 rounded-lg bg-[#FAF2EB] border border-[#EADBD0]">2</button>
              <button className="w-7 h-7 rounded-lg bg-[#FAF2EB] border border-[#EADBD0]">3</button>
              <span className="px-1">...</span>
              <button className="px-2 h-7 rounded-lg bg-[#FAF2EB] border border-[#EADBD0]">136</button>
              <button className="w-7 h-7 rounded-lg bg-[#FAF2EB] border border-[#EADBD0] flex items-center justify-center">
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 35_Add_Product.png & 36_Edit_Product.png
export const AdminProductFormScreen: React.FC<{
  mode: 'add' | 'edit';
  onNavigate: (s: AdminScreenId) => void;
}> = ({ mode, onNavigate }) => {
  const [name, setName] = useState('Lounge kreslo');
  const [sku, setSku] = useState('SS-001');
  const [desc, setDesc] = useState(
    'Zamonaviy dizayndagi qulay lounge kreslo. Uy, ofis va dam olish xonalari uchun ideal tanlov.'
  );
  const [price, setPrice] = useState(3600000);
  const [discount, setDiscount] = useState(20);
  const [stock, setStock] = useState(42);
  const [minStock, setMinStock] = useState(10);
  const [featured, setFeatured] = useState(true);
  const [onSale, setOnSale] = useState(true);
  const [isNew, setIsNew] = useState(false);
  const [specs, setSpecs] = useState([
    'Material: Mato',
    'Rang: To‘q sariq',
    'O‘lcham: 80 × 75 × 85 cm',
  ]);

  const discountedPrice = Math.round(price * (1 - discount / 100));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left Form Card */}
      <div className="lg:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3.5 sm:p-4 space-y-3.5 min-w-0">
        <div className="flex items-center justify-between pb-2 border-b border-[#F3E7DC]">
          <div className="flex items-center gap-2 text-[15px] font-extrabold">
            {mode === 'edit' ? (
              <Pencil className="w-4 h-4 text-[#A54B23]" />
            ) : (
              <Box className="w-4 h-4 text-[#A54B23]" />
            )}
            <span>{mode === 'edit' ? 'Mahsulotni tahrirlash' : 'Mahsulot ma’lumotlari'}</span>
          </div>
          {mode === 'edit' && (
            <span className="px-2.5 py-0.5 rounded-lg bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-bold">
              ID: #SS-001
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="text-[12px] font-bold">
              Mahsulot nomi <span className="text-[#D92D20]">*</span>
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px] font-medium"
            />
          </div>
          <div>
            <label className="text-[12px] font-bold">SKU <span className="text-[#7D685C] font-normal">(ixtiyoriy)</span></label>
            <input
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px] font-medium"
            />
          </div>
        </div>

        <div>
          <label className="text-[12px] font-bold">
            Tavsif <span className="text-[#D92D20]">*</span>
          </label>
          <div className="mt-1 border border-[#EADBD0] rounded-xl overflow-hidden bg-[#FFFDFB]">
            <div className="bg-[#FAF2EB] border-b border-[#EADBD0] px-3 py-1.5 flex items-center gap-3 text-[#4E382C]">
              <Bold className="w-3.5 h-3.5 cursor-pointer" />
              <Italic className="w-3.5 h-3.5 cursor-pointer" />
              <Underline className="w-3.5 h-3.5 cursor-pointer" />
              <span className="w-px h-4 bg-[#DFC9B7]" />
              <List className="w-3.5 h-3.5 cursor-pointer" />
              <ListOrdered className="w-3.5 h-3.5 cursor-pointer" />
              <Link className="w-3.5 h-3.5 cursor-pointer" />
            </div>
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full p-3 text-[12.5px] bg-transparent focus:outline-none resize-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-bold">
              Kategoriya <span className="text-[#D92D20]">*</span>
            </label>
            <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2">
              <Armchair className="w-4 h-4 text-[#8E4B2B]" />
              <select className="w-full bg-transparent text-[13px] focus:outline-none">
                <option>Kreslolar</option>
                <option>Divanlar</option>
                <option>Stollar</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-[12px] font-bold">
              Brend <span className="text-[#7D685C] font-normal">(ixtiyoriy)</span>
            </label>
            <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2">
              <Tag className="w-4 h-4 text-[#8E4B2B]" />
              <select className="w-full bg-transparent text-[13px] focus:outline-none">
                <option>Seat &amp; Space</option>
                <option>IKEA</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-[12px] font-bold">
              Narx <span className="text-[#D92D20]">*</span>
            </label>
            <div className="mt-1 flex items-center justify-between bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value) || 0)}
                className="w-full bg-transparent font-bold focus:outline-none tabular-nums"
              />
              <span className="text-[#6E5A4F]">so‘m</span>
            </div>
          </div>
          <div>
            <label className="text-[12px] font-bold">Chegirma <span className="text-[#7D685C] font-normal">(ixtiyoriy)</span></label>
            <div className="mt-1 flex items-center justify-between bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]">
              <span className="text-[#8E4B2B] mr-1">%</span>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                className="w-full bg-transparent font-bold focus:outline-none tabular-nums"
              />
              <span className="text-[#6E5A4F]">%</span>
            </div>
          </div>
          <div>
            <label className="text-[12px] font-bold">Chegirmadagi narx</label>
            <div className="mt-1 flex items-center justify-between bg-[#E3F5E4] border border-[#BBE5BF] rounded-xl px-3 py-2 text-[12.5px] font-extrabold text-[#15803D]">
              <span className="tabular-nums">{discountedPrice.toLocaleString('en-US')}</span>
              <span>so‘m</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-[12px] font-bold">
              Zaxira (dona) <span className="text-[#D92D20]">*</span>
            </label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value) || 0)}
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px] font-bold"
            />
          </div>
          <div>
            <label className="text-[12px] font-bold">
              Holat <span className="text-[#D92D20]">*</span>
            </label>
            <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
              <select className="w-full bg-transparent font-semibold focus:outline-none">
                <option>Faol</option>
                <option>Nofaol</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-[12px] font-bold">Ko‘rinish</label>
            <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px]">
              <Eye className="w-4 h-4 text-[#8E4B2B]" />
              <select className="w-full bg-transparent font-semibold focus:outline-none">
                <option>Ommaviy</option>
                <option>Yashirin</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <div className="flex items-center gap-1.5 text-[13px] font-extrabold mb-2">
            <Settings className="w-4 h-4 text-[#8E4B2B]" /> Xususiyatlar
          </div>
          <div className="flex flex-wrap gap-2">
            {specs.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold flex items-center gap-1.5"
              >
                {s}
                <button
                  onClick={() => setSpecs((prev) => prev.filter((x) => x !== s))}
                  className="text-[#6E5A4F] hover:text-[#C82828]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          <button
            onClick={() =>
              setSpecs((prev) => [...prev, `Kafolat: 24 oy`])
            }
            className="mt-2 px-3 py-1.5 rounded-xl bg-[#FBEBE2] border border-[#EAD2C0] text-[#8E3A17] text-[12px] font-bold inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> {mode === 'edit' ? 'Xususiyatni tahrirlash' : 'Xususiyat qo‘shish'}
          </button>
        </div>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-5 space-y-4 min-w-0">
        <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[14.5px] font-extrabold">
              Mahsulot rasmlari {mode === 'edit' ? '(5/8)' : <span className="text-[#D92D20]">*</span>}
            </div>
            {mode === 'edit' && (
              <button className="px-2.5 py-1 rounded-lg bg-[#8E3A17] text-white text-[11px] font-bold">
                + Rasm qo‘shish
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <div className="sm:col-span-3 relative rounded-2xl overflow-hidden aspect-[1.08/1] bg-[#EFE3D7]">
              <img src="/assets/prod_terracotta_chair.jpg" alt="" className="w-full h-full object-cover" />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#3A2216]/80 text-white text-[10.5px] font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" /> Asosiy rasm
              </span>
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                <button className="w-8 h-8 rounded-lg bg-white/90 flex items-center justify-center shadow">
                  <Pencil className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-white/90 text-[#C82828] flex items-center justify-center shadow">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-1 gap-1.5">
              {['/assets/terra_ang_1.jpg', '/assets/terra_ang_2.jpg', '/assets/terra_ang_3.jpg', '/assets/terra_ang_4.jpg'].map(
                (img, i) => (
                  <div
                    key={img}
                    className={`rounded-xl overflow-hidden aspect-[1.35/1] border ${
                      i === 0 ? 'border-[#A54B23]' : 'border-[#EADBD0]'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                )
              )}
              <button className="w-full aspect-[1.35/1] sm:aspect-[1.6/1] rounded-xl border-2 border-dashed border-[#DFC9B7] flex items-center justify-center text-[#8E4B2B] hover:bg-[#FAF2EB]">
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {mode === 'edit' && (
          <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
            <div className="flex items-center gap-2 text-[14px] font-extrabold mb-3">
              <Box className="w-4 h-4 text-[#A54B23]" /> Inventar va logistika
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11.5px] font-bold">Minimal zaxira</label>
                <input
                  type="number"
                  value={minStock}
                  onChange={(e) => setMinStock(Number(e.target.value) || 0)}
                  className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px] font-bold"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-bold">Yetkazib berish muddati</label>
                <div className="mt-1 flex items-center gap-2 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]">
                  <Truck className="w-4 h-4 text-[#8E4B2B]" />
                  <span>1–3 kun</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-[14px] font-extrabold">
            <Settings className="w-4 h-4 text-[#A54B23]" /> Qo‘shimcha sozlamalar
          </div>
          {[
            { label: 'Mashhur mahsulot (Featured)', icon: Star, val: featured, set: setFeatured },
            { label: 'Aksiyadagi mahsulot', icon: Flame, val: onSale, set: setOnSale },
            { label: 'Yangi mahsulot', icon: Box, val: isNew, set: setIsNew },
          ].map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.label}
                className="flex items-center justify-between py-1.5 border-b last:border-b-0 border-[#F3E7DC]"
              >
                <span className="flex items-center gap-2 text-[12.5px] font-semibold">
                  <Icon className="w-4 h-4 text-[#A54B23]" /> {opt.label}
                </span>
                <button
                  onClick={() => opt.set(!opt.val)}
                  className={`w-10 h-5 rounded-full p-0.5 transition ${
                    opt.val ? 'bg-[#8E3A17]' : 'bg-[#D9C7B9]'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                      opt.val ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}

          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2.5 pt-2">
            <button
              onClick={() => onNavigate('products')}
              className="py-2.5 rounded-xl bg-[#FFFDFB] border border-[#DFC9B7] text-[#241008] text-[13px] font-bold"
            >
              Bekor qilish
            </button>
            <button
              onClick={() => onNavigate('products')}
              className="py-2.5 rounded-xl bg-[#8E3A17] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 shadow"
            >
              <Save className="w-4 h-4" />
              {mode === 'edit' ? 'O‘zgarishlarni saqlash' : 'Mahsulotni saqlash'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
