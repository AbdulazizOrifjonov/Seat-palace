import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  Eye,
  EyeOff,
  Info,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  AppleLogo,
  ForgotEnvelopeIllustration,
  GoogleLogo,
  SeatSpaceChairIcon,
  TelegramLogo,
} from '../../components/BrandIcons';
import type { CustomerScreenId } from '../../types';

interface AuthScreensProps {
  screen: CustomerScreenId;
  onNavigate: (s: CustomerScreenId) => void;
  onBack: () => void;
}

const AuthLayout: React.FC<{
  showBack?: boolean;
  onBack: () => void;
  onHome: () => void;
  children: React.ReactNode;
}> = ({ showBack = true, onBack, onHome, children }) => (
  <div className="min-h-screen w-full bg-[#FAF2EB] flex items-center justify-center p-3 pb-16 sm:p-6">
    <div className="w-full max-w-4xl bg-[#FFFDF9] border border-[#EADBD0] rounded-3xl shadow-[0_20px_60px_rgba(36,16,8,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-scale-in">
      {/* Left/Top Visual Panel */}
      <div className="lg:col-span-5 relative h-44 sm:h-52 lg:h-auto bg-[#EFE2D5]">
        <img
          src="/assets/hero_auth_room.jpg"
          alt="Seat & Space"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#FFFDF9] lg:bg-gradient-to-t lg:from-[#241008]/80 lg:via-[#241008]/15 lg:to-black/10" />
        <button
          onClick={onHome}
          className="absolute top-3.5 left-4 flex items-center gap-2 bg-[#FFFDF9]/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm"
        >
          <SeatSpaceChairIcon className="w-6 h-6" />
          <span className="text-[15px] font-extrabold text-[#241008]">Seat &amp; Space</span>
        </button>
        {showBack && (
          <button
            onClick={onBack}
            className="absolute top-14 left-4 w-9 h-9 rounded-full bg-[#F3E5D8]/95 hover:bg-white flex items-center justify-center text-[#241008] shadow"
            aria-label="Orqaga"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        <div className="hidden lg:block absolute bottom-6 left-6 right-6 text-white">
          <div className="text-xl font-extrabold leading-tight">Uy va ofis uchun zamonaviy mebellar</div>
          <p className="text-xs text-white/85 mt-1.5">Sifat • Qulaylik • Uslub</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center">
        {children}
      </div>
    </div>
  </div>
);

export const AuthScreens: React.FC<AuthScreensProps> = ({ screen, onNavigate, onBack }) => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [remember, setRemember] = useState(true);
  const [agree, setAgree] = useState(true);
  const [newPass, setNewPass] = useState('Seatspace');
  const [confirmPass, setConfirmPass] = useState('');
  const [otpDigits, setOtpDigits] = useState(['8', '4', '7', '2', '9', '6']);
  const [secondsLeft, setSecondsLeft] = useState(52);

  useEffect(() => {
    if (screen !== 'otp') return;
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [screen]);

  // 18 -> Tizimga kirish
  if (screen === 'login') {
    return (
      <AuthLayout showBack={false} onBack={onBack} onHome={() => onNavigate('home')}>
        <div className="max-w-md w-full mx-auto text-center">
          <h1 className="text-[24px] sm:text-[28px] font-extrabold text-[#241008]">Tizimga kirish</h1>
          <p className="text-[12.5px] text-[#6E5A4F] mt-1">
            Akkauntingizga kiring va qulay xarid qiling
          </p>

          <div className="mt-5 space-y-3 text-left">
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-3">
              <Mail className="w-4 h-4 text-[#8E4B2B] shrink-0" />
              <input
                type="text"
                placeholder="Email yoki telefon raqam"
                className="w-full bg-transparent text-[13px] text-[#241008] placeholder-[#6E5A4F] focus:outline-none min-w-0"
              />
            </div>

            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-3">
              <Lock className="w-4 h-4 text-[#8E4B2B] shrink-0" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Parol"
                className="w-full bg-transparent text-[13px] text-[#241008] placeholder-[#6E5A4F] focus:outline-none min-w-0"
              />
              <button onClick={() => setShowPass(!showPass)} className="text-[#6E5A4F]">
                {showPass ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-[#8E3A17] w-4 h-4 rounded"
                />
                <span className="font-medium text-[#241008]">Meni eslab qol</span>
              </label>
              <button onClick={() => onNavigate('forgot-password')} className="font-semibold text-[#A54B23]">
                Parolni unutdingizmi?
              </button>
            </div>

            <button
              onClick={() => onNavigate('profile')}
              className="w-full py-3.5 rounded-2xl bg-[#8E3A17] hover:bg-[#7A3012] text-white text-[14.5px] font-bold flex items-center justify-center gap-2 shadow-md transition mt-2"
            >
              Kirish <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#EADBD0]" />
            <span className="text-[11.5px] text-[#6E5A4F]">Yoki orqali kiring</span>
            <div className="flex-1 h-px bg-[#EADBD0]" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button onClick={() => onNavigate('profile')} className="h-12 rounded-2xl bg-[#F5E8DD] hover:bg-[#EEDCC9] flex items-center justify-center transition">
              <GoogleLogo className="w-5 h-5" />
            </button>
            <button onClick={() => onNavigate('profile')} className="h-12 rounded-2xl bg-[#F5E8DD] hover:bg-[#EEDCC9] flex items-center justify-center transition text-[#111]">
              <AppleLogo className="w-5 h-5" />
            </button>
            <button onClick={() => onNavigate('profile')} className="h-12 rounded-2xl bg-[#F5E8DD] hover:bg-[#EEDCC9] flex items-center justify-center transition">
              <TelegramLogo className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 text-[12.5px] text-[#5B4539]">
            Hisobingiz yo‘qmi?{' '}
            <button onClick={() => onNavigate('signup')} className="font-bold text-[#A54B23]">
              Ro‘yxatdan o‘tish
            </button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  // 19 -> Ro'yxatdan o'tish
  if (screen === 'signup') {
    return (
      <AuthLayout onBack={onBack} onHome={() => onNavigate('catalog')}>
        <div className="max-w-md w-full mx-auto text-center">
          <h1 className="text-[24px] sm:text-[26px] font-extrabold text-[#241008]">Ro‘yxatdan o‘tish</h1>
          <p className="text-[12.5px] text-[#6E5A4F] mt-0.5">Yangi akkaunt yarating</p>

          <div className="mt-4 space-y-2.5 text-left">
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-2.5">
              <User className="w-4 h-4 text-[#8E4B2B]" />
              <input type="text" placeholder="Ism va familiya" className="w-full bg-transparent text-[13px] placeholder-[#6E5A4F] focus:outline-none min-w-0" />
            </div>
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-2.5">
              <Mail className="w-4 h-4 text-[#8E4B2B]" />
              <input type="text" placeholder="Email yoki telefon raqam" className="w-full bg-transparent text-[13px] placeholder-[#6E5A4F] focus:outline-none min-w-0" />
            </div>
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-2.5">
              <Lock className="w-4 h-4 text-[#8E4B2B]" />
              <input type={showPass ? 'text' : 'password'} placeholder="Parol" className="w-full bg-transparent text-[13px] placeholder-[#6E5A4F] focus:outline-none min-w-0" />
              <button onClick={() => setShowPass(!showPass)} className="text-[#6E5A4F]">
                {showPass ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-2.5">
              <Lock className="w-4 h-4 text-[#8E4B2B]" />
              <input type={showConfirm ? 'text' : 'password'} placeholder="Parolni tasdiqlang" className="w-full bg-transparent text-[13px] placeholder-[#6E5A4F] focus:outline-none min-w-0" />
              <button onClick={() => setShowConfirm(!showConfirm)} className="text-[#6E5A4F]">
                {showConfirm ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>

            <label className="flex items-center gap-2 text-[12px] pt-1 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="accent-[#8E3A17] w-4 h-4 rounded" />
              <span><span className="font-semibold text-[#A54B23]">Foydalanish shartlariga</span> roziman</span>
            </label>

            <button
              onClick={() => onNavigate('otp')}
              className="w-full py-3 rounded-2xl bg-[#8E3A17] hover:bg-[#7A3012] text-white text-[14.5px] font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              Ro‘yxatdan o‘tish <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-[#EADBD0]" />
            <span className="text-[11.5px] text-[#6E5A4F]">Yoki orqali kiring</span>
            <div className="flex-1 h-px bg-[#EADBD0]" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button className="h-11 rounded-2xl bg-[#F5E8DD] flex items-center justify-center"><GoogleLogo className="w-5 h-5" /></button>
            <button className="h-11 rounded-2xl bg-[#F5E8DD] flex items-center justify-center text-[#111]"><AppleLogo className="w-5 h-5" /></button>
            <button className="h-11 rounded-2xl bg-[#F5E8DD] flex items-center justify-center"><TelegramLogo className="w-5 h-5" /></button>
          </div>

          <div className="mt-4 text-[12.5px] text-[#5B4539]">
            Allaqachon hisobingiz bormi?{' '}
            <button onClick={() => onNavigate('login')} className="font-bold text-[#A54B23]">Kirish</button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  // 20 -> Parolni tiklash
  if (screen === 'forgot-password') {
    return (
      <AuthLayout onBack={onBack} onHome={() => onNavigate('catalog')}>
        <div className="max-w-md w-full mx-auto text-center">
          <h1 className="text-[24px] sm:text-[26px] font-extrabold text-[#241008]">Parolni tiklash</h1>
          <p className="text-[12.5px] text-[#6E5A4F] mt-1">
            Parolni tiklash uchun emailingiz yoki telefon raqamingizni kiriting
          </p>

          <div className="mt-5 space-y-3 text-left">
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-3">
              <Mail className="w-4 h-4 text-[#8E4B2B]" />
              <input type="text" placeholder="Email yoki telefon raqam" className="w-full bg-transparent text-[13px] placeholder-[#6E5A4F] focus:outline-none min-w-0" />
            </div>

            <button
              onClick={() => onNavigate('otp')}
              className="w-full py-3.5 rounded-2xl bg-[#8E3A17] hover:bg-[#7A3012] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md"
            >
              Tasdiqlash kodi yuborish <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-[#EADBD0]" />
            <span className="text-[11.5px] text-[#6E5A4F]">Yoki qaytish</span>
            <div className="flex-1 h-px bg-[#EADBD0]" />
          </div>

          <button
            onClick={() => onNavigate('login')}
            className="w-full py-3 rounded-2xl bg-[#F4E7DC] border border-[#E7D6C7] text-[#241008] text-[13.5px] font-bold flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Tizimga kirish
          </button>

          <div className="my-5"><ForgotEnvelopeIllustration /></div>

          <div className="bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl p-3 flex items-center gap-2.5 text-left text-[11.5px] text-[#3B2317]">
            <Info className="w-4 h-4 text-[#8E4B2B] shrink-0" />
            <span>Sizga 6 xonali tasdiqlash kodi yuboriladi. Uni keyingi bosqichda kiriting.</span>
          </div>
        </div>
      </AuthLayout>
    );
  }

  // 21 -> Yangi parol o'rnatish
  if (screen === 'reset-password') {
    const hasLen = newPass.length >= 8;
    const hasLetter = /[A-Za-z]/.test(newPass);
    const hasNum = /\d/.test(newPass);
    const hasSpec = /[!@#$%^&*(),.?":{}|<>]/.test(newPass);

    return (
      <AuthLayout onBack={onBack} onHome={() => onNavigate('catalog')}>
        <div className="max-w-md w-full mx-auto text-center">
          <h1 className="text-[23px] sm:text-[26px] font-extrabold text-[#241008]">Yangi parol o‘rnatish</h1>
          <p className="text-[12.5px] text-[#6E5A4F] mt-1">Hisobingiz uchun yangi, xavfsiz parol yarating</p>

          <div className="mt-4 space-y-2.5 text-left">
            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-3">
              <Lock className="w-4 h-4 text-[#8E4B2B]" />
              <input
                type={showPass ? 'text' : 'password'}
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="Yangi parol"
                className="w-full bg-transparent text-[13px] focus:outline-none min-w-0"
              />
              <button onClick={() => setShowPass(!showPass)} className="text-[#6E5A4F]">
                {showPass ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center gap-2.5 bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl px-3.5 py-3">
              <Lock className="w-4 h-4 text-[#8E4B2B]" />
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="Parolni tasdiqlang"
                className="w-full bg-transparent text-[13px] focus:outline-none min-w-0"
              />
              <button onClick={() => setShowConfirm(!showConfirm)} className="text-[#6E5A4F]">
                {showConfirm ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>

            <div className="bg-[#F4E7DC] border border-[#E7D6C7] rounded-2xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#D6925C]/30 flex items-center justify-center text-[#A54B23] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="font-extrabold text-[12px] text-[#241008]">Parol talablari:</div>
                {[
                  { ok: hasLen, text: 'Kamida 8 ta belgi' },
                  { ok: hasLetter, text: 'Kamida bitta harf (A–Z, a–z)' },
                  { ok: hasNum, text: 'Kamida bitta raqam (0–9)' },
                  { ok: hasSpec, text: 'Maxsus belgi (masalan: !@#$%)' },
                ].map((r) => (
                  <div key={r.text} className="flex items-center gap-1.5 text-[#3B2317]">
                    {r.ok ? (
                      <span className="w-4 h-4 rounded-full bg-[#389E34] text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-[#8E7A6E] inline-block shrink-0" />
                    )}
                    <span>{r.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('login')}
              className="w-full py-3.5 rounded-full bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md mt-2"
            >
              Parolni yangilash <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('login')}
              className="w-full py-3 rounded-full bg-[#FFFDF9] border border-[#8E3A17] text-[#241008] text-[13.5px] font-bold flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Tizimga kirish
            </button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  // 22 -> Tasdiqlash kodi (OTP)
  if (screen === 'otp') {
    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const ss = String(secondsLeft % 60).padStart(2, '0');

    return (
      <AuthLayout onBack={onBack} onHome={() => onNavigate('catalog')}>
        <div className="max-w-md w-full mx-auto text-center">
          <h1 className="text-[24px] sm:text-[26px] font-extrabold text-[#241008]">Tasdiqlash kodi</h1>
          <p className="text-[12px] text-[#6E5A4F] mt-1">
            Email yoki telefon raqamingizga yuborilgan 6 xonali kodni kiriting
          </p>

          <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5 mt-5">
            {otpDigits.map((digit, i) => (
              <input
                key={i}
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const next = [...otpDigits];
                  next[i] = e.target.value.replace(/\D/g, '').slice(-1);
                  setOtpDigits(next);
                }}
                className="h-11 sm:h-13 rounded-xl bg-[#FAF2EB] border border-[#DFC9B7] text-center text-[18px] sm:text-[22px] font-extrabold text-[#241008] focus:border-[#A54B23] focus:outline-none shadow-sm min-w-0"
              />
            ))}
          </div>

          <div className="mt-4 bg-[#F4E3D6] border border-[#E7CEBC] rounded-2xl p-3 flex items-center justify-between gap-2 text-left">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[#D6925C]/50 text-[#8E3A17] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-[10.5px] text-[#6E5A4F]">Kod yuborildi:</div>
                <div className="text-[12.5px] font-bold text-[#241008] truncate">ab*********@gmail.com</div>
              </div>
            </div>
            <button onClick={() => onNavigate('forgot-password')} className="text-[12px] font-semibold text-[#A54B23] shrink-0">
              O‘zgartirish
            </button>
          </div>

          <div className="mt-3 text-[12px] text-[#4E382C]">
            ⏱ Kodni qayta yuborish:{' '}
            <span className="font-bold text-[#8E3A17] tabular-nums">{mm}:{ss}</span>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              onClick={() => onNavigate('reset-password')}
              className="w-full py-3.5 rounded-full bg-[#8E3A17] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-md"
            >
              Kodni tasdiqlash <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onBack}
              className="w-full py-3 rounded-full bg-[#FFFDF9] border border-[#8E3A17] text-[#241008] text-[13.5px] font-bold flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Orqaga
            </button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return null;
};
