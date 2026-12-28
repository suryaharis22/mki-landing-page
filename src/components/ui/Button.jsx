const variants = {
  primary: "bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark",
  glass: "border border-white/20 bg-white/10 text-white hover:border-white/40 hover:bg-white/15",
};

const sizes = {
  sm: "rounded-xl px-5 py-2.5 text-sm",
  lg: "rounded-xl px-7 py-4 text-base",
};

export default function Button({
  href,
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...props
}) {
  const Component = href ? "a" : "button";

  return (
    <Component
      href={href}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 font-semibold transition duration-200 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
