import Reveal from "./Reveal";

/** A short vertical explainer video with a heading, shown on a service page. */
export default function ExplainerVideo({
  id,
  eyebrow,
  title,
  text,
  src,
  poster,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  src: string;
  poster: string;
}) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-24">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.22em] text-[#60a5fa]">{eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{text}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 w-full max-w-[340px] overflow-hidden rounded-[2rem] border border-white/10 bg-panel shadow-2xl shadow-black/40">
            <video
              className="block aspect-[9/16] w-full bg-black object-cover"
              src={src}
              poster={poster}
              controls
              playsInline
              preload="none"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
