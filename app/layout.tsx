import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UPDATO Googleマップ初回改善パック | MEO対策・店舗集客支援",
  description:
    "Googleマップを「見つかる・選ばれる」お店の入口へ。UPDATOはGoogleビジネスプロフィールを整え、写真・口コミ・予約導線を改善し、来店前の比較で選ばれる状態をつくります。初回改善パック（モニター価格20,000円・税込）受付中。",
  keywords: [
    "MEO対策",
    "Googleマップ改善",
    "Googleビジネスプロフィール",
    "店舗集客",
    "UPDATO",
    "兵庫",
  ],
  openGraph: {
    title: "UPDATO Googleマップ初回改善パック",
    description:
      "知らないうちに失っている来店チャンスを、Googleマップ改善で取り戻す。",
    type: "website",
    locale: "ja_JP",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F3A5F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
