import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';

export interface PhoneMockupProps {
  title: string;
  src?: string;
  alt?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PhoneMockup({
  title,
  src,
  alt,
  children,
  className = '',
}: PhoneMockupProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="w-[272px] sm:w-[292px] bg-[#171e19] border-2 border-black rounded-[28px] p-2.5 shadow-[8px_8px_0px_0px_#000000]">
        <div className="bg-white border-2 border-black rounded-[20px] overflow-hidden flex flex-col h-[520px]">
          {/* Phone Status Bar */}
          <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 bg-[#ffe17c] border-b-2 border-black shrink-0">
            <span className="text-[11px] font-bold tabular-nums text-black">09:41</span>
            <div className="w-16 h-3 bg-[#171e19] rounded-full border border-black" aria-hidden="true" />
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="w-1.5 h-2.5 bg-black block" />
              <span className="w-1.5 h-3 bg-black block" />
              <span className="w-3.5 h-2.5 border-2 border-black bg-black block" />
            </div>
          </div>

          {/* Screen Body */}
          <div className="flex-1 overflow-hidden flex flex-col bg-white">
            {src && !imgError ? (
              <img
                src={src}
                alt={alt || title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : src && imgError ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#f4f4f5]">
                <div className="w-12 h-12 bg-[#ffe17c] border-2 border-black rounded-xl flex items-center justify-center mb-3">
                  <Smartphone className="w-6 h-6 text-black" />
                </div>
                <p className="font-display font-bold text-base text-black">{title}</p>
              </div>
            ) : (
              children
            )}
          </div>

          {/* Home Indicator */}
          <div className="py-2 bg-white border-t-2 border-black flex justify-center shrink-0">
            <div className="w-24 h-1.5 bg-[#171e19] rounded-full" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
