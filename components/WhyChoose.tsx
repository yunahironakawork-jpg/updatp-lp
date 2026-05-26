import Section, { SectionHeading } from "./shared/Section";

const safetyPoints = [
  {
    title: "小規模店舗の方も安心",
    desc: "個人店・小規模サービス業の方を中心に、無理のない流れでご案内します。",
  },
  {
    title: "専門用語を使わずに説明",
    desc: "MEO・NAP・カテゴリなど、難しい言葉はやさしく言い換えてお伝えします。",
  },
  {
    title: "Googleマップ改善に絞って支援",
    desc: "他の領域は広げず、Googleマップ周りの改善に集中して取り組みます。",
  },
  {
    title: "確認しながら進められる",
    desc: "勝手に作業せず、内容や方向性をすり合わせながら一緒に進めます。",
  },
];

const reasons = [
  {
    title: "店舗側の手間を最小限にできる",
    body:
      "ヒアリングと確認を中心に、情報整理・文章作成・投稿作成・改善作業はこちらで進めます。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "勘ではなく、データやツールを活用して改善する",
    body:
      "NAP、カテゴリ、写真、口コミ、導線などを確認し、改善すべきポイントを整理します。感覚だけでなく、Googleビジネスプロフィールの管理画面や、MEO分析ツールなどを活用しながら、改善を進めます。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6m-6 0H7a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2" />
      </svg>
    ),
  },
  {
    title: "改善後の変化を見える化する",
    body:
      "作業前後のスクリーンショットや数値を記録し、何が変わったのかを分かりやすく共有します。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: "初回で終わらず、次の運用につなげる",
    body:
      "初回改善後も、投稿・写真追加・口コミ対応・月額運用など、次の改善につなげられる土台をつくります。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
];

export default function WhyChoose() {
  return (
    <Section bgColor="soft-gradient" id="why">
      <SectionHeading
        eyebrow="Why UPDATO"
        title={
          <>
            作業代行で終わらず、
            <br className="sm:hidden" />
            <span className="text-brand-blue">
              &ldquo;なぜ選ばれるか&rdquo;
            </span>
            まで考えます。
          </>
        }
      />

      <div className="max-w-3xl mx-auto text-[15px] sm:text-base text-gray-700 leading-[1.85] sm:leading-relaxed mb-8 sm:mb-10 text-center">
        <p>
          UPDATOは、ただGoogleマップの情報を入力するだけではありません。現場の声、店舗の強み、写真、口コミ、検索される言葉、予約までの導線を見ながら、どうすれば魅力が届き、選ばれ、行動につながるかを考えて改善します。
        </p>
      </div>

      {/* 安心して相談できる4つのポイント */}
      <div className="max-w-4xl mx-auto mb-10 sm:mb-14">
        <div className="relative bg-white rounded-2xl p-5 sm:p-7 shadow-card border border-brand-blue/15 overflow-hidden">
          <div
            className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-b-full"
            aria-hidden="true"
          />
          <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            <p className="text-[15px] sm:text-base font-bold text-navy">
              店舗オーナーさまが安心して相談できる4つのポイント
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {safetyPoints.map((p) => (
              <li
                key={p.title}
                className="flex items-start gap-3 p-3 sm:p-4 bg-gradient-to-br from-blue-50/60 to-white rounded-xl border border-brand-blue/10"
              >
                <span
                  className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 mt-0.5 rounded-full bg-cyan-gradient text-white"
                  aria-hidden="true"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] sm:text-base font-bold text-navy leading-snug">
                    {p.title}
                  </p>
                  <p className="mt-1 text-[13px] sm:text-sm text-gray-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {reasons.map((r, idx) => (
          <article
            key={idx}
            className="group relative p-6 sm:p-8 bg-white border border-gray-200/80 rounded-2xl shadow-card hover:shadow-soft-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            {/* 装飾円 */}
            <div
              className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br from-brand-blue/8 to-brand-cyan/5 group-hover:scale-125 transition-transform duration-500"
              aria-hidden="true"
            />
            <div className="relative flex items-start gap-4">
              <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-blue/10 to-brand-cyan/15 text-brand-blue group-hover:from-brand-blue group-hover:to-brand-cyan group-hover:text-white transition-all">
                {r.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-brand-orange tracking-[0.18em] mb-1">
                  <span className="inline-block w-3 h-px bg-brand-orange" aria-hidden="true" />
                  REASON 0{idx + 1}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-navy leading-snug">
                  {r.title}
                </h3>
              </div>
            </div>
            <p className="relative mt-4 text-[15px] sm:text-base text-gray-700 leading-[1.85] sm:leading-relaxed">
              {r.body}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
