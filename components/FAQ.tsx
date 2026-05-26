"use client";

import { useState } from "react";
import Section, { SectionHeading } from "./shared/Section";

const faqs = [
  {
    q: "Googleマップに詳しくなくても大丈夫ですか？",
    a: "はい、大丈夫です。必要な情報はヒアリングしながら整理します。店舗側では、確認と簡単な情報共有を中心にご協力いただきます。",
  },
  {
    q: "オーナー権限を渡す必要がありますか？",
    a: "基本的には、オーナー権限ではなく管理者権限の追加をお願いしています。店舗の削除や譲渡などはできない権限で、作業後は必要に応じて権限を返却します。",
  },
  {
    q: "必ず検索順位は上がりますか？",
    a: "順位や表示回数、来店数の増加を保証するものではありません。ただし、情報・写真・導線・口コミ対応などの土台を整えることで、初めて見るお客様に魅力が伝わりやすい状態を目指します。",
  },
  {
    q: "写真撮影もお願いできますか？",
    a: "はい、可能です。Googleマップ上で魅力が伝わりやすい写真カテゴリに沿って、外観・内観・商品・サービス・メニューなどをスマートフォンで10〜15枚程度撮影し、掲載写真の整理までサポートします。兵庫県内を基本対応エリアとしていますが、兵庫県外の店舗様については、撮影方法のご案内やオンラインでの写真選定サポートなど、内容に応じてご相談可能です。",
  },
  {
    q: "1回だけでも依頼できますか？",
    a: "はい、初回改善パックのみのご依頼も可能です。その後、必要に応じて投稿運用や口コミ対応、月額改善サポートをご提案できます。",
  },
  {
    q: "相談せずに予約しても大丈夫ですか？",
    a: "はい、可能です。すでに依頼したい内容が決まっている方は、予約フォームから直接お申し込みください。不安な点がある場合は、まず無料相談フォームをご利用ください。",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <Section bgColor="soft-gradient" id="faq">
      <SectionHeading eyebrow="FAQ" title="よくある質問" />

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 shadow-soft overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${idx}`}
                className="w-full flex items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-blue text-white font-bold text-sm">
                  Q
                </span>
                <span className="flex-1 text-[15px] sm:text-base font-bold text-navy leading-snug">
                  {item.q}
                </span>
                <svg
                  className={`flex-shrink-0 w-5 h-5 text-gray-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isOpen && (
                <div
                  id={`faq-panel-${idx}`}
                  className="px-5 sm:px-6 pb-5 sm:pb-6 animate-fade-in-up"
                >
                  <div className="flex items-start gap-3 sm:gap-4 pt-2 border-t border-gray-100">
                    <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 mt-2 rounded-full bg-brand-orange/15 text-brand-orange font-bold text-sm">
                      A
                    </span>
                    <p className="flex-1 mt-2 text-[15px] sm:text-base text-gray-700 leading-[1.85] sm:leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
