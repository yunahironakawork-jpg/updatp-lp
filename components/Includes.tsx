import Section, { SectionHeading } from "./shared/Section";

const items = [
  "Googleビジネスプロフィール基本情報の確認",
  "NAP整備",
  "カテゴリ見直し",
  "写真撮影・整理",
  "写真カテゴリに沿った10〜15枚程度の撮影・選定サポート",
  "ビジネス説明文の作成・改善",
  "サービス・メニュー整理",
  "予約・問い合わせ導線の確認",
  "初回投稿2〜3件作成",
  "口コミ返信テンプレート作成",
  "1ヶ月後の簡易レポート",
];

export default function Includes() {
  return (
    <Section bgColor="white" id="includes">
      <SectionHeading
        eyebrow="What's Included"
        title={
          <>
            初回で、Googleマップ改善の土台を
            <br className="hidden sm:inline" />
            まとめて整えます。
          </>
        }
      />

      <div className="relative max-w-3xl mx-auto bg-gradient-to-br from-white to-blue-50/40 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-soft-lg border border-brand-blue/10 overflow-hidden">
        {/* 上部アクセント */}
        <div
          className="absolute top-0 left-10 right-10 h-1 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-orange rounded-b-full"
          aria-hidden="true"
        />
        <div
          className="absolute -top-12 -right-12 w-40 h-40 bg-brand-cyan/10 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 mt-0.5 rounded-full bg-brand-cyan text-white"
                aria-hidden="true"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-[15px] sm:text-base text-gray-800 leading-snug">
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-6 border-t border-brand-blue/10">
          <p className="text-[13px] sm:text-sm text-gray-500 leading-relaxed">
            ※写真撮影は兵庫県内を基本対応エリアとしています。兵庫県外の店舗様は要相談となります。
          </p>
        </div>
        </div>
      </div>
    </Section>
  );
}
