import Section, { SectionHeading } from "./shared/Section";

interface Issue {
  label: string;
  desc: string;
}

const issues: Issue[] = [
  { label: "営業時間が古いまま", desc: "営業時間や定休日が最新ではない" },
  { label: "情報の表記がバラバラ", desc: "店舗名・住所・電話番号がサイト・SNSとずれている" },
  { label: "写真で雰囲気が伝わらない", desc: "外観・内観・サービスの様子が見えない" },
  { label: "口コミに返信していない", desc: "返信がなく、放置されている印象を与えている" },
  { label: "予約導線が分かりにくい", desc: "どこから予約・問い合わせるか迷ってしまう" },
  { label: "投稿が止まっている", desc: "更新がなく、営業中か不安に見える" },
  { label: "競合に魅力で負ける", desc: "比較された瞬間、魅力が伝わりきっていない" },
];

export default function Issues() {
  return (
    <Section bgColor="white" id="issues" className="relative overflow-hidden">
      {/* Subtle deco */}
      <div
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-50/50 to-transparent -z-10"
        aria-hidden="true"
      />

      <SectionHeading
        eyebrow="Issues"
        title={
          <>
            そのGoogleマップ、
            <br className="sm:hidden" />
            来店チャンスを逃していませんか？
          </>
        }
      />

      <div className="max-w-3xl mx-auto space-y-4 text-[15px] leading-[1.85] sm:text-base sm:leading-relaxed text-gray-700 mb-10 sm:mb-14">
        <p>
          お客様は来店前に、Googleマップでお店を検索し、写真・口コミ・営業時間・場所・予約方法を見て比較します。
        </p>
        <p>
          そのとき、<span className="font-bold text-navy">情報が不足</span>していたり、<span className="font-bold text-navy">古いまま</span>だったり、<span className="font-bold text-navy">写真で雰囲気が伝わらなかった</span>りすると、実際には魅力のあるお店でも、候補から外れてしまう可能性があります。
        </p>
      </div>

      {/* Issues cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {issues.map((issue, idx) => (
          <div
            key={idx}
            className="group relative flex items-start gap-3 p-4 sm:p-5 bg-white border border-gray-200/80 rounded-2xl shadow-card hover:shadow-soft-lg hover:border-brand-orange/40 transition-all duration-200 hover:-translate-y-0.5"
          >
            <span
              className="flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-brand-orange/10 text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors"
              aria-hidden="true"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </span>
            <div className="flex-1 min-w-0 pt-0.5">
              <p className="text-[15px] sm:text-base font-bold text-navy leading-snug">
                {issue.label}
              </p>
              <p className="mt-1.5 text-[13px] sm:text-sm text-gray-600 leading-relaxed">
                {issue.desc}
              </p>
            </div>
          </div>
        ))}

        {/* 7枚目のあとに「あなたのお店は？」CTA風カード */}
        <div className="hidden lg:flex relative items-center justify-center p-5 rounded-2xl bg-gradient-to-br from-brand-blue/95 to-brand-cyan/90 text-white shadow-soft-lg">
          <div className="text-center">
            <div className="text-xs font-bold tracking-widest opacity-90 mb-1">
              CHECK NOW
            </div>
            <p className="text-base font-bold leading-snug">
              あなたのお店は
              <br />
              いくつ当てはまりますか？
            </p>
          </div>
        </div>
      </div>

      {/* Mobile版 当てはまりカード */}
      <div className="lg:hidden mt-4 p-5 rounded-2xl bg-gradient-to-br from-brand-blue/95 to-brand-cyan/90 text-white shadow-soft-lg text-center">
        <div className="text-xs font-bold tracking-widest opacity-90 mb-1">
          CHECK NOW
        </div>
        <p className="text-base sm:text-lg font-bold leading-snug">
          あなたのお店は、
          <br className="sm:hidden" />
          いくつ当てはまりますか？
        </p>
      </div>

      {/* Closing */}
      <div className="mt-10 sm:mt-14 max-w-3xl mx-auto p-6 sm:p-8 bg-soft-gradient border border-brand-blue/10 rounded-2xl text-center relative overflow-hidden">
        <div
          className="absolute inset-0 bg-dots opacity-40 -z-0"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="text-[16px] sm:text-lg text-navy font-bold leading-relaxed">
            Googleマップは、ただ場所を表示するものではありません。
          </p>
          <p className="mt-3 text-[15px] sm:text-base text-gray-700 leading-relaxed">
            今は、来店前に「このお店に行くかどうか」を
            <br className="hidden sm:inline" />
            判断する <span className="font-bold text-brand-blue">大切な比較画面</span> です。
          </p>
        </div>
      </div>
    </Section>
  );
}
