import { Award, Building2, Check, Eye, Target } from "lucide-react";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { company, missions, vision } from "@/data/site";

function Strong({ children }) {
  return <strong className="font-semibold text-navy">{children}</strong>;
}

export default function About() {
  return (
    <section id="tentang" className="bg-white py-20 lg:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            align="left"
            icon={Building2}
            badge="Tentang Kami"
            title="Mitra Strategis Transformasi Konektivitas Enterprise di Indonesia"
          />
          <div className="mt-6 space-y-4 leading-relaxed">
            <p>
              <Strong>{company.name}</Strong> adalah perusahaan teknologi informasi yang berdiri
              sejak tahun <Strong>2017</Strong>, bergerak di bidang solusi konektivitas enterprise.
              Sebagai mitra resmi (
              <em className="font-medium text-brand not-italic">authorized partner</em>){" "}
              <Strong>Telkomsel</Strong>, kami hadir untuk memberikan layanan dan solusi connectivity
              terbaik bagi pelaku bisnis korporasi, institusi pemerintah, dan organisasi skala besar
              di Indonesia.
            </p>
            <p>
              Dengan pengalaman lebih dari <Strong>7 tahun</Strong> dan kepercayaan lebih dari{" "}
              <Strong>200 pelanggan korporat</Strong>, kami terus berkomitmen menghadirkan
              infrastruktur jaringan yang andal, inovatif, dan sesuai dengan kebutuhan bisnis modern.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <IconBox icon={Award} size="lg" />
            <div>
              <h3 className="font-semibold text-navy">Standar Kualitas Telkomsel Enterprise</h3>
              <p className="mt-0.5 text-sm">
                Dukungan infrastruktur jaringan terluas dan terandal di seluruh wilayah Indonesia.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal>
            <article className="relative overflow-hidden rounded-2xl bg-navy p-7 shadow-xl shadow-navy/20 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute -top-32 -right-32 size-64 rounded-full bg-brand/20"
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <IconBox icon={Eye} size="sm" />
                  <h3 className="text-xl font-bold text-white">Visi Perusahaan</h3>
                </div>
                <p className="mt-4 leading-relaxed font-medium text-slate-200">
                  &quot;{vision}&quot;
                </p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <IconBox icon={Target} variant="tint" size="sm" />
                <h3 className="text-xl font-bold text-navy">Misi Perusahaan</h3>
              </div>
              <ul className="mt-5 space-y-3.5">
                {missions.map((mission) => (
                  <li key={mission} className="flex gap-3 text-slate-700">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {mission}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
