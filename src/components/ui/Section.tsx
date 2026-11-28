import Reveal from "./Reveal";
import Backdrop from "@/components/visuals/Backdrop";

export default function Section({
  id,
  eyebrow,
  title,
  children,
  bg,
  pad = "py-24 md:py-32",
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  /** Optional 3D scene rendered as the section background. */
  bg?: React.ReactNode;
  /** Vertical padding classes. */
  pad?: string;
}) {
  return (
    <section id={id} className={`relative ${pad}`}>
      {bg && <Backdrop className="opacity-40 md:opacity-85">{bg}</Backdrop>}
      <div className="wrap relative z-10">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(1.9rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{title}</h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
