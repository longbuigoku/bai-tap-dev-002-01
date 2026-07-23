import { useEffect, useState } from "react";
import { ArrowRight, PlayCircle } from "lucide-react";

const DEFAULT_PLAYER = {
  firstName: "MIKEL",
  lastName: "MERINO",
  position: "Midfielder",
  number: 23,
  club: "Arsenal",
  tagline:
    "Reads the last ten yards of a pitch better than anyone reads the first ninety.",
  photoUrl: "https://assets.arsenal.com/prod/images/square_1000_1000/7a4cb0eddeec-23-mikel-merino.png",
  stats: [
    { label: "Goals", value: 128 },
    { label: "Assists", value: 64 },
    { label: "Appearances", value: 210 },
    { label: "Win rate", value: 74, suffix: "%" },
  ],
};

const STAT_DELAY_CLASSES = ["delay-150", "delay-300", "delay-500", "delay-700"];

function StatCounter({ value, suffix = "", label, start, delayClass }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf;
    let startTime;
    const duration = 1400;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <div
      className={`flex flex-col px-0 sm:px-7 sm:first:pl-0 transition-all duration-500 ease-out motion-reduce:!opacity-100 motion-reduce:!translate-y-0 ${delayClass} ${start ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
    >
      <dd className="order-1 font-mono text-2xl font-semibold text-neutral-900 sm:text-3xl md:text-4xl">
        {display}
        {suffix}
      </dd>
      <dt className="order-2 mt-1.5 text-xs uppercase tracking-wider text-neutral-600">
        {label}
      </dt>
    </div>
  );
}

export default function HeroFootballPlayer({ player = DEFAULT_PLAYER }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const fadeUp =
    "transition-all duration-700 ease-out motion-reduce:!opacity-100 motion-reduce:!translate-y-0";

  return (
    <section
      aria-labelledby="hfp-player-name"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-white px-6 py-16 sm:px-10 md:px-14 lg:px-20"
    >
      {/* ambient floodlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_85%_0%,rgba(226,6,19,0.10),transparent_60%),radial-gradient(ellipse_60%_50%_at_0%_100%,rgba(16,185,129,0.12),transparent_60%)]"
      />

      {/* floodlight sweep */}
      <div
        aria-hidden="true"
        className="animate-sweep pointer-events-none absolute -top-1/4 left-[-30%] h-[140%] w-[55%] bg-[linear-gradient(100deg,transparent_0%,rgba(245,243,238,0.05)_45%,rgba(226,6,19,0.08)_50%,rgba(245,243,238,0.05)_55%,transparent_100%)]"
      />

      {/* ghost jersey number */}
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-sans text-[42vw] font-black italic leading-none tracking-tighter text-neutral-900/5 sm:text-[32vw] lg:text-[26vw]"
      >
        {player.number}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* text column */}
        <div className="order-2 max-w-xl lg:order-1">
          <p
            className={`${fadeUp} flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#e20613] before:inline-block before:h-px before:w-5 before:bg-[#e20613] before:content-[''] ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
              }`}
          >
            {player.position} &middot; No. {player.number} &middot; {player.club}
          </p>

          <h1
            id="hfp-player-name"
            className="mt-3 text-[15vw] font-black uppercase leading-[0.92] tracking-tight text-neutral-900 sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span
              className={`block ${fadeUp} ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              {player.firstName}
            </span>
            <span
              className={`block text-[#e20613] ${fadeUp} delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              {player.lastName}
            </span>
          </h1>

          <p
            className={`${fadeUp} delay-300 mt-5 text-base leading-relaxed text-neutral-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
              }`}
          >
            {player.tagline}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 sm:flex sm:flex-wrap sm:gap-0 sm:divide-x sm:divide-neutral-900/10">
            {player.stats.map((s, i) => (
              <StatCounter
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
                start={mounted}
                delayClass={STAT_DELAY_CLASSES[i % STAT_DELAY_CLASSES.length]}
              />
            ))}
          </dl>

          <div
            className={`${fadeUp} delay-500 mt-11 flex flex-wrap gap-3.5 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
              }`}
          >
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#e20613] px-6 py-3.5 text-sm font-semibold text-neutral-50 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#c10510]"
            >
              View full profile
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 px-6 py-3.5 text-sm font-semibold text-neutral-900 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-neutral-900/30"
            >
              <PlayCircle size={16} aria-hidden="true" />
              Watch highlights
            </button>
          </div>
        </div>

        {/* photo column */}
        <div
          className={`order-1 lg:order-2 ${fadeUp} delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
        >
          <img
            src={player.photoUrl}
            alt={`${player.firstName} ${player.lastName}, ${player.position} for ${player.club}, in match action`}
            width={640}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-2xl object-cover shadow-2xl shadow-black/40 sm:max-w-md"
          />
        </div>
      </div>
    </section>
  );
}