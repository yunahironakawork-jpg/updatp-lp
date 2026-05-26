import Section, { SectionHeading } from "./shared/Section";
import Logo from "./shared/Logo";

const meaningItems = [
  { letter: "U", word: "UPDATE", desc: "情報を最新に整える" },
  { letter: "D", word: "DATA", desc: "数値・分析で改善を見える化" },
  { letter: "O", word: "OPTIMIZATION", desc: "顧客導線を最適化" },
];

export default function About() {
  return (
    <Section bgColor="white" id="about">
      <SectionHeading eyebrow="About UPDATO" title="お店の魅力を、選ばれる体験へ。" />

      <div className="max-w-3xl mx-auto">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-10">
          {meaningItems.map((item) => (
            <div
              key={item.letter}
              className="text-center p-5 sm:p-6 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 border border-brand-blue/10 rounded-2xl"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 mb-3 rounded-full bg-cyan-gradient text-white text-xl font-bold">
                {item.letter}
              </div>
              <div className="text-sm font-bold text-navy">{item.word}</div>
              <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="space-y-5 text-[15px] sm:text-base text-gray-700 leading-[1.85] sm:leading-relaxed text-center">
          <p>
            UPDATOは、
            <br className="sm:hidden" />
            UPDATE・DATA・OPTIMIZATIONを重ねた造語です。
          </p>
          <p>
            お店やサービスの情報をただ更新するのではなく、
            <br className="hidden sm:inline" />
            写真・口コミ・検索行動・顧客導線をもとに、
            <br className="hidden sm:inline" />
            魅力が届き、選ばれ、行動につながる状態へ整えていきます。
          </p>
          <p>
            Googleマップ改善を入口に、
            <br className="hidden sm:inline" />
            地域のお店とお客様のワクワクする出会いを増やしていくことを目指しています。
          </p>
        </div>
      </div>
    </Section>
  );
}
