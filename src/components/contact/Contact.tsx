import { Mail, Phone, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ContactVisual } from "@/components/visuals/Visuals";
import Backdrop from "@/components/visuals/Backdrop";
import Reveal from "@/components/ui/Reveal";
import { personal } from "@/data/personal";

/** Direct contact details only: no form and no third-party services. */
export default function Contact() {
  const rows = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
    { icon: LinkedinIcon, label: "LinkedIn", value: "ashna-faisal", href: personal.linkedin },
    { icon: GithubIcon, label: "GitHub", value: "ashna24", href: personal.github },
  ];
  return (
    <section id="contact" className="relative py-28 md:py-36">
      <Backdrop className="opacity-50 md:opacity-70"><ContactVisual /></Backdrop>
      <div className="wrap relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Have an interesting problem to solve?
          </h2>
          <p className="mt-4 text-xl text-muted">Let&apos;s build something intelligent.</p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="glass group flex items-center gap-4 p-5 transition-transform hover:-translate-y-1"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ice/40 text-navy">
                <Icon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs tracking-[0.18em] text-muted uppercase">{label}</span>
                <span className="block truncate font-medium">{value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <a href={personal.cv} download className="btn btn-primary">
            <Download size={15} aria-hidden /> Download CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
