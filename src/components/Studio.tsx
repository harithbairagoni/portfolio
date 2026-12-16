import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useInView,
} from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  RotateCw,
  LockKeyhole,
  X,
} from "lucide-react";
import LandComparison from "./LandComparison";
import portfolio from "../../portfolio.json";

const projects = [
  {
    name: "LandSafe",
    role: "Co-founder",
    category: "Property verification",
    copy: "A deed and a field survey disagree. Switch between the two boundaries to see what we flag for review.",
    link: "#landsafe",
    action: "See the process",
  },
  {
    name: "ColdConnect",
    role: "Solo builder",
    category: "Networking",
    copy: "I kept losing the thread after introductions. Now I plan what to ask and when to follow up, all in one place.",
  },
  {
    name: "TidyRow",
    role: "Solo builder",
    category: "Data tools",
    copy: "A sales sheet arrives with duplicate leads and inconsistent entries. Try cleaning the sample before it goes into a CRM.",
  },
  {
    name: "STATS",
    role: "Developer",
    category: "macOS utility",
    copy: "I wanted to see what was slowing down my Mac without leaving my work. STATS puts the answer in the menu bar.",
    link: "https://stats-for-mac.vercel.app",
    action: "Visit STATS",
  },
];

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <time className="studio-clock" aria-label="Time in India">
      {time.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
      })}
      <small>IST</small>
    </time>
  );
}

function Pass() {
  const [back, setBack] = useState(false);
  return (
    <div className="pass-hang">
      <div className="pass-turn" data-back={back}>
        <button
          type="button"
          className="pass-face"
          aria-label="Flip operator pass for contact and résumé"
          onClick={() => setBack(true)}
          inert={back}
        >
          <b>
            OPERATOR
            <br />
            PASS
          </b>
          <RotateCw size={15} />
          <strong>CO-FOUNDER &amp; OPERATOR</strong>
          <img src="/photos/harith-cutout.webp" alt="" />
          <span>Harith Bairagoni</span>
          <small>Mechanical Engineering</small>
          <small>Strategy, Products &amp; Execution</small>
          <i>ALL AREAS</i>
        </button>
        <div className="pass-face pass-back" inert={!back}>
          <button onClick={() => setBack(false)} aria-label="Flip pass back">
            <RotateCw size={18} />
          </button>
          <b>
            LET’S
            <br />
            TALK
          </b>
          <a href={"mailto:" + portfolio.contact.email}>Email Harith ↗</a>
          <a href="/resume.html">View résumé ↗</a>
          <a href="/resume/harith-focos-ats.pdf" download>
            Download PDF ↓
          </a>
        </div>
      </div>
    </div>
  );
}

function StatsFilm({ active }: { active: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (active && !reduced) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [active, reduced]);
  return (
    <video
      ref={video}
      controls
      loop
      muted
      playsInline
      poster="/studio/stats-film-poster.jpg"
      src="/studio/stats-film.mp4"
      aria-label="STATS for macOS demonstration"
    />
  );
}

export function Studio({ tidy, cold }: { tidy: ReactNode; cold: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const phase = useMotionValue(1.9);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [scene, setScene] = useState("intro");
  useMotionValueEvent(p, "change", (v) =>
    setScene(v < 0.32 ? "intro" : v < 0.79 || reduced ? "work" : "exit"),
  );
  const active = scene === "work";
  const fade = useTransform(p, [0, 0.09, 0.27, 1], [1, 1, 0, 0]);
  const rise = useTransform(p, [0, 0.3], ["0%", "-25%"]);
  const turn = useTransform(p, [0, 0.1, 0.31, 0.39], [163, 145, 7, 0]);
  const lift = useTransform(p, [0, 0.39], [1, 0]);
  const shift = useTransform(p, [0, 0.39], ["1.5vw", "0vw"]);
  const scale = useTransform(
    p,
    [0, 0.13, 0.4, 0.68, 0.93],
    [0.47, 0.56, 1, 1, 2.5],
  );
  const workOpacity = useTransform(p, [0.31, 0.4, 0.68, 0.77], [0, 1, 1, 0]);
  const portal = useTransform(p, [0, 0.72, 0.87, 1], [0, 0, 1, 1]);
  const leave = useTransform(p, [0, 0.89, 1], [1, 1, 0]);
  const go = (step: number) =>
    setIndex((current) => (current + step + projects.length) % projects.length);
  useEffect(() => {
    if (!active) return;
    function navigate(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.target instanceof HTMLVideoElement
      )
        return;
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [active]);
  useEffect(() => {
    function link() {
      const hash = location.hash;
      if (hash === "#tidyrow-example" || hash === "#coldconnect-example") {
        setIndex(hash === "#tidyrow-example" ? 2 : 1);
        document.getElementById("work")?.scrollIntoView();
      }
    }
    link();
    window.addEventListener("hashchange", link);
    return () => window.removeEventListener("hashchange", link);
  }, []);
  return (
    <section
      id="top"
      ref={section}
      className="studio"
      aria-label="Harith Bairagoni and selected work"
    >
      <div id="work" />
      <div className="studio-stage" data-scene={scene}>
        <div className="studio-bridge" aria-hidden="true">
          Before I built products, I learned to listen.
        </div>
        <motion.div
          className="studio-photo"
          style={{ opacity: reduced ? Number(!active) : fade }}
          inert={scene !== "intro"}
        >
          <motion.h1 style={reduced ? {} : { y: rise }}>
            HARITH <em>Bairagoni</em>
          </motion.h1>
          <img
            className="studio-harith"
            src="/photos/harith-cutout.webp"
            alt="Harith Bairagoni at his desk"
            fetchPriority="high"
          />
          <div className="studio-desk">
            <Clock />
          </div>
          <div className="studio-thesis">
            <p>
              I like problems
              <br />
              without an
              <br />
              <em>instruction manual.</em>
            </p>
            <a href="#work">
              Explore my work <ArrowDown size={17} />
            </a>
          </div>
          <Pass />
        </motion.div>
        <motion.div
          className="dive"
          style={
            reduced
              ? { opacity: Number(active) }
              : { x: shift, "--lift": lift, scale, opacity: leave }
          }
          inert={!active}
        >
          <motion.div
            className="machine"
            style={reduced ? {} : { rotateY: turn }}
          >
            <div className="metal-lid" aria-hidden="true">
              <span>hb.</span>
            </div>
            <div className="display">
              <div
                className={"display-content project-" + index}
                key={index}
                onTouchStart={(event) => {
                  const point = event.touches[0];
                  swipe.current =
                    event.touches.length === 1 &&
                    !(event.target instanceof HTMLVideoElement)
                      ? { x: point.clientX, y: point.clientY }
                      : null;
                }}
                onTouchEnd={(event) => {
                  if (!swipe.current) return;
                  const point = event.changedTouches[0];
                  const dx = point.clientX - swipe.current.x;
                  const dy = point.clientY - swipe.current.y;
                  swipe.current = null;
                  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2))
                    go(dx < 0 ? 1 : -1);
                }}
              >
                {index === 0 ? (
                  <LandComparison beat={1} phase={phase} />
                ) : index === 1 ? (
                  cold
                ) : index === 2 ? (
                  tidy
                ) : (
                  <StatsFilm active={active} />
                )}
              </div>
              <motion.div
                className="portal"
                style={{ opacity: reduced ? 0 : portal }}
              />
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          className="studio-cases"
          style={{ opacity: reduced ? Number(active) : workOpacity }}
          inert={!active}
        >
          <div className="work-ticket" aria-live="polite" key={project.name}>
            <h2>{project.name}</h2>
            <span>{project.role}</span>
            <span>{project.category}</span>
          </div>
          <div className="work-brief">
            <strong>0{index + 1} / 04</strong>
            <p>{project.copy}</p>
            {project.link && (
              <a href={project.link}>
                {project.action}
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
          <div className="case-actions">
            <button onClick={() => go(-1)} aria-label="Previous project">
              <ArrowLeft />
            </button>
            <a href="#experience">
              My experience <ArrowDown size={16} />
            </a>
            <button onClick={() => go(1)} aria-label="Next project">
              <ArrowRight />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const photos = [
  [
    "profile-suit.jpg",
    "At work",
    "I started in mechanical engineering. I still like to sketch how the parts fit together before I start building.",
  ],
  [
    "profile-casual.jpg",
    "Between projects",
    "I built ColdConnect to solve a small personal problem. I wanted to remember where each conversation left off.",
  ],
  [
    "plant-poster.webp",
    "On the shop floor",
    "I tested machining parameters using Taguchi analysis. Each cutting tool went from 20 components per cycle to 25.",
  ],
];
export function FieldNotes() {
  const [seen, setSeen] = useState<number[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const vault = useRef<HTMLDialogElement>(null);
  return (
    <div className="field-notes">
      <div className="prints">
        {photos.map(([src, label, note], i) => (
          <button
            key={src}
            aria-pressed={flipped.includes(i)}
            onClick={() => {
              if (!seen.includes(i)) setSeen([...seen, i]);
              setFlipped(
                flipped.includes(i)
                  ? flipped.filter((n) => n !== i)
                  : [...flipped, i],
              );
            }}
          >
            <img src={"/photos/" + src} alt="" loading="lazy" />
            <span>
              {label} <RotateCw size={16} />
            </span>
            <em>{note}</em>
          </button>
        ))}
      </div>
      <button
        className="drawer"
        disabled={seen.length < 3}
        onClick={() => vault.current?.showModal()}
      >
        <LockKeyhole size={15} />
        {seen.length < 3
          ? "Flip all three photos to open the desk drawer"
          : "Open the desk drawer"}
      </button>
      <dialog ref={vault}>
        <button
          onClick={() => vault.current?.close()}
          aria-label="Close drawer"
        >
          <X />
        </button>
        <h3>Behind the work</h3>
        <p>
          One question I take from the plant to property verification is “Who
          needs this next?” A drawing is only useful if the contractor can act
          on it. A survey needs to tell the reviewer exactly where to look.
        </p>
        <a href={"mailto:" + portfolio.contact.email}>Compare notes ↗</a>
      </dialog>
    </div>
  );
}

export function StudioClose() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.45 });
  return (
    <div ref={ref} className="studio-close" data-visible={visible}>
      <Pass />
      <div className="closed-laptop" />
    </div>
  );
}
