import { Award, CircleCheck, FileText } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { company, profile } from "@/data/site";

export default function Profile() {
  return (
    <section id="profil" className="border-y border-slate-200 bg-slate-50 py-20">
      <Container>
        <Reveal>
          <SectionHeading
            icon={FileText}
            badge="Profil Perusahaan"
            badgeTone="tint"
            title="Identitas & Legalitas Operasional"
            description={`Ringkasan profil resmi ${company.name} sebagai mitra korporat terpercaya Anda.`}
          />
        </Reveal>
        <Reveal className="mx-auto mt-12 max-w-[60rem]">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-navy px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white">
                  MKI
                </span>
                <h3 className="text-lg font-bold text-white">{company.name}</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                <CircleCheck className="size-3.5" aria-hidden="true" />
                Telkomsel Certified Partner
              </span>
            </div>
            <dl className="divide-y divide-slate-200">
              {profile.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 px-6 py-4 transition-colors hover:bg-slate-50 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-sm leading-6 font-medium text-slate-500">{row.label}</dt>
                  <dd
                    className={`flex items-center gap-2 font-semibold sm:col-span-2 ${
                      row.highlight ? "text-brand" : "text-navy"
                    }`}
                  >
                    {row.certified && <Award className="size-4 text-brand" aria-hidden="true" />}
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
