import Link from "next/link";

type Variant = "primary" | "secondary" | "outline" | "ghost-light";

interface CTAButtonProps {
  text: string;
  href: string;
  variant?: Variant;
  size?: "md" | "lg" | "xl";
  className?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  subtext?: string;
  pulse?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-orange-gradient text-white shadow-orange-glow hover:shadow-soft-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus:ring-brand-orange/40",
  secondary:
    "bg-gradient-to-r from-brand-blue to-navy text-white shadow-blue-glow hover:shadow-soft-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus:ring-brand-blue/40",
  outline:
    "bg-white text-navy border-2 border-navy/20 hover:border-brand-blue hover:text-brand-blue shadow-soft hover:shadow-soft-lg active:scale-[0.98] focus:ring-brand-blue/30",
  "ghost-light":
    "bg-white/10 backdrop-blur-sm text-white border-2 border-white/40 hover:bg-white/20 hover:border-white/70 active:scale-[0.98] focus:ring-white/40",
};

const sizeStyles = {
  md: "px-6 py-3 text-sm sm:text-base min-h-[48px]",
  lg: "px-7 py-4 text-base sm:text-lg min-h-[56px]",
  xl: "px-8 py-5 sm:py-6 text-base sm:text-lg lg:text-xl min-h-[60px] sm:min-h-[68px]",
};

export default function CTAButton({
  text,
  href,
  variant = "primary",
  size = "lg",
  className = "",
  fullWidth = false,
  icon,
  subtext,
  pulse = false,
}: CTAButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 font-bold rounded-full transition-all duration-200 focus:outline-none focus:ring-4 whitespace-nowrap tracking-wide";

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variantStyles[variant]} ${sizeStyles[size]} ${
        fullWidth ? "w-full" : ""
      } ${pulse ? "animate-pulse-glow" : ""} ${className}`}
    >
      {icon}
      <span className="flex flex-col items-center leading-tight">
        <span>{text}</span>
        {subtext && (
          <span className="text-[11px] sm:text-xs font-medium opacity-90 mt-1">
            {subtext}
          </span>
        )}
      </span>
      <svg
        className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M14 5l7 7m0 0l-7 7m7-7H3"
        />
      </svg>
    </Link>
  );
}

export const FORM_URLS = {
  consultation: "https://forms.gle/YmomYin2hmeDaxXJ6",
  booking: "https://forms.gle/aTEJUKdyESLhu84L9",
};

/**
 * CTAボタン + 直下の安心キャプション
 * 各CTAごとに「相談しやすい」「予約してもいい」と思える短文を添える
 */
export function CTAWithCaption({
  caption,
  light = false,
  children,
}: {
  caption: string;
  light?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 flex flex-col items-stretch gap-2.5 sm:gap-3">
      {children}
      <p
        className={`text-[13px] sm:text-sm text-center leading-[1.7] px-2 ${
          light ? "text-white/85" : "text-gray-700"
        }`}
      >
        {caption}
      </p>
    </div>
  );
}

/**
 * CTA直下に置く安心バッジ
 */
export function TrustBadges({
  items,
  light = false,
}: {
  items: string[];
  light?: boolean;
}) {
  return (
    <ul
      className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-[13px] sm:text-sm ${
        light ? "text-white/90" : "text-gray-700"
      }`}
    >
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-1.5">
          <svg
            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${
              light ? "text-brand-cyan" : "text-brand-blue"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span className="font-medium">{item}</span>
        </li>
      ))}
    </ul>
  );
}
