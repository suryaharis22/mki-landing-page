import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { company, footerNavigation } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-400">
      <Container className="py-12 lg:pt-14">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
          <Logo inverted />
          <div className="md:text-right">
            <p className="text-lg font-medium text-slate-200 italic">&quot;{company.tagline}&quot;</p>
            <address className="mt-1.5 text-xs leading-5 not-italic">{company.addressInline}</address>
          </div>
        </div>
        <div className="flex flex-col gap-5 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>{company.copyright}</p>
          <nav aria-label="Navigasi footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
