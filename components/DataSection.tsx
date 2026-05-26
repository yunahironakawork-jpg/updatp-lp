import Section, { SectionHeading } from "./shared/Section";

const dataCards = [
  {
    num: "01",
    title: "信頼感",
    body:
      "完全なビジネスプロフィールは、信頼できると考えられる可能性が高まるとされています。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "経路検索",
    body:
      "写真や情報が整っている店舗は、Googleマップ上で経路検索や問い合わせにつながりやすくなります。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "行動導線",
    body:
      "予約・電話・Webサイトへの導線が分かりやすいほど、お客様が迷わず行動しやすくなります。",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function DataSection() {
  return (
    <Section bgColor="navy" id="data" className="overflow-hidden">
      {/* Decorative grid + dots */}
      <div
        className="absolute inset-0 bg-dots-light opacity-40 mask-fade-y pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 -right-32 w-96 h-96 bg-brand-cyan/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-blue/30 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <SectionHeading
        eyebrow="Why MEO matters"
        title={
          <>
            Googleマップ上の情報は、
            <br className="sm:hidden" />
            信頼感と行動に影響します。
          </>
        }
        light
      />

      <p className="max-w-3xl mx-auto text-center text-[15px] leading-[1.85] sm:text-base sm:leading-relaxed text-white/85 mb-10 sm:mb-14">
        Googleビジネスプロフィールでは、店名・住所・電話番号などの基本情報、写真、説明文、サービス内容、口コミ、予約導線などが見られています。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {dataCards.map((card) => (
          <div
            key={card.num}
            className="group relative p-6 sm:p-8 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl hover:bg-white/[0.1] hover:border-brand-cyan/40 transition-all duration-300 hover:-translate-y-1"
          >
            <span className="absolute top-4 right-5 text-3xl sm:text-4xl font-bold text-white/[0.12] tracking-tighter">
              {card.num}
            </span>
            <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-cyan-gradient text-white shadow-blue-glow">
              {card.icon}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {card.title}
            </h3>
            <p className="text-[15px] leading-[1.9] sm:text-base sm:leading-relaxed text-white/85">
              {card.body}
            </p>
            <div
              className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      <p className="mt-10 text-[13px] sm:text-sm text-white/65 text-center leading-relaxed max-w-3xl mx-auto">
        ※上記は一般的な傾向であり、個別の成果を保証するものではありません。店舗状況・競合状況・運用状況により結果は異なります。
      </p>
    </Section>
  );
}
