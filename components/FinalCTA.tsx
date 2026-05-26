import CTAButton, {
  FORM_URLS,
  TrustBadges,
  CTAWithCaption,
} from "./shared/CTAButton";

export default function FinalCTA() {
  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-hero-gradient" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15) 0px, transparent 50%), radial-gradient(circle at 80% 70%, rgba(6,182,212,0.25) 0px, transparent 50%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-dots-light opacity-50 mask-fade-y"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/25 text-xs sm:text-sm font-bold text-white">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
          </span>
          受付中 / モニター価格 20,000円
        </div>

        <h2 className="text-[24px] leading-[1.4] sm:text-3xl lg:text-5xl sm:leading-tight font-bold text-white tracking-tight">
          Googleマップを、
          <br />
          お客様に選ばれる
          <span className="relative inline-block">
            <span className="relative z-10 text-brand-orange">入口</span>
            <span
              className="absolute left-0 right-0 bottom-1 h-2 sm:h-3 bg-brand-orange/30 -z-0 rounded"
              aria-hidden="true"
            />
          </span>
          へ整えませんか？
        </h2>

        <div className="mt-6 sm:mt-8 max-w-2xl mx-auto space-y-3 text-[15px] leading-relaxed sm:text-base lg:text-lg text-white/90">
          <p>
            情報が古いまま、写真が少ないまま、予約導線が分かりにくいままでは、
            <br className="hidden sm:inline" />
            知らないうちに来店チャンスを逃しているかもしれません。
          </p>
          <p>
            UPDATOが、Googleマップ上の第一印象と行動導線を整えます。
          </p>
        </div>

        <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row gap-5 sm:gap-4 justify-center max-w-2xl mx-auto">
          <CTAWithCaption
            caption="まずは現在のGoogleマップ状態を無料で確認できます"
            light
          >
            <CTAButton
              text="まずは無料相談する"
              subtext="60秒で送信"
              href={FORM_URLS.consultation}
              variant="primary"
              size="xl"
              fullWidth
              pulse
            />
          </CTAWithCaption>
          <CTAWithCaption
            caption="内容に納得している方は、そのまま作業予約へ進めます"
            light
          >
            <CTAButton
              text="相談せずに予約する"
              subtext="内容が決まっている方向け"
              href={FORM_URLS.booking}
              variant="ghost-light"
              size="xl"
              fullWidth
            />
          </CTAWithCaption>
        </div>

        <div className="mt-6 sm:mt-7">
          <TrustBadges
            items={[
              "相談無料",
              "オーナー権限不要",
              "兵庫県内対応",
              "初回パック対応",
            ]}
            light
          />
        </div>

        <p className="mt-6 text-xs sm:text-sm text-white/70">
          ご相談・お申し込みは無料です。お気軽にお問い合わせください。
        </p>
      </div>
    </section>
  );
}
