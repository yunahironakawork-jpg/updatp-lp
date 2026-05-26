"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FORM_URLS } from "./shared/CTAButton";

/**
 * スマホ表示時に画面下に固定表示するCTAバー。
 * ヘッダー固定CTAと組み合わせて、いつでも申込導線へ進めるようにする。
 */
export default function MobileStickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // FVを少し過ぎたら表示
      setShow(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-hidden={!show}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-soft-xl px-3 py-2.5">
        <div className="flex items-center gap-2 max-w-xl mx-auto">
          <Link
            href={FORM_URLS.consultation}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex flex-col items-center justify-center gap-0 py-2.5 px-3 rounded-full bg-orange-gradient text-white font-bold text-sm shadow-orange-glow active:scale-[0.97] transition-transform min-h-[52px]"
          >
            <span className="leading-tight">無料相談する</span>
            <span className="text-[10px] font-medium opacity-90 leading-none mt-0.5">
              現状チェック付き
            </span>
          </Link>
          <Link
            href={FORM_URLS.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex flex-col items-center justify-center gap-0 py-2.5 px-3 rounded-full bg-gradient-to-r from-brand-blue to-navy text-white font-bold text-sm shadow-blue-glow active:scale-[0.97] transition-transform min-h-[52px]"
          >
            <span className="leading-tight">今すぐ予約</span>
            <span className="text-[10px] font-medium opacity-90 leading-none mt-0.5">
              内容が決まっている方
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
