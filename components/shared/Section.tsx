interface SectionProps {
  id?: string;
  bgColor?: "white" | "gray" | "soft-gradient" | "navy" | "dots";
  className?: string;
  children: React.ReactNode;
}

const bgMap: Record<NonNullable<SectionProps["bgColor"]>, string> = {
  white: "bg-white",
  gray: "bg-gradient-to-b from-blue-50/40 via-white to-blue-50/30",
  "soft-gradient": "bg-soft-gradient-strong",
  navy: "bg-navy text-white",
  dots: "bg-white",
};

export default function Section({
  id,
  bgColor = "white",
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-14 sm:py-20 lg:py-24 ${bgMap[bgColor]} ${className}`}
    >
      {bgColor === "dots" && (
        <div
          className="absolute inset-0 bg-dots opacity-50 mask-fade-y pointer-events-none"
          aria-hidden="true"
        />
      )}
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  center?: boolean;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`${center ? "text-center mx-auto" : ""} max-w-3xl ${
        center ? "mb-10 sm:mb-14" : "mb-10"
      }`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase ${
            light
              ? "bg-white/10 text-brand-cyan border border-brand-cyan/30"
              : "bg-brand-blue/10 text-brand-blue border border-brand-blue/15"
          }`}
        >
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              light ? "bg-brand-cyan" : "bg-brand-blue"
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`text-[22px] leading-[1.4] sm:text-3xl sm:leading-[1.35] lg:text-4xl lg:leading-tight font-bold tracking-tight ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg leading-relaxed ${
            light ? "text-white/85" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
