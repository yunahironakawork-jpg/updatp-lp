"use client";

import { useState } from "react";
import Image from "next/image";

interface LogoProps {
  light?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * ロゴ画像 public/logo.png の自然な縦横比（実寸 600x400 = 3:2）に合わせて表示。
 * 各サイズは「ロゴ画像の表示高さ」を基準に、横幅は自動計算（縦横比維持）。
 * フォールバック時はサイズ map の正方形を使う。
 */
const sizeMap = {
  sm: { imgHeight: 26, fallback: 32, text: "text-lg" },
  md: { imgHeight: 32, fallback: 40, text: "text-xl" },
  lg: { imgHeight: 44, fallback: 56, text: "text-2xl" },
};

// 元画像の縦横比（600x400 = 1.5）
const LOGO_ASPECT = 1.5;

export default function Logo({ light = false, size = "md" }: LogoProps) {
  const [imgError, setImgError] = useState(false);
  const { imgHeight, fallback, text } = sizeMap[size];
  const imgWidth = Math.round(imgHeight * LOGO_ASPECT);

  return (
    <div className="flex items-center gap-2.5">
      {!imgError ? (
        <Image
          src="/logo.png"
          alt="UPDATO ロゴ"
          width={imgWidth}
          height={imgHeight}
          className="object-contain"
          style={{ width: "auto", height: `${imgHeight}px` }}
          priority
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          className="flex items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan text-white font-bold"
          style={{ width: fallback, height: fallback }}
          aria-hidden="true"
        >
          U
        </div>
      )}
      <span
        className={`font-bold tracking-tight ${text} ${
          light ? "text-white" : "text-navy"
        }`}
      >
        UPDATO
      </span>
    </div>
  );
}
