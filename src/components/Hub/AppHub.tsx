import {
  Sparkles,
  Layers,
  Image as ImageIcon,
  Flame,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Type,
  Cloud,
  FolderDown,
  Bell
} from 'lucide-react';
import type { AppModuleType } from '../../types';
import { LATEST_RELEASE } from '../../data/whatsNew';

interface AppHubProps {
  onSelectModule: (module: AppModuleType) => void;
  onOpenWhatsNew?: () => void;
}

const STUDIO_HIGHLIGHTS = [
  { icon: Cpu, label: '১,০০০ ছবি অটো অপ্টিমাইজ', color: 'text-blue-600 bg-blue-50 border-blue-200/70' },
  { icon: Type, label: '২২টি অফলাইন ফন্ট', color: 'text-indigo-600 bg-indigo-50 border-indigo-200/70' },
  { icon: Cloud, label: 'ক্লাউড শোরুম সিঙ্ক', color: 'text-emerald-600 bg-emerald-50 border-emerald-200/70' },
  { icon: FolderDown, label: 'ডিরেক্ট ফোল্ডার ও ZIP সেভ', color: 'text-rose-600 bg-rose-50 border-rose-200/70' },
];

export default function AppHub({ onSelectModule, onOpenWhatsNew }: AppHubProps) {
  return (
    <div className="relative w-full min-h-full flex flex-col items-center justify-between py-6 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Subtle Studio Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/5 w-80 h-80 bg-rose-400/8 rounded-full blur-3xl" />
      </div>

      {/* Top Hero Section */}
      <div className="text-center space-y-3.5 max-w-3xl pt-2 pb-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-gray-200/90 text-gray-800 text-xs font-bold tracking-wide shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06)]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>ফার্নিচার ক্রিয়েটিভ স্যুট • প্রো স্টুডিও v{LATEST_RELEASE.version}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-gray-900 tracking-tight leading-[1.2]">
          কোন ধরণের ফার্নিচার ডিজাইন <br className="hidden sm:inline" />
          <span className="text-[#0071e3]">
            তৈরি করতে চান?
          </span>
        </h1>

        <p className="text-xs sm:text-sm text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
          এক ক্লিকেই শত শত ফার্নিচার ছবিতে শোরুম লোগো, ফোন নম্বর, মডেল কোড, অটো প্রাইস ও ওয়াটারমার্ক যুক্ত করে সরাসরি ফোল্ডারে সেভ করুন।
        </p>

        {/* Live Studio Capability Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {STUDIO_HIGHLIGHTS.map(({ icon: Icon, label, color }) => (
            <div
              key={label}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border shadow-2xs ${color}`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Upgraded Studio Cards with 100% Real Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 w-full py-4 items-stretch">
        {/* Module 1: Daily Post Editor */}
        <div
          onClick={() => onSelectModule('daily-post')}
          className="group relative bg-white/95 hover:bg-white rounded-[28px] p-6 sm:p-7 border border-gray-200/90 hover:border-blue-400 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_56px_-14px_rgba(0,113,227,0.22)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer select-none overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-blue-500/12 rounded-full blur-2xl group-hover:scale-125 transition-transform pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 rounded-2xl bg-[#0071e3] flex items-center justify-center text-white shadow-lg shadow-blue-600/25 group-hover:scale-105 transition-transform">
                <Layers className="w-6.5 h-6.5" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-blue-50 text-blue-700 border border-blue-200/80">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                ডেইলি ব্র্যান্ডিং
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
              ডেইলি পোস্ট এডিটর
            </h3>

            <p className="text-xs text-gray-500 leading-relaxed font-medium mb-5">
              প্রতিদিনের অর্গানিক ফেসবুক ও পেজ পোস্টের জন্য। একসাথে ১,০০০ ছবি অপ্টিমাইজ করে লোগো, নম্বর, জলছাপ ও কালার ফিক্স করে দ্রুত সেভ করুন।
            </p>

            {/* Real Feature List */}
            <div className="space-y-2.5 pt-3.5 border-t border-gray-100">
              {[
                '১,০০০ ছবি অটো অপ্টিমাইজ ও EXIF ক্লিনআপ',
                'এআই স্পেস ডিটেকশন ও ছবি থেকে স্মার্ট কালার প্যালেট',
                '২২টি অফলাইন ফন্ট, কাস্টম নম্বর ব্যাজ ও জলছাপ',
                'ফোল্ডার বা ZIP-এ JPG / PNG / WEBP বাল্ক সেভ'
              ].map((feat) => (
                <div key={feat} className="text-[11.5px] font-semibold text-gray-700 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 mt-4">
            <button
              type="button"
              className="w-full py-3 bg-[#0071e3] group-hover:bg-[#0077ED] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
            >
              <span>ডেইলি পোস্ট স্টুডিও খুলুন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Module 2: Boost & Ads Creative */}
        <div
          onClick={() => onSelectModule('boost-ads')}
          className="group relative bg-white/95 hover:bg-white rounded-[28px] p-6 sm:p-7 border border-gray-200/90 hover:border-rose-400 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_56px_-14px_rgba(225,29,72,0.20)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer select-none overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-rose-500/12 rounded-full blur-2xl group-hover:scale-125 transition-transform pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/25 group-hover:scale-105 transition-transform">
                <Flame className="w-6.5 h-6.5" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                বুস্টিং স্পেশাল
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-rose-600 transition-colors mb-2">
              বুস্ট ও অ্যাড ক্রিয়েটিভ
            </h3>

            <p className="text-xs text-gray-500 leading-relaxed font-medium mb-5">
              ফেসবুক বুস্টিং ও স্পন্সরড অ্যাডের জন্য তৈরি প্রো স্টুডিও। মডেল নম্বর, আসল ও কাটা দাম এবং শোরুম ফোন নম্বর সহ প্রফেশনাল অ্যাড কার্ড তৈরি করুন।
            </p>

            {/* Real Feature List */}
            <div className="space-y-2.5 pt-3.5 border-t border-gray-100">
              {[
                'ছবির নাম থেকে অটো আসল দাম ও কাটা দাম তৈরি',
                'অটো সিরিয়াল মডেল কোড (M:- B-100, B-101...)',
                '১-ক্লিকে ছবিগুলোতে ফোন নম্বর অদলবদল (Alternate)',
                'মাল্টি-সিলেক্ট এডিট ও সরাসরি ফোল্ডারে বাল্ক সেভ'
              ].map((feat) => (
                <div key={feat} className="text-[11.5px] font-semibold text-gray-700 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 mt-4">
            <button
              type="button"
              className="w-full py-3 bg-red-600 group-hover:bg-red-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-red-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
            >
              <span>বুস্ট অ্যাড স্টুডিও খুলুন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Module 3: Photo Card & Template Studio (Upcoming) */}
        <div
          onClick={() => onSelectModule('photo-card')}
          className="group relative bg-amber-50/40 hover:bg-amber-50/70 rounded-[28px] p-6 sm:p-7 border border-dashed border-amber-300/90 hover:border-amber-500 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_48px_-14px_rgba(217,119,6,0.16)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between cursor-pointer select-none overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-400/15 rounded-full blur-2xl group-hover:scale-125 transition-transform pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 rounded-2xl bg-amber-600 flex items-center justify-center text-white shadow-lg shadow-amber-600/25 group-hover:scale-105 transition-transform">
                <ImageIcon className="w-6.5 h-6.5" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-amber-100/90 text-amber-800 border border-amber-300/80">
                <Clock className="w-3 h-3 animate-pulse" />
                শীঘ্রই আসছে
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-amber-700 transition-colors mb-2">
              ফটো কার্ড ও টেমপ্লেট স্টুডিও
            </h3>

            <p className="text-xs text-gray-500 leading-relaxed font-medium mb-5">
              এই মডিউলটির ডেভেলপমেন্ট চলছে। খুব শীঘ্রই প্রিমিয়াম ক্যাটালগ ফ্রেম ও প্রোডাক্ট স্পেসিফিকেশন কার্ড তৈরির সুবিধা যুক্ত হবে।
            </p>

            {/* Planned Upcoming Preview */}
            <div className="space-y-2.5 pt-3.5 border-t border-amber-200/60">
              {[
                'লাক্সারি উড ও শোরুম ফ্রেম টেমপ্লেট (আসন্ন)',
                'কাঠের ধরণ ও স্পেসিফিকেশন কার্ড (আসন্ন)',
                'ওয়ারেন্টি ও গ্যারান্টি গোল্ডেন সিল (আসন্ন)',
                'হাই-রেজোলিউশন ক্যাটালগ কার্ড এক্সপোর্ট (আসন্ন)'
              ].map((feat) => (
                <div key={feat} className="text-[11.5px] font-semibold text-gray-600 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 mt-4">
            <button
              type="button"
              className="w-full py-3 bg-amber-100 hover:bg-amber-200/80 text-amber-900 border border-amber-300/80 font-bold text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-amber-700" />
              <span>আপকামিং প্রিভিউ দেখুন</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info & What's New Trigger */}
      <div className="pt-4 pb-2 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-500 font-medium">
        {onOpenWhatsNew && (
          <button
            type="button"
            onClick={onOpenWhatsNew}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-blue-50 text-blue-700 border border-blue-200/80 shadow-2xs text-[11px] font-bold transition-all cursor-pointer active:scale-95"
          >
            <Bell className="w-3.5 h-3.5 text-blue-600" />
            <span>নতুন কী যুক্ত হলো? (v{LATEST_RELEASE.version})</span>
          </button>
        )}

        <span className="text-gray-300 hidden sm:inline">•</span>

        <div>
          <span>ফার্নিচার ব্র্যান্ড স্টুডিও প্রো • ডিজাইন ও ডেভেলপ করেছেন </span>
          <a
            href="https://mdalamin.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-bold hover:underline"
          >
            মুহাম্মদ আল-আলামিন
          </a>
        </div>
      </div>
    </div>
  );
}
