import { company } from "@/data/site";

export function LogoMark({ className = "size-11" }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect width="44" height="44" rx="9" className="fill-brand" />
      <path
        d="M14 29.5 20.5 17M22 29.5 28.5 17M30 24.5 32 29"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ inverted = false }) {
  return (
    <a href="#beranda" className="flex min-w-0 items-center gap-3">
      <LogoMark />
      <span className="min-w-0">
        <span
          className={`block font-extrabold tracking-tight ${
            inverted ? "text-lg leading-6 text-white" : "text-[15px] leading-6 text-navy sm:text-[17px]"
          }`}
        >
          {company.brand}
        </span>
        <span
          className={`flex items-center gap-1 text-[10px] leading-4 font-semibold sm:text-xs ${
            inverted ? "text-red-400" : "text-brand"
          }`}
        >
          {!inverted && (
            <span className="size-1.5 shrink-0 animate-dot rounded-full bg-brand" aria-hidden="true" />
          )}
          {company.partnerStatus}
        </span>
      </span>
    </a>
  );
}
