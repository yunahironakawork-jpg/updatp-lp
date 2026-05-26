import Section, { SectionHeading } from "./shared/Section";
import CTAButton, {
  FORM_URLS,
  TrustBadges,
  CTAWithCaption,
} from "./shared/CTAButton";

const planIncludes = [
  "基本情報の確認・修正",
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

export default function Pricing() {
  return (
    <Section bgColor="soft-gradient" id="pricing">
      <SectionHeading
        eyebrow="Pricing"
        title={
          <>
            サービス開始記念
            <br className="sm:hidden" />
            <span className="text-brand-orange">初回モニター価格</span>
            で受付中
          </>
        }
      />

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-soft-lg border border-brand-blue/10 overflow-hidden">
        {/* Header */}
        <div className="relative bg-hero-gradient text-white px-6 sm:px-10 py-8 sm:py-10 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 bg-brand-orange/90 rounded-full text-xs font-bold">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            LIMITED OFFER
          </div>
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            Googleマップ初回改善パック
          </h3>
          <p className="text-[14px] sm:text-base text-white/85 leading-relaxed">
            まずはGoogleマップ改善の土台を整えるパック
          </p>
        </div>

        {/* Price */}
        <div className="px-6 sm:px-10 py-8 sm:py-10 text-center border-b border-gray-100">
          <div className="flex items-center justify-center gap-3 text-gray-400">
            <span className="text-sm">通常価格</span>
            <span className="text-lg sm:text-xl line-through">30,000円（税込）</span>
          </div>
          <div className="mt-4">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-bold text-brand-orange bg-brand-orange/10 rounded-full">
              サービス開始記念モニター価格
            </div>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl sm:text-6xl font-bold text-navy tracking-tight">
                20,000
              </span>
              <span className="text-lg sm:text-xl font-bold text-navy">
                円
              </span>
              <span className="text-sm text-gray-500">（税込）</span>
            </div>
          </div>
        </div>

        {/* Includes */}
        <div className="px-6 sm:px-10 py-8 sm:py-10">
          <h4 className="text-sm sm:text-base font-bold text-navy mb-5 text-center">
            含まれる内容
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
            {planIncludes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 mt-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan"
                  aria-hidden="true"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-[14px] sm:text-[15px] text-gray-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Notes */}
        <div className="px-6 sm:px-10 pb-8 sm:pb-10">
          <ul className="space-y-2 text-[12px] sm:text-[13px] text-gray-500 leading-relaxed">
            <li>※写真撮影は兵庫県内を基本対応エリアとしています。兵庫県外の店舗様は要相談となります。</li>
            <li>※店舗状況により対応範囲が変わる場合があります。</li>
            <li>※Google上の順位・表示回数・来店数の増加を保証するものではありません。</li>
            <li>※まずは無料相談で現状を確認します。</li>
          </ul>
        </div>

        {/* CTAs */}
        <div className="px-6 sm:px-10 py-8 sm:py-10 bg-gradient-to-b from-gray-50 to-blue-50/50">
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-4">
            <CTAWithCaption caption="まずは現在のGoogleマップ状態を無料で確認できます">
              <CTAButton
                text="無料相談する"
                subtext="60秒で送信"
                href={FORM_URLS.consultation}
                variant="primary"
                size="xl"
                fullWidth
                pulse
              />
            </CTAWithCaption>
            <CTAWithCaption caption="内容に納得している方は、そのまま作業予約へ進めます">
              <CTAButton
                text="今すぐ予約する"
                subtext="内容が決まっている方向け"
                href={FORM_URLS.booking}
                variant="secondary"
                size="xl"
                fullWidth
              />
            </CTAWithCaption>
          </div>
          <div className="mt-6">
            <TrustBadges
              items={["相談無料", "オーナー権限不要", "兵庫県内対応"]}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
