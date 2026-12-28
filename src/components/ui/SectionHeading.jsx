const badgeTones = {
  light: "bg-red-50 text-brand",
  tint: "bg-red-100 text-brand",
  dark: "border border-brand/40 bg-brand/20 text-red-300",
};

export default function SectionHeading({
  icon: Icon,
  badge,
  badgeTone = "light",
  title,
  description,
  align = "center",
  inverted = false,
  className = "",
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : ""} ${className}`}>
      <p
        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase ${badgeTones[badgeTone]}`}
      >
        <Icon className="size-4" aria-hidden="true" />
        {badge}
      </p>
      <h2
        className={`mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight max-sm:text-balance sm:text-4xl sm:leading-[1.1] ${
          inverted ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 leading-7 text-pretty ${align === "center" ? "sm:text-lg" : ""} ${
            inverted ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
