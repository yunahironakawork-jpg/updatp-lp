import Section, { SectionHeading } from "./shared/Section";

const steps = [
  {
    num: "01",
    title: "Googleビジネスプロフィールの管理権限を追加",
    body:
      "オーナー権限はそのままで、投稿や情報編集ができる管理者権限を追加いただきます。作業完了後、必要に応じて権限を返却します。",
  },
  {
    num: "02",
    title: "基本情報をヒアリング",
    body:
      "店舗の強み、人気メニュー、ターゲット、営業時間、予約方法、現在の課題などを確認します。",
  },
  {
    num: "03",
    title: "情報の整理・改善",
    body:
      "写真、説明文、カテゴリ、投稿、予約導線、口コミ返信テンプレートなどを整えます。",
  },
  {
    num: "04",
    title: "改善内容のご報告・1ヶ月後の確認",
    body:
      "改善前後の変化をスクリーンショットや数値で共有します。必要に応じて、次の運用改善もご提案します。",
  },
];

export default function Process() {
  return (
    <Section bgColor="gray" id="process">
      <SectionHeading
        eyebrow="Process"
        title={
          <>
            店舗側の手間は最小限。
            <br className="sm:hidden" />
            <span className="text-brand-blue">確認中心</span>で進められます。
          </>
        }
      />

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical line */}
        <div
          className="absolute left-6 sm:left-8 top-2 bottom-2 w-px bg-gradient-to-b from-brand-blue via-brand-cyan to-brand-orange/40"
          aria-hidden="true"
        />

        <ol className="space-y-8 sm:space-y-10">
          {steps.map((step, idx) => (
            <li key={step.num} className="relative pl-16 sm:pl-20">
              {/* Step circle */}
              <div className="absolute left-0 top-0 flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white border-4 border-brand-blue shadow-soft text-brand-blue font-bold text-sm sm:text-base">
                {step.num}
              </div>

              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-brand-blue/10 shadow-card">
                <div className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-brand-orange mb-2">
                  STEP {idx + 1}
                </div>
                <h3 className="text-[17px] sm:text-lg font-bold text-navy leading-snug mb-3">
                  {step.title}
                </h3>
                <p className="text-[15.5px] sm:text-base text-gray-700 leading-[1.9] sm:leading-relaxed">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
