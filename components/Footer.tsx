import Link from "next/link";
import Logo from "./shared/Logo";
import { FORM_URLS } from "./shared/CTAButton";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <Logo light size="md" />
            <p className="mt-4 text-sm text-white/70 leading-relaxed">
              Googleマップ改善・MEO対策・店舗集客支援
            </p>
            <p className="mt-3 text-xs text-white/50 leading-relaxed">
              UPDATE × DATA × OPTIMIZATION
              <br />
              地域のお店とお客様のワクワクする出会いを増やします。
            </p>
          </div>

          <div className="md:text-right">
            <h3 className="text-sm font-bold text-white/90 mb-4">
              お問い合わせ
            </h3>
            <ul className="space-y-3 md:flex md:flex-col md:items-end">
              <li>
                <Link
                  href={FORM_URLS.consultation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-brand-cyan transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  無料相談
                </Link>
              </li>
              <li>
                <Link
                  href={FORM_URLS.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-brand-cyan transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                  予約フォーム
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            © 2026 UPDATO. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Googleマップ・MEO対策・店舗集客
          </p>
        </div>
      </div>
    </footer>
  );
}
