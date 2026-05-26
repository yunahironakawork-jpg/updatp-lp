import Section, { SectionHeading } from "./shared/Section";

const points = [
  "初めて見る人が安心できるか",
  "競合と比べたときに魅力が伝わるか",
  "見たあとに電話・予約・来店につながるか",
];

export default function ServiceOverview() {
  return (
    <Section bgColor="soft-gradient" id="overview">
      <SectionHeading
        eyebrow="Service Overview"
        title={
          <>
            来店前の不安を減らし、選ばれる理由を整える。
            <br className="hidden sm:inline" />
            <span className="text-brand-blue">Googleマップ初回改善パック</span>
          </>
        }
      />

      <div className="max-w-3xl mx-auto space-y-6 text-[15px] sm:text-base text-gray-700 leading-[1.85] sm:leading-relaxed">
        <p>
          Googleマップ初回改善パックは、Googleビジネスプロフィールの基本情報・写真・説明文・投稿・口コミ対応・予約導線をまとめて整えるサービスです。
        </p>
        <p>ただ情報を入力するだけではなく、</p>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
          {points.map((p, i) => (
            <li
              key={i}
              className="relative flex items-start gap-3 p-4 sm:p-5 bg-white border border-brand-blue/15 rounded-2xl shadow-card hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
            >
              <span
                className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 mt-0.5 rounded-full bg-cyan-gradient text-white shadow-blue-glow"
                aria-hidden="true"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm sm:text-[15px] font-bold text-navy leading-snug">
                {p}
              </span>
            </li>
          ))}
        </ul>

        <p>を意識して改善します。</p>
        <p>
          このパックでは、Googleマップを「ただ表示されている状態」から、
          <br className="hidden sm:inline" />
          初めて見る人が安心して問い合わせしやすい状態へ整えます。
        </p>
      </div>
    </Section>
  );
}
