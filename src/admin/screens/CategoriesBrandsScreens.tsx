import React, { useState } from 'react';
import {
  AlertTriangle,
  Armchair,
  Box,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Gamepad2,
  Headphones,
  Info,
  LampFloor,
  Laptop,
  Layers,
  LayoutGrid,
  MapPin,
  PauseCircle,
  Pencil,
  Plus,
  Save,
  Shirt,
  Sofa,
  Sprout,
  Star,
  Tag,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { ADMIN_BRANDS } from '../../data/adminData';
import { AdminBrandLogo } from '../../components/BrandIcons';
import { DonutChart, SmoothAreaChart } from '../../components/Charts';
import type { AdminScreenId } from '../../types';
import { AdminKpiCard, AdminStatusPill } from '../AdminShell';
import { useAppPrefs } from '../../i18n/AppPrefsContext';
import { useStore } from '../../context/StoreContext';

const PRESET_CAT_IMAGES = [
  '/assets/cat_living.jpg',
  '/assets/cat_bedroom.jpg',
  '/assets/cat_dining.jpg',
  '/assets/cat_office.jpg',
  '/assets/cat_outdoor.jpg',
  '/assets/cat_storage.jpg',
  '/assets/cat_lighting.jpg',
  '/assets/cat_decor.jpg',
];

// 37_Categories.png
export const AdminCategoriesScreen: React.FC<{
  onNavigate: (s: AdminScreenId) => void;
  onToast?: (t: string) => void;
}> = ({
  onNavigate,
  onToast,
}) => {
  const { tr } = useAppPrefs();
  const {
    adminCategories,
    updateAdminCategory,
    duplicateAdminCategory,
    deleteAdminCategory,
  } = useStore();
  const [selected, setSelected] = useState(adminCategories[0]);
  const [catName, setCatName] = useState(adminCategories[0]?.name || 'Kreslolar');
  const [catSlug, setCatSlug] = useState(adminCategories[0]?.slug.replace('/', '') || 'kreslolar');
  const [catDesc, setCatDesc] = useState(adminCategories[0]?.description || 'Uy va ofis uchun qulay kreslolar.');
  const [catImage, setCatImage] = useState(adminCategories[0]?.image || '/assets/cat_living.jpg');
  const [active, setActive] = useState(true);

  const selectCategory = (c: typeof adminCategories[number]) => {
    setSelected(c);
    setCatName(c.name);
    setCatSlug(c.slug.replace('/', ''));
    setCatDesc(c.description);
    setCatImage(c.image);
    setActive(c.status === 'Faol');
  };

  const activeCatsCount = adminCategories.filter((c) => c.status === 'Faol').length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <AdminKpiCard icon={<Layers className="w-6 h-6 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami kategoriyalar")} value={String(adminCategories.length)} trend="↑ +14%" />
        <AdminKpiCard icon={<Box className="w-6 h-6 text-[#C26D13]" />} iconBg="#FEF0D7" label={tr("Jami mahsulotlar")} value="1,356" trend="↑ +6%" />
        <AdminKpiCard icon={<Eye className="w-6 h-6 text-[#15803D]" />} iconBg="#E1F7E7" label={tr("Faol kategoriyalar")} value={String(activeCatsCount)} />
        <AdminKpiCard icon={<PauseCircle className="w-6 h-6 text-[#C82828]" />} iconBg="#FEE2E2" label={tr("Nofaol kategoriyalar")} value={String(adminCategories.length - activeCatsCount)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-2 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 space-y-1.5 min-w-0">
          <div className="text-[13.5px] font-extrabold mb-2">{tr("Kategoriyalar ro‘yxati")}</div>
          <div className="px-2.5 py-2 rounded-xl bg-[#A54B23] text-white text-[12px] font-bold flex justify-between">
            <span>{tr("Barchasi")}</span>
            <span>{adminCategories.length}</span>
          </div>
          {adminCategories.slice(0, 8).map((c) => (
            <button
              key={c.id}
              onClick={() => selectCategory(c)}
              className="w-full px-2.5 py-2 rounded-xl bg-[#FAF2EB] hover:bg-[#F3E4D7] text-[12px] font-semibold flex justify-between"
            >
              <span className="truncate">{c.name}</span>
              <span>{c.products}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="text-[15px] font-extrabold flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#A54B23]" /> {tr("Kategoriyalar")} ({adminCategories.length})
            </div>
            <div className="flex items-center gap-2">
              <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">
                {tr("Import (Excel)")}
              </button>
              <button className="px-2.5 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[11.5px] font-semibold">
                {tr("Export (Excel)")}
              </button>
              <button
                onClick={() => onNavigate('add-category')}
                className="px-3 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[11.5px] font-bold"
              >
                {tr("+ Yangi kategoriya")}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                  <th className="py-2">#</th>
                  <th className="py-2">{tr("Kategoriya")}</th>
                  <th className="py-2">Tavsif</th>
                  <th className="py-2">{tr("Mahsulotlar")}</th>
                  <th className="py-2">{tr("Holat")}</th>
                  <th className="py-2 text-right">{tr("Amallar")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {adminCategories.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => selectCategory(c)}
                    className={`cursor-pointer ${selected?.id === c.id ? 'bg-[#FBEBE2]/55' : 'hover:bg-[#FAF2EB]/70'}`}
                  >
                    <td className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></td>
                    <td className="py-2 font-semibold">{c.id}</td>
                    <td className="py-2">
                      <div className="flex items-center gap-2">
                        <img src={c.image} alt="" className="w-8 h-7 rounded object-cover" />
                        <div>
                          <div className="font-bold">{c.name}</div>
                          <div className="text-[10px] text-[#7D685C]">{c.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2 text-[#574033] max-w-[170px] truncate">{c.description}</td>
                    <td className="py-2 font-bold tabular-nums">{c.products}</td>
                    <td className="py-2"><AdminStatusPill status={c.status} /></td>
                    <td className="py-2 text-right">
                      <div className="inline-flex gap-1" onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => selectCategory(c)} className="p-1 rounded bg-[#FAF2EB]"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => duplicateAdminCategory(c.id)} className="p-1 rounded bg-[#FAF2EB]"><Copy className="w-3.5 h-3.5" /></button>
                        <button onClick={() => deleteAdminCategory(c.id)} className="p-1 rounded bg-[#FEE2E2] text-[#C82828]"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Edit Panel */}
        <div className="lg:col-span-3 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-3 min-w-0">
          <div className="text-[14px] font-extrabold flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#A54B23]" /> Kategoriya qo‘shish / tahrirlash
          </div>
          <div>
            <label className="text-[11.5px] font-bold">Kategoriya nomi *</label>
            <input
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-1.5 text-[12.5px]"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-bold">Slug (URL) *</label>
            <input
              value={catSlug}
              onChange={(e) => setCatSlug(e.target.value)}
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-1.5 text-[12.5px]"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-bold">Tavsif</label>
            <textarea
              rows={2}
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-1.5 text-[12px]"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-bold">Kategoriya rasmi</label>
            <div className="mt-1 flex items-center gap-2.5">
              <img src={catImage} alt="" className="w-16 h-14 rounded-xl object-cover border border-[#EADBD0]" />
              <label className="flex-1 border border-dashed border-[#DFC9B7] rounded-xl p-2 text-center text-[10.5px] cursor-pointer hover:bg-[#FAF2EB]">
                <div className="font-bold text-[#8E3A17]">Rasmni almashtirish</div>
                <div className="text-[#7D685C]">JPG, PNG</div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') setCatImage(reader.result);
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-[12px] font-bold">{tr("Holat")}</span>
            <label className="flex items-center gap-2 text-[11.5px]">
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`w-10 h-5 rounded-full p-0.5 transition ${active ? 'bg-[#8E3A17]' : 'bg-[#D9C7B9]'}`}
              >
                <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${active ? 'translate-x-5' : ''}`} />
              </button>
              Faol
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              onClick={() => selected && selectCategory(selected)}
              className="py-2 rounded-xl border border-[#DFC9B7] text-[12.5px] font-bold"
            >
              {tr("Bekor qilish")}
            </button>
            <button
              type="button"
              onClick={() => {
                if (selected) {
                  updateAdminCategory(selected.id, {
                    name: catName,
                    slug: catSlug,
                    description: catDesc,
                    status: active ? 'Faol' : 'Nofaol',
                    image: catImage,
                  });
                  onToast?.('Kategoriya yangilandi');
                }
              }}
              className="py-2 rounded-xl bg-[#8E3A17] text-white text-[12.5px] font-bold flex items-center justify-center gap-1"
            >
              <Save className="w-3.5 h-3.5" /> {tr("Saqlash")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 38_Add_Category.png
export const AdminAddCategoryScreen: React.FC<{
  onNavigate: (s: AdminScreenId) => void;
  onToast?: (t: string) => void;
}> = ({
  onNavigate,
  onToast,
}) => {
  const { tr } = useAppPrefs();
  const { addAdminCategory } = useStore();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [desc, setDesc] = useState('Uy va ofis uchun qulay zamonaviy mebellar to‘plami.');
  const [iconIdx, setIconIdx] = useState(0);
  const [catImage, setCatImage] = useState(PRESET_CAT_IMAGES[0]);
  const [active, setActive] = useState(true);
  const icons = [Armchair, Sofa, Armchair, Box, Briefcase, LampFloor, Headphones, Laptop, Shirt, Sprout, Gamepad2, LayoutGrid];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3.5 sm:p-5 space-y-4 min-w-0">
        <div className="text-[15px] font-extrabold flex items-center gap-2 pb-2 border-b border-[#F3E7DC]">
          <Layers className="w-4 h-4 text-[#A54B23]" /> Kategoriya ma’lumotlari
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-bold">Kategoriya nomi *</label>
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slug) setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
              }}
              placeholder="Masalan: Bolalar xonasi"
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px]"
            />
          </div>
          <div>
            <label className="text-[12px] font-bold">Slug (URL) *</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="bolalar-xonasi"
              className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[13px]"
            />
          </div>
        </div>

        <div>
          <label className="text-[12px] font-bold">Tavsif</label>
          <textarea
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full mt-1 bg-[#FAF2EB] border border-[#EADBD0] rounded-xl px-3 py-2 text-[12.5px]"
          />
          <div className="text-right text-[11px] text-[#7D685C]">{desc.length} / 250</div>
        </div>

        <div>
          <label className="text-[12px] font-bold">Kategoriya rasmi</label>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 mt-1.5">
            {PRESET_CAT_IMAGES.map((img) => (
              <button
                key={img}
                type="button"
                onClick={() => setCatImage(img)}
                className={`rounded-xl overflow-hidden aspect-[1.2/1] border-2 ${
                  catImage === img ? 'border-[#A54B23]' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[12px] font-bold">Kategoriya ikonkasi *</label>
          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2.5 mt-1.5 mb-3">
            <button className="py-2 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">
              ⊞ Ikonka tanlash
            </button>
            <button className="py-2 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">
              ↑ O‘z ikonkasini yuklash
            </button>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {icons.map((Icon, i) => (
              <button
                key={i}
                onClick={() => setIconIdx(i)}
                className={`h-11 rounded-xl border flex items-center justify-center transition ${
                  iconIdx === i
                    ? 'bg-[#FFFDFB] border-[#8E3A17] text-[#8E3A17] shadow-sm'
                    : 'bg-[#FAF2EB] border-[#EADBD0] text-[#4E382C]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <span className="text-[12.5px] font-bold">{tr("Holat")}</span>
          <button
            onClick={() => setActive(!active)}
            className={`w-10 h-5 rounded-full p-0.5 transition ${active ? 'bg-[#8E3A17]' : 'bg-[#D9C7B9]'}`}
          >
            <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${active ? 'translate-x-5' : ''}`} />
          </button>
          <span className="text-[12px] text-[#4E382C]">Faol (saytda ko‘rinadi)</span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => onNavigate('categories')}
            className="py-2.5 rounded-xl border border-[#DFC9B7] font-bold text-[13px]"
          >
            {tr("Bekor qilish")}
          </button>
          <button
            type="button"
            onClick={() => {
              addAdminCategory({
                name: name.trim() || 'Yangi kategoriya',
                slug: slug.trim() || 'yangi-kategoriya',
                description: desc,
                status: active ? 'Faol' : 'Nofaol',
                image: catImage,
              });
              onToast?.('Kategoriya qo‘shildi');
              onNavigate('categories');
            }}
            className="py-2.5 rounded-xl bg-[#8E3A17] text-white font-bold text-[13px] shadow"
          >
            {tr("+ Kategoriya qo‘shish")}
          </button>
        </div>
      </div>

      {/* Preview + Notes */}
      <div className="lg:col-span-5 space-y-4 min-w-0">
        <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4">
          <div className="text-[14.5px] font-extrabold flex items-center gap-2 mb-3">
            <Eye className="w-4 h-4 text-[#A54B23]" /> Kategoriya ko‘rinishi <span className="font-normal text-[#6E5A4F]">(preview)</span>
          </div>
          <div className="relative rounded-2xl overflow-hidden min-h-[190px] bg-gradient-to-r from-[#875332] to-[#C88F64] text-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="relative z-10 sm:max-w-[55%] space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/95 text-[#8E3A17] flex items-center justify-center shadow">
                {React.createElement(icons[iconIdx], { className: 'w-6 h-6' })}
              </div>
              <div className="text-[20px] sm:text-[22px] font-extrabold leading-tight">{name}</div>
              <div className="text-[12px] text-white/90 line-clamp-2">{desc}</div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/25 backdrop-blur-sm text-[11px] font-bold">
                412 mahsulot <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <img src="/assets/profile_corner_chair.jpg" alt="" className="w-full sm:w-44 h-32 sm:h-36 rounded-xl object-cover shadow" />
          </div>
        </div>

        <div className="bg-[#FAF2EB] border border-[#EADBD0] rounded-2xl p-4 text-[12px] space-y-1.5">
          <div className="font-extrabold text-[13.5px] flex items-center gap-2 mb-1">
            <Info className="w-4 h-4 text-[#8E3A17]" /> Eslatma
          </div>
          <ul className="list-disc pl-4 space-y-1 text-[#4E382C]">
            <li><strong>Kategoriya nomi</strong> — saytda ko‘rsatiladigan asosiy nom.</li>
            <li><strong>Slug (URL)</strong> — manzil (URL) uchun qisqa va lotincha nom (masalan: kreslolar).</li>
            <li><strong>Tavsif</strong> — kategoriya haqida qisqacha ma’lumot.</li>
            <li><strong>Ikonka</strong> — ro‘yxatda va menyuda ko‘rinadigan belgi.</li>
            <li><strong>{tr("Holat")}</strong> — kategoriya saytda faol yoki faol emasligini belgilaydi.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// 39_Brands.png
export const AdminBrandsScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const [filter, setFilter] = useState<'Barchasi' | 'Faol' | 'Nofaol'>('Barchasi');
  const filtered = ADMIN_BRANDS.filter((b) => (filter === 'Barchasi' ? true : b.status === filter));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <AdminKpiCard icon={<Tag className="w-6 h-6 text-[#A54B23]" />} iconBg="#FBEBE2" label="Jami brendlar" value="24" trend="↑ +20%" />
        <AdminKpiCard icon={<Box className="w-6 h-6 text-[#15803D]" />} iconBg="#E1F7E7" label="Brend mahsulotlari" value="1,356" trend="↑ +6%" />
        <AdminKpiCard icon={<Star className="w-6 h-6 text-[#C26D13]" />} iconBg="#FEF0D7" label="Faol brendlar" value="22" />
        <AdminKpiCard icon={<PauseCircle className="w-6 h-6 text-[#C82828]" />} iconBg="#FEE2E2" label="Nofaol brendlar" value="2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-3 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-4 min-w-0">
          <div>
            <div className="text-[14px] font-extrabold mb-2.5">Brendlar bo‘yicha filter</div>
            <div className="space-y-1.5 text-[12.5px]">
              {[
                { k: 'Barchasi' as const, label: tr("Barchasi"), count: 24 },
                { k: 'Faol' as const, label: 'Faol brendlar', count: 22 },
                { k: 'Nofaol' as const, label: 'Nofaol brendlar', count: 2 },
              ].map((f) => (
                <button
                  key={f.k}
                  onClick={() => setFilter(f.k)}
                  className={`w-full px-3 py-2 rounded-xl flex justify-between font-semibold ${
                    filter === f.k ? 'bg-[#8E3A17] text-white' : 'bg-[#FAF2EB] text-[#241008]'
                  }`}
                >
                  <span>{f.label}</span>
                  <span>{f.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[13.5px] font-extrabold flex items-center gap-1.5 mb-2">
              <Star className="w-4 h-4 text-[#A54B23]" /> Top brendlar
            </div>
            <div className="space-y-2 text-[12.5px]">
              {ADMIN_BRANDS.slice(0, 5).map((b) => (
                <div key={b.id} className="flex items-center justify-between py-1">
                  <span className="flex items-center gap-2.5">
                    <span className="w-8 flex justify-center"><AdminBrandLogo code={b.code} /></span>
                    <span className="font-semibold">{b.name}</span>
                  </span>
                  <span className="font-bold text-[#6E5A4F]">{b.products}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full py-2.5 rounded-xl bg-[#FBEBE2] border border-[#EAD2C0] text-[#8E3A17] text-[12.5px] font-bold">
            + Yangi brend qo‘shish
          </button>
        </div>

        <div className="lg:col-span-9 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="text-[15px] font-extrabold">{tr("Brendlar ro‘yxati (24)")}</div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">{tr("Import (Excel)")}</button>
              <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">{tr("Export (Excel)")}</button>
              <button className="px-3.5 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">{tr("+ Yangi brend")}</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                  <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                  <th className="py-2">#</th>
                  <th className="py-2">Brend logotipi</th>
                  <th className="py-2">Brend nomi</th>
                  <th className="py-2">Slug (URL)</th>
                  <th className="py-2">{tr("Mahsulotlar")}</th>
                  <th className="py-2">{tr("Holat")}</th>
                  <th className="py-2 text-right">{tr("Amallar")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EAE0]">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FAF2EB]/70">
                    <td className="py-2.5"><input type="checkbox" className="accent-[#A54B23]" /></td>
                    <td className="py-2.5 font-semibold">{b.id}</td>
                    <td className="py-2.5"><div className="w-12 flex justify-center"><AdminBrandLogo code={b.code} /></div></td>
                    <td className="py-2.5 font-bold">{b.name}</td>
                    <td className="py-2.5 text-[#574033]">{b.slug}</td>
                    <td className="py-2.5 font-bold tabular-nums">{b.products}</td>
                    <td className="py-2.5"><AdminStatusPill status={b.status} /></td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex gap-1">
                        <button className="p-1.5 rounded-lg bg-[#FAF2EB]"><Pencil className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-lg bg-[#FAF2EB]"><Copy className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-lg bg-[#FEE2E2] text-[#C82828]"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

import { INVENTORY_ITEMS } from '../../data/adminData';
export const AdminInventoryScreen: React.FC = () => {
  const { tr } = useAppPrefs();
  const kirim = [
    { label: '17 Nov', value: 180 },
    { label: '22 Nov', value: 220 },
    { label: '27 Nov', value: 270 },
    { label: '2 Dec', value: 230 },
    { label: '7 Dec', value: 300 },
    { label: '12 Dec', value: 260 },
    { label: '17 Dec', value: 390 },
  ];
  const chiqim = [
    { label: '17 Nov', value: 95 },
    { label: '22 Nov', value: 120 },
    { label: '27 Nov', value: 145 },
    { label: '2 Dec', value: 125 },
    { label: '7 Dec', value: 165 },
    { label: '12 Dec', value: 145 },
    { label: '17 Dec', value: 205 },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <AdminKpiCard icon={<Box className="w-6 h-6 text-[#A54B23]" />} iconBg="#FBEBE2" label={tr("Jami mahsulotlar")} value="1,356" trend="↑ +6%" />
        <AdminKpiCard icon={<Layers className="w-6 h-6 text-[#15803D]" />} iconBg="#E1F7E7" label="Ombordagi umumiy son" value="12,840" trend="↑ +8%" />
        <AdminKpiCard icon={<AlertTriangle className="w-6 h-6 text-[#C82828]" />} iconBg="#FEE2E2" label="Kam qoldiq (≤ 10)" value="24" />
        <AdminKpiCard icon={<XCircle className="w-6 h-6 text-[#C82828]" />} iconBg="#FEE2E2" label="Tugagan mahsulotlar" value="5" />
      </div>

      {/* 3 Analytics Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <div className="text-[14px] font-extrabold">
              Ombor harakati <span className="font-normal text-[#6E5A4F]">(so‘nggi 30 kun)</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#389E34]" /> Kirim (qabul)</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#DC2626]" /> Chiqim (sotuv)</span>
            </div>
          </div>
          <SmoothAreaChart
            data={kirim}
            secondaryData={chiqim}
            color="#389E34"
            secondaryColor="#DC2626"
            yLabels={['400', '300', '200', '100', '0']}
            maxVal={420}
            tooltipSuffix=" dona"
            height={165}
          />
        </div>

        <div className="lg:col-span-4 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 flex flex-col justify-between min-w-0">
          <div className="text-[14px] font-extrabold mb-2">Ombor holati</div>
          <DonutChart
            centerTop="1,356"
            centerSub={tr("Mahsulot")}
            size={136}
            segments={[
              { label: tr("Mavjud"), value: '1,227 (90.5%)', percent: 90.5, color: '#45B83E' },
              { label: tr("Kam qoldiq"), value: '24 (1.8%)', percent: 1.8, color: '#F59E0B' },
              { label: tr("Tugagan"), value: '5 (0.4%)', percent: 0.4, color: '#EF4444' },
              { label: 'Arxiv', value: '100 (7.3%)', percent: 7.3, color: '#C7BDB6' },
            ]}
          />
        </div>

        <div className="lg:col-span-3 bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-3 sm:p-4 space-y-2.5 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold">Omborlar</span>
            <button className="px-2.5 py-1 rounded-lg bg-[#8E3A17] text-white text-[11px] font-bold">
              {tr("+ Ombor qo‘shish")}
            </button>
          </div>
          {[
            { name: 'Asosiy ombor', count: '10,240 dona' },
            { name: 'Sergeli ombori', count: '1,840 dona' },
            { name: 'Yunusobod ombori', count: '760 dona' },
          ].map((w) => (
            <div key={w.name} className="flex items-center justify-between py-2 border-b last:border-b-0 border-[#F3E7DC] text-[12.5px]">
              <span className="flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 text-[#8E4B2B]" /> {w.name}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">{w.count}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#8E7A6E]" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#FFFDFB] border border-[#EADBD0] rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-[15px] font-extrabold flex items-center gap-2">
            <Box className="w-4 h-4 text-[#A54B23]" /> Mahsulot qoldiqlari
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">
              <Upload className="w-3.5 h-3.5 inline mr-1" /> {tr("Import (Excel)")}
            </button>
            <button className="px-3 py-1.5 rounded-xl bg-[#FAF2EB] border border-[#EADBD0] text-[12px] font-semibold">
              <Download className="w-3.5 h-3.5 inline mr-1" /> {tr("Export (Excel)")}
            </button>
            <button className="px-3.5 py-1.5 rounded-xl bg-[#8E3A17] text-white text-[12px] font-bold">
              + Qoldiq qo‘shish
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#EFE2D7] text-[#6E5A4F]">
                <th className="py-2"><input type="checkbox" className="accent-[#A54B23]" /></th>
                <th className="py-2">#</th>
                <th className="py-2">{tr("Mahsulot")}</th>
                <th className="py-2">SKU</th>
                <th className="py-2">{tr("Kategoriya")}</th>
                <th className="py-2">Brend</th>
                <th className="py-2">Ombor</th>
                <th className="py-2">Qoldiq</th>
                <th className="py-2">Minimal</th>
                <th className="py-2">{tr("Holat")}</th>
                <th className="py-2 text-right">{tr("Amallar")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EAE0]">
              {INVENTORY_ITEMS.map((it) => (
                <tr key={it.id} className="hover:bg-[#FAF2EB]/70">
                  <td className="py-2.5"><input type="checkbox" className="accent-[#A54B23]" /></td>
                  <td className="py-2.5 font-semibold">{it.id}</td>
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <img src={it.image} alt="" className="w-9 h-8 rounded object-cover" />
                      <span className="font-bold">{it.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5">{it.sku}</td>
                  <td className="py-2.5">{it.category}</td>
                  <td className="py-2.5 font-semibold">{it.brand}</td>
                  <td className="py-2.5">{it.warehouse}</td>
                  <td className="py-2.5 font-extrabold tabular-nums">{it.stock}</td>
                  <td className="py-2.5 tabular-nums">{it.min}</td>
                  <td className="py-2.5"><AdminStatusPill status={it.status} /></td>
                  <td className="py-2.5 text-right">
                    <div className="inline-flex gap-1">
                      <button className="p-1.5 rounded-lg bg-[#FAF2EB]"><Pencil className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-lg bg-[#FAF2EB]"><Copy className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-lg bg-[#FEE2E2] text-[#C82828]"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
