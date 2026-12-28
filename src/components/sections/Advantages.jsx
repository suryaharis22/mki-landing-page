import { Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { advantages } from "@/data/site";

export default function Advantages() {
  return (
    <section id="keunggulan" className="bg-navy bg-dots-dark py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            inverted
            icon={Sparkles}
            badge="Mengapa Memilih Kami"
            badgeTone="dark"
            title="8 Alasan Mengapa 200+ Korporasi Mempercayai Kami"
            description="Kombinasi kualitas infrastruktur resmi Telkomsel dengan layanan konsultasi dan dukungan teknis yang responsif."
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {advantages.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 4) * 70}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:bg-white/10">
                <IconBox icon={item.icon} className="group-hover:scale-110" />
                <h3 className="mt-4 text-lg leading-7 font-semibold text-white">{item.title}</h3>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
