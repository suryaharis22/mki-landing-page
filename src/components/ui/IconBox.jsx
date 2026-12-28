const variants = {
  solid: "bg-brand text-white shadow-sm",
  soft: "bg-red-50 text-brand",
  tint: "bg-red-100 text-brand",
  white: "bg-white text-brand",
  dark: "bg-brand/20 text-brand",
};

const sizes = {
  sm: "size-10 rounded-lg [&>svg]:size-5",
  md: "size-11 rounded-xl [&>svg]:size-5.5",
  lg: "size-12 rounded-xl [&>svg]:size-6",
  xl: "size-14 rounded-2xl [&>svg]:size-7",
};

export default function IconBox({ icon: Icon, variant = "solid", size = "md", className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center transition duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <Icon aria-hidden="true" />
    </span>
  );
}
