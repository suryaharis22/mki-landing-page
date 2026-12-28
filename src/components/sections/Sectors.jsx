import { BriefcaseBusiness } from "lucide-react";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { company, sectors } from "@/data/site";

export default function Sectors() {
  return (
    <section id="sektor" className="bg-white py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            icon={BriefcaseBusiness}
            badge="Sektor Pelanggan"
            title="Melayani Berbagai Sektor Industri Strategis"
            description={`${company.name} dipercaya oleh berbagai institusi pemerintahan dan perusahaan lintas sektor di seluruh Indonesia:`}
          />
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:mt-14 lg:grid-cols-5">
          {sectors.map((sector, index) => (
            <Reveal as="li" key={sector.title} delay={(index % 5) * 60}>
              <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-lg">
                <IconBox
                  icon={sector.icon}
                  variant="white"
                  size="lg"
                  className="group-hover:bg-brand group-hover:text-white"
                />
                <span className="text-sm font-semibold text-slate-800">{sector.title}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
