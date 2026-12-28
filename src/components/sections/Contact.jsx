import { Mail, MapPin, MessageCircle, MessageSquare, Phone, PhoneForwarded } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { company, whatsappLink } from "@/data/site";

function ContactCard({ icon, title, children }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:border-brand/40 hover:shadow-md">
      <IconBox icon={icon} />
      <div className="min-w-0">
        <h3 className="text-sm leading-6 font-semibold text-navy">{title}</h3>
        {children}
      </div>
    </div>
  );
}

const actionClass =
  "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-colors";

export default function Contact() {
  return (
    <section id="kontak" className="bg-white py-20 lg:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            align="left"
            icon={MessageSquare}
            badge="Hubungi Kami"
            title="Diskusikan Kebutuhan Jaringan Perusahaan Anda"
            description="Tim konsultan enterprise kami siap membantu merancang solusi konektivitas terbaik yang efisien dan sesuai kebutuhan bisnis Anda."
          />
          <div className="mt-8 space-y-4">
            <ContactCard icon={MapPin} title="Alamat Kantor">
              <address className="text-sm leading-6 not-italic">
                {company.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </ContactCard>
            <ContactCard icon={Phone} title="Telepon / WhatsApp">
              <p className="font-semibold text-navy">{company.phone}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={whatsappLink(company.whatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionClass} bg-emerald-700 hover:bg-emerald-800`}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Chat WhatsApp
                </a>
                <a
                  href={company.phoneLink}
                  className={`${actionClass} bg-slate-800 hover:bg-slate-700`}
                >
                  <PhoneForwarded className="size-4" aria-hidden="true" />
                  Telepon Langsung
                </a>
              </div>
            </ContactCard>
            <ContactCard icon={Mail} title="Email Resmi">
              <a
                href={`mailto:${company.email}`}
                className="font-semibold break-all text-brand hover:underline"
              >
                {company.email}
              </a>
            </ContactCard>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-10">
            <h3 className="text-2xl font-bold text-navy">Formulir Konsultasi Cepat</h3>
            <p className="mt-2 text-sm">
              Isi data di bawah ini, dan tim Account Executive Enterprise kami akan segera
              menghubungi Anda.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
