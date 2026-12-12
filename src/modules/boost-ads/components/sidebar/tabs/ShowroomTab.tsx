import React, { type RefObject } from 'react';
import { Flame, Phone, ArrowUpDown, RotateCcw } from 'lucide-react';
import { SHOWROOMS } from '../../../../../types';
import type { AdImageItem } from '../../../types/boostTypes';

interface ShowroomTabProps {
  activeImage: AdImageItem | null;
  imagesCount: number;
  currentIndex: number;
  activeShowroom: typeof SHOWROOMS[0];
  onUpdateActiveField: (field: 'modelNumber' | 'price' | 'cutPrice', value: string) => void;
  fileInputRef?: RefObject<HTMLInputElement | null>;
  onShowroomNumbersChange?: (numbers: string) => void;
  onAlternateNumbers?: () => void;
  onResetNumbers?: () => void;
}

export const ShowroomTab: React.FC<ShowroomTabProps> = ({
  activeImage,
  imagesCount,
  currentIndex,
  activeShowroom,
  onUpdateActiveField,
  onShowroomNumbersChange,
  onAlternateNumbers,
  onResetNumbers,
}) => {
  return (
    <div className="space-y-4">
      {/* Active Image Inspector Info */}
      {activeImage && (
        <div className="bg-red-50/60 p-3 rounded-xl border border-red-200/60 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-red-900 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-red-600" /> বর্তমান ছবি ({currentIndex + 1} / {imagesCount})
            </span>
            <span className="text-[10px] font-mono text-gray-500 truncate max-w-[120px]" title={activeImage.name}>
              {activeImage.name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">মডেল (M:-)</label>
              <input
                type="text"
                value={activeImage.modelNumber}
                onChange={(e) => onUpdateActiveField('modelNumber', e.target.value)}
                className="w-full mt-0.5 px-2 py-1 text-xs font-mono font-bold text-blue-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500 uppercase"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-rose-600 uppercase tracking-wide">কাটা দাম (লাল)</label>
              <input
                type="text"
                value={activeImage.cutPrice || ''}
                onChange={(e) => onUpdateActiveField('cutPrice', e.target.value)}
                placeholder="23,000"
                className="w-full mt-0.5 px-2 py-1 text-xs font-bold text-rose-600 bg-white border border-rose-200 rounded-lg outline-none focus:border-rose-500 line-through"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">আসল দাম</label>
              <input
                type="text"
                value={activeImage.price}
                onChange={(e) => onUpdateActiveField('price', e.target.value)}
                className="w-full mt-0.5 px-2 py-1 text-xs font-bold text-emerald-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Showroom Contact Numbers Card */}
      <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-blue-600" /> শোরুমের মোবাইল নম্বরসমূহ
          </span>
          <span className="text-[10px] font-medium text-gray-400">প্রতি লাইনে ১টি</span>
        </div>

        {onShowroomNumbersChange ? (
          <textarea
            rows={2}
            value={activeShowroom.numbers}
            onChange={(e) => onShowroomNumbersChange(e.target.value)}
            placeholder="01873-728219&#10;01322-631984"
            className="w-full p-2 text-xs font-mono font-bold bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500 transition-all text-gray-800 resize-none leading-relaxed"
          />
        ) : (
          <div className="space-y-1">
            {activeShowroom.numbers.split('\n').map((num: string, i: number) => (
              <div key={i} className="px-2.5 py-1 bg-white rounded-lg border border-gray-200 font-mono text-xs font-bold text-gray-800 flex items-center justify-between">
                <span>নম্বর {i + 1}:</span>
                <span className="text-blue-700">{num}</span>
              </div>
            ))}
          </div>
        )}

        {/* Alternate / Swap Action Button */}
        {imagesCount > 1 && onAlternateNumbers && (
          <div className="pt-2 border-t border-gray-200/80 space-y-2">
            <button
              type="button"
              onClick={onAlternateNumbers}
              className="w-full py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold shadow-xs shadow-amber-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              title="সব ছবিতে ফোন নম্বর ক্রমান্বয়ে অদলবদল (Alternate) করুন"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>ছবিগুলোতে নম্বর অদলবদল (Alternate)</span>
            </button>
            <p className="text-[10px] text-gray-500 text-center leading-tight">
              প্রতিটি ছবিতে ক্রমান্বয়ে ১ নম্বর ও ২ নম্বর অদলবদল হয়ে বসবে যাতে সব ছবিতে একই নম্বর উপরে না থাকে।
            </p>

            {/* Active Image Custom Indicator & Reset */}
            {activeImage?.customNumbers && (
              <div className="p-2 bg-amber-50/80 rounded-lg border border-amber-200/80 flex items-center justify-between gap-1.5">
                <div className="min-w-0">
                  <span className="text-[9.5px] font-bold text-amber-800 block">
                    বর্তমান ছবিতে কার্যকর নম্বর (#{currentIndex + 1}):
                  </span>
                  <div className="text-[10px] font-mono font-bold text-amber-900 truncate">
                    {activeImage.customNumbers.split('\n').join(' • ')}
                  </div>
                </div>
                {onResetNumbers && (
                  <button
                    type="button"
                    onClick={onResetNumbers}
                    className="p-1 px-1.5 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded text-[9px] font-bold shrink-0 flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
                    title="ডিফল্ট শোরুম নম্বরে ফিরিয়ে নিন"
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                    <span>রিসেট</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default ShowroomTab;
