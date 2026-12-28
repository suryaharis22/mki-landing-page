import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Reveal from "@/components/ui/Reveal";
import { company, heroHighlights, stats } from "@/data/site";

function PartnershipCard() {
  return (
    <div className="rounded-2xl border border-white/15 bg-navy/90 p-5 shadow-2xl shadow-black/40 sm:p-8">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <IconBox icon={ShieldCheck} variant="dark" size="sm" className="border border-brand/40" />
          <div>
            <p className="text-xs text-slate-400">Status Kemitraan</p>
            <p className="text-sm font-bold text-white">Telkomsel Certified Partner</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
          SLA Terjamin
        </span>
      </div>

      <ul className="mt-6 space-y-4">
        {heroHighlights.map((item) => (
          <li
            key={item.title}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-brand/50 hover:bg-white/10"
          >
            <div className="flex items-center gap-3">
              <IconBox icon={item.icon} variant="dark" size="sm" />
              <div>
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400">{item.description}</p>
              </div>
            </div>
            <span className={`shrink-0 font-mono text-xs ${item.badgeClass}`}>{item.badge}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate scroll-mt-20 overflow-hidden bg-navy pt-12 pb-20 sm:pt-16 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_100%_10%,rgb(225_26_34/0.25),transparent_32rem),radial-gradient(circle_at_0%_100%,rgb(30_64_175/0.3),transparent_30rem)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dots-dark" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-wide text-red-200 uppercase sm:text-sm">
              <span className="size-2.5 shrink-0 animate-dot rounded-full bg-brand" aria-hidden="true" />
              {company.partnerStatus}
            </p>
            <h1 className="mt-6 text-[2.625rem] leading-none font-extrabold tracking-tight text-white sm:text-6xl sm:leading-none">
              Enterprise{" "}
              <span className="bg-linear-to-r from-red-500 via-brand to-rose-400 bg-clip-text text-transparent">
                Connectivity
              </span>{" "}
              Solutions
            </h1>
            <p className="mt-6 max-w-2xl leading-7 text-slate-300 sm:text-lg">
              <em className="font-semibold text-white">&quot;{company.tagline}&quot;</em> —{" "}
              {company.description}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="#kontak">
                Konsultasi Solusi
                <ArrowRight
                  className="ml-1 size-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button href="#layanan" variant="glass">
                <Layers className="size-5 text-red-400" aria-hidden="true" />
                Lihat Layanan
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <PartnershipCard />
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="flex h-full flex-col-reverse justify-end rounded-2xl border border-white/10 bg-brand px-3 py-6 text-center shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-brand-dark">
                <dt className="mt-1 text-xs font-medium tracking-wide text-red-50 uppercase sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
