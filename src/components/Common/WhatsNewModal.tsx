import React, { useEffect } from 'react';
import { X, Sparkles, Zap, Wrench, Palette, CheckCircle2 } from 'lucide-react';
import { LATEST_RELEASE, getBuildCommitHash, type WhatsNewTag } from '../../data/whatsNew';

interface WhatsNewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TAG_CONFIG: Record<WhatsNewTag, { label: string; badgeClass: string; iconClass: string; Icon: React.FC<{ className?: string }> }> = {
  feature: {
    label: 'নতুন ফিচার',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
    iconClass: 'bg-blue-600/10 text-blue-600 border-blue-200/60',
    Icon: Sparkles,
  },
  performance: {
    label: 'পারফরম্যান্স',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    iconClass: 'bg-emerald-600/10 text-emerald-600 border-emerald-200/60',
    Icon: Zap,
  },
  ui: {
    label: 'ইউআই ও ফন্ট',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200/80',
    iconClass: 'bg-amber-600/10 text-amber-600 border-amber-200/60',
    Icon: Palette,
  },
  fix: {
    label: 'বাগ ফিক্স',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/80',
    iconClass: 'bg-rose-600/10 text-rose-600 border-rose-200/60',
    Icon: Wrench,
  },
};

export const WhatsNewModal: React.FC<WhatsNewModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commitHash = getBuildCommitHash();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-slate-950/50 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whats-new-title"
    >
      <div className="relative w-full max-w-xl bg-white rounded-3xl border border-gray-200/90 shadow-[0_32px_80px_-16px_rgba(15,23,42,0.35)] overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        {/* Solid Dark Studio Header */}
        <div className="relative px-6 pt-6 pb-5 bg-[#111827] text-white overflow-hidden shrink-0">

          {/* Top Row: Version Pill + Prominent Cross (X) Button */}
          <div className="relative flex items-center justify-between gap-3 mb-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-[11px] font-bold tracking-wide text-blue-100">
                What&apos;s New • সংস্করণ v{LATEST_RELEASE.version}
              </span>
              {commitHash && (
                <span className="text-[10px] font-mono text-white/60 border-l border-white/20 pl-2">
                  #{commitHash}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="বন্ধ করুন"
              title="বন্ধ করুন (আর দেখাবে না)"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/85 hover:text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          <h2 id="whats-new-title" className="relative text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
            {LATEST_RELEASE.headline}
          </h2>
          <p className="relative text-xs sm:text-[13px] text-slate-300 mt-1.5 leading-relaxed">
            {LATEST_RELEASE.subtitle}
          </p>
        </div>

        {/* Scrollable Update Highlights */}
        <div className="p-5 sm:p-6 space-y-3 overflow-y-auto custom-scrollbar bg-[#F8F9FB]">
          {LATEST_RELEASE.highlights.map((item, idx) => {
            const cfg = TAG_CONFIG[item.tag];
            const IconComp = cfg.Icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-3.5 sm:p-4 border border-gray-200/80 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.04)] hover:border-blue-300/80 transition-all flex items-start gap-3.5"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${cfg.iconClass}`}>
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center flex-wrap gap-2 mb-1">
                    <h3 className="text-[13.5px] sm:text-sm font-bold text-gray-900 leading-snug">
                      {item.title}
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${cfg.badgeClass}`}>
                      {cfg.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 sm:px-6 py-4 bg-white border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>বন্ধ করলে পরবর্তী নতুন আপডেট না আসা পর্যন্ত আর দেখাবে না</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-blue-600/25 transition-all active:scale-95 cursor-pointer shrink-0"
          >
            দারুণ, শুরু করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsNewModal;
