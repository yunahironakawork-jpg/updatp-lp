import Section, { SectionHeading } from "./shared/Section";

interface Feature {
  num: string;
  title: string;
  body: React.ReactNode;
  warning: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    num: "01",
    title: "土台を整える",
    body: (
      <p>
        店名・住所・電話番号・営業時間・WebサイトURL・予約URL・カテゴリを確認し、正確で分かりやすい情報に整えます。
      </p>
    ),
    warning:
      "情報が古い、住所や電話番号の表記がずれている、営業時間が分かりにくい。それだけで、お客様は「今やっているのかな」「電話しても大丈夫かな」と不安になり、別のお店を選ぶ可能性があります。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h8M8 14h5" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "見た目を整える",
    body: (
      <>
        <p>
          Googleマップ上で第一印象を左右する写真を整理します。外観・内観・商品・サービス・メニュー・スタッフ・利用シーンなど、写真として掲載すると効果的なカテゴリに沿って、スマートフォンで10〜15枚程度の撮影を行い、初めて見る人に安心感と魅力が伝わる状態をつくります。
        </p>
        <p className="mt-3 text-[13px] sm:text-sm text-gray-500 leading-relaxed">
          ※写真撮影は兵庫県内を基本対応エリアとしています。兵庫県外の店舗様は、撮影方法のご案内やオンラインでの写真選定サポートなど、内容に応じてご相談ください。
        </p>
      </>
    ),
    warning:
      "写真が暗い、少ない、古い状態だと、実際のお店の良さが伝わりません。特に初めてのお客様は、写真から雰囲気・清潔感・入りやすさ・サービスの内容を判断します。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "行動導線を整える",
    body: (
      <p>
        電話、Web予約、LINE、問い合わせなどの導線を確認し、見た人が迷わず行動できる状態にします。
      </p>
    ),
    warning:
      "「行ってみたい」「予約したい」と思っても、どこから連絡すればいいか分からなければ、その場で離脱されてしまいます。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "信頼感を整える",
    body: (
      <p>
        口コミ返信テンプレートや初回投稿を整え、放置されていない・丁寧に運営されている印象をつくります。
      </p>
    ),
    warning:
      "口コミに返信がない、投稿が止まっている、情報が古い。こうした小さな違和感が積み重なると、初めて見る人は「ここ大丈夫かな」と感じてしまいます。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "変化を見える化する",
    body: (
      <p>
        改善前後の画面や数値を記録し、1ヶ月後に表示回数・通話・経路検索などの変化を確認します。
      </p>
    ),
    warning:
      "何となく情報を変えても、何が良くなったのか分かりません。改善前後を記録することで、次に何を伸ばすべきか判断しやすくなります。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function ServiceFeatures() {
  return (
    <Section bgColor="dots" id="service">
      <SectionHeading
        eyebrow="Service Features"
        title={
          <>
            検索順位だけでなく、
            <br />
            <span className="bg-gradient-to-r from-brand-blue to-brand-cyan bg-clip-text text-transparent">
              &ldquo;比較された瞬間に選ばれる状態&rdquo;
            </span>
            を整えます。
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {features.map((f, idx) => {
          // Last item spans full width on md when odd
          const isLastSingle = idx === features.length - 1 && features.length % 2 === 1;
          return (
            <article
              key={f.num}
              className={`group relative p-6 sm:p-8 bg-white border border-gray-200/80 rounded-2xl shadow-card hover:shadow-soft-xl hover:-translate-y-1 transition-all duration-300 ${
                isLastSingle ? "md:col-span-2 md:max-w-2xl md:mx-auto md:w-full" : ""
              }`}
            >
              {/* 上端アクセントバー */}
              <div
                className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-blue rounded-b-full opacity-70 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-cyan-gradient text-white shadow-blue-glow group-hover:scale-105 transition-transform">
                  {f.icon}
                </div>
                <div className="flex-1">
                  <div className="text-[10px] sm:text-xs font-bold text-brand-blue tracking-[0.18em]">
                    STEP {f.num}
                  </div>
                  <h3 className="text-base sm:text-xl font-bold text-navy mt-1 leading-snug">
                    {f.title}
                  </h3>
                </div>
              </div>

              <div className="text-[15px] sm:text-base text-gray-700 leading-[1.85] sm:leading-relaxed">
                {f.body}
              </div>

              <div className="mt-5 pt-5 border-t border-dashed border-gray-200">
                <div className="flex items-start gap-2">
                  <span
                    className="inline-flex items-center justify-center flex-shrink-0 px-2 py-0.5 mt-0.5 text-[11px] sm:text-xs font-bold text-brand-orange bg-brand-orange/10 rounded-md whitespace-nowrap"
                    aria-hidden="true"
                  >
                    放置すると
                  </span>
                  <p className="text-[13px] sm:text-sm text-gray-600 leading-[1.85]">
                    {f.warning}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
