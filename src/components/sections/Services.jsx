import Image from "next/image";
import { ChevronRight, Cloud, Server } from "lucide-react";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/site";

function ServiceCard({ service }) {
  const { icon, image, title, description, note } = service;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">
      {image && (
        <div className="relative h-44 overflow-hidden bg-navy">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <IconBox icon={Cloud} className="absolute bottom-3 left-4" />
          <span className="absolute right-4 bottom-4 rounded-lg border border-white/20 bg-navy/90 px-2.5 py-1 text-[11px] font-semibold text-white">
            {image.caption}
          </span>
        </div>
      )}

      <div className="flex grow flex-col p-7">
        {icon && (
          <IconBox
            icon={icon}
            variant="soft"
            size="xl"
            className="mb-6 group-hover:bg-brand group-hover:text-white"
          />
        )}
        <h3 className="text-xl font-bold text-navy transition-colors group-hover:text-brand">
          {title}
        </h3>
        <p className="mt-3 mb-6">{description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold text-slate-500">{note}</span>
          <a
            href="#kontak"
            aria-label={`Tanya solusi ${title}`}
            className="inline-flex shrink-0 items-center gap-1.5 py-1 text-sm font-semibold text-brand hover:underline"
          >
            Tanya Solusi
            <ChevronRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section
      id="layanan"
      className="border-t border-slate-200 bg-slate-50 bg-dots-light py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            icon={Server}
            badge="Layanan Unggulan"
            badgeTone="tint"
            title="Solusi Konektivitas & Infrastruktur Terpadu"
            description="Dirancang khusus untuk menjamin kelancaran operasional, keamanan data, dan skalabilitas bisnis enterprise Anda."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 80}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
