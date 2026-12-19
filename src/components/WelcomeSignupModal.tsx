import React, { useState } from 'react';
import { ArrowRight, Phone, Sparkles, User, X } from 'lucide-react';
import { SeatSpaceChairIcon } from './BrandIcons';
import { useAppPrefs } from '../i18n/AppPrefsContext';
import { useStore } from '../context/StoreContext';

export const WelcomeSignupModal: React.FC<{ onRegistered?: (name: string) => void }> = ({
  onRegistered,
}) => {
  const { tr } = useAppPrefs();
  const { authStatus, registerUser, dismissWelcome } = useStore();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [error, setError] = useState('');

  if (authStatus !== 'new') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setError(tr('Iltimos, ism va familiyangizni kiriting'));
      return;
    }
    if (digits.length < 9) {
      setError(tr('Iltimos, to‘g‘ri telefon raqam kiriting'));
      return;
    }
    const created = registerUser({ fullName, phone });
    setError('');
    onRegistered?.(created.fullName);
  };

  return (
    <div className="fixed inset-0 z-[90] bg-[#140B07]/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-backdrop">
      <div className="w-full max-w-md bg-[#FFFDF9] border border-[#EADBD0] rounded-3xl shadow-2xl p-5 sm:p-7 relative animate-scale-in">
        <button
          type="button"
          onClick={dismissWelcome}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008] flex items-center justify-center transition"
          aria-label={tr('Yopish')}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-3">
          <SeatSpaceChairIcon className="w-8 h-8" />
          <div>
            <div className="text-[16px] font-extrabold text-[#241008]">Seat &amp; Space</div>
            <div className="text-[11px] font-semibold text-[#A54B23] flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {tr('Tezkor ro‘yxatdan o‘tish')}
            </div>
          </div>
        </div>

        <h2 className="text-[21px] sm:text-[24px] font-extrabold text-[#241008] leading-tight">
          {tr('Xush kelibsiz!')}
        </h2>
        <p className="text-[12.5px] text-[#6E5A4F] mt-1 leading-relaxed">
          {tr('Buyurtmalarni rasmiylashtirish va shaxsiy chegirmalardan foydalanish uchun ism-familiyangiz va telefon raqamingizni kiriting.')}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-[11.5px] font-bold text-[#4E382C] block mb-1">
              {tr('Ism va familiya')} *
            </label>
            <div className="flex items-center gap-2.5 bg-[#FAF2EB] border border-[#E5D3C4] focus-within:border-[#A54B23] rounded-2xl px-3.5 py-2.5 transition">
              <User className="w-4 h-4 text-[#A54B23] shrink-0" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                placeholder={tr('Masalan: Dilshod Rahimov')}
                className="w-full bg-transparent text-[13.5px] font-medium text-[#241008] placeholder-[#8E7A6E] focus:outline-none min-w-0"
              />
            </div>
          </div>

          <div>
            <label className="text-[11.5px] font-bold text-[#4E382C] block mb-1">
              {tr('Telefon raqam')} *
            </label>
            <div className="flex items-center gap-2.5 bg-[#FAF2EB] border border-[#E5D3C4] focus-within:border-[#A54B23] rounded-2xl px-3.5 py-2.5 transition">
              <Phone className="w-4 h-4 text-[#A54B23] shrink-0" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
                placeholder="+998 90 123 45 67"
                className="w-full bg-transparent text-[13.5px] font-medium text-[#241008] placeholder-[#8E7A6E] focus:outline-none min-w-0"
              />
            </div>
          </div>

          {error && (
            <div className="text-[12px] font-semibold text-[#C82828] bg-[#FEE2E2] px-3 py-2 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#A54B23] hover:bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md transition active:scale-[0.98]"
          >
            {tr('Ro‘yxatdan o‘tish va davom etish')} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={dismissWelcome}
          className="mt-3 w-full py-2 text-[12px] font-semibold text-[#6E5A4F] hover:text-[#241008] transition text-center"
        >
          {tr('Hozircha mehmon sifatida ko‘rish')}
        </button>
      </div>
    </div>
  );
};
