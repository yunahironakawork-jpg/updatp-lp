import CTAButton, {
  FORM_URLS,
  TrustBadges,
  CTAWithCaption,
} from "./shared/CTAButton";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-20 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 lg:pb-32 overflow-hidden"
    >
      {/* Layered background */}
      <div className="absolute inset-0 -z-20 bg-soft-gradient-strong" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-dots opacity-60 mask-fade-y"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] bg-brand-cyan/15 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-brand-blue/15 rounded-full blur-3xl" />
        <div
          className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Service category badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 mb-6 sm:mb-8 rounded-full bg-white border border-brand-blue/20 shadow-soft">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
            </span>
            <span className="text-[13px] sm:text-sm font-bold text-navy tracking-wide">
              Googleマップ集客支援 / MEO対策サービス
            </span>
          </div>

          {/* Main copy（最も目立たせる） */}
          <h1 className="text-[30px] leading-[1.32] sm:text-[44px] sm:leading-[1.28] lg:text-[58px] lg:leading-[1.2] font-bold tracking-tight text-navy max-w-4xl">
            Googleマップからの
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">来店チャンス</span>
              <span
                className="absolute left-0 right-0 bottom-1 h-2.5 sm:h-3.5 bg-brand-orange/35 -z-0 rounded"
                aria-hidden="true"
              />
            </span>
            、
            <br className="sm:hidden" />
            見逃していませんか？
          </h1>

          {/* Service one-liner（サービス内容が1文で伝わる） */}
          <p className="mt-7 sm:mt-9 max-w-2xl text-[16px] leading-[1.9] sm:text-lg sm:leading-relaxed lg:text-xl text-gray-700 px-2 sm:px-0">
            <span className="font-bold text-navy">店舗情報・写真・口コミ・予約導線</span>
            を整え、
            <br className="hidden sm:inline" />
            検索から来店につながる状態へ。
          </p>

          {/* CTAs with individual captions */}
          <div className="mt-10 sm:mt-12 w-full max-w-md sm:max-w-3xl">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-4">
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
          </div>

          {/* Trust badges */}
          <div className="mt-9 sm:mt-10">
            <TrustBadges
              items={[
                "相談無料",
                "オーナー権限不要",
                "兵庫県内対応",
                "初回パック対応",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
