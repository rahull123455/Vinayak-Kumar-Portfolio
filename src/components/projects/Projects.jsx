import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQueries } from "@tanstack/react-query";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectCoverflow, Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCodeBranch,
  FaGithub,
  FaPlay,
  FaStar,
  FaXmark,
} from "react-icons/fa6";
import { FaCode, FaImages, FaShieldAlt } from "react-icons/fa";
import {
  SiAndroid,
  SiChartdotjs,
  SiFirebase,
  SiKotlin,
  SiMongodb,
  SiNestjs,
  SiNodedotjs,
  SiReact,
  SiSolidity,
  SiTailwindcss,
  SiWeb3Dotjs,
} from "react-icons/si";
import fintrackrDashboard from '../../assets/fintrackr-dashboard.png.png'
import fintrackrAnalytics from '../../assets/fintrackr-analytics.png.png'
import categoryAnalysis from '../../assets/category_spending_analysis.png'
import beatflowIcon from '../../assets/beatflow-app-icon.png.png'
import beatflowPlayer from '../../assets/beatflow-player-interface.png.png'

const fallbackImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600";

const sectionStyles = `
  .projects-swiper { overflow: visible; padding-bottom: 4.5rem; }
  .projects-swiper .swiper-wrapper { align-items: stretch; }
  .projects-swiper .swiper-slide { height: auto; }
  .projects-swiper .swiper-pagination-bullet {
    width: 0.7rem; height: 0.7rem; background: rgba(226, 232, 240, 0.28); opacity: 1;
  }
  .projects-swiper .swiper-pagination-bullet-active {
    background: linear-gradient(135deg, #22d3ee, #a855f7);
    box-shadow: 0 0 20px rgba(34, 211, 238, 0.45);
  }
  .project-grid {
    background-image:
      linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
    background-size: 74px 74px;
    mask-image: radial-gradient(circle at center, black 28%, transparent 90%);
  }
  .wave-bar { transform-origin: bottom; }
  .phone-shell {
    background: linear-gradient(180deg, rgba(10, 15, 30, 0.96), rgba(1, 4, 10, 0.98));
    box-shadow: 0 35px 90px rgba(0, 0, 0, 0.55), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  }
  .browser-shell {
    background: linear-gradient(180deg, rgba(9, 15, 32, 0.92), rgba(4, 8, 20, 0.86));
    box-shadow: 0 24px 80px rgba(15, 23, 42, 0.4), inset 0 0 0 1px rgba(255, 255, 255, 0.06);
  }
`;

const TECH_META = {
  React: { icon: SiReact, className: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200" },
  "Node.js": { icon: SiNodedotjs, className: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200" },
  MongoDB: { icon: SiMongodb, className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-100" },
  Kotlin: { icon: SiKotlin, className: "border-fuchsia-400/25 bg-fuchsia-400/10 text-fuchsia-100" },
  Android: { icon: SiAndroid, className: "border-lime-400/25 bg-lime-400/10 text-lime-100" },
  Firebase: { icon: SiFirebase, className: "border-amber-400/25 bg-amber-400/10 text-amber-100" },
  ExoPlayer: { icon: FaPlay, className: "border-violet-400/25 bg-violet-400/10 text-violet-100" },
  MVVM: { icon: FaCode, className: "border-sky-400/25 bg-sky-400/10 text-sky-100" },
  NestJS: { icon: SiNestjs, className: "border-rose-400/25 bg-rose-400/10 text-rose-100" },
  Analytics: { icon: SiChartdotjs, className: "border-orange-400/25 bg-orange-400/10 text-orange-100" },
  Solidity: { icon: SiSolidity, className: "border-slate-400/25 bg-slate-300/10 text-slate-100" },
  "Web3.js": { icon: SiWeb3Dotjs, className: "border-purple-400/25 bg-purple-400/10 text-purple-100" },
  Tailwind: { icon: SiTailwindcss, className: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100" },
};

const PROJECTS = [
  {
    id: "fintrackr",
    title: "FinTrackR",
    kicker: "Featured build",
    category: "Full-stack financial interface",
    description: "A premium finance management experience built for clarity: real-time dashboarding, expense workflows, authentication, and analytics surfaces that feel production-ready.",
    featured: true,
    accent: "from-cyan-400 via-sky-500 to-violet-500",
    repo: "rahull123455/fintrackr",
    github: "https://github.com/rahull123455/fintrackr",
    live: "https://fintrackr-frontend.vercel.app/",
    tech: ["React", "NestJS", "MongoDB", "Analytics", "Tailwind"],
    frames: [fintrackrDashboard, fintrackrAnalytics, categoryAnalysis],
    previewFrame: fintrackrDashboard,
    ctaLabel: "Launch live demo",
    modalNote: "Storyboard mode uses shipped UI screens. Replace this with a hosted MP4 or YouTube embed when the final walkthrough is ready.",
  },
  {
    id: "beatflow",
    title: "BeatFlow",
    kicker: "Featured build",
    category: "Android music player",
    description: "An audio-first Android experience with a vivid brand language, polished playback surfaces, smart search, and a mobile UI designed to feel like a product, not a classroom project.",
    featured: true,
    accent: "from-emerald-400 via-fuchsia-500 to-violet-500",
    repo: "rahull123455/BeatFlow",
    github: "https://github.com/rahull123455/BeatFlow",
    live: null,
    tech: ["Android", "Kotlin", "Firebase", "ExoPlayer", "MVVM"],
    frames: [beatflowPlayer, beatflowIcon],
    previewFrame: beatflowPlayer,
    ctaLabel: "Open demo reel",
    modalNote: "Demo reel is currently driven by shipped mockup screens. Swap in your MP4 or embed URL when the final walkthrough is ready.",
  },
  {
    id: "digitaltrustvote",
    title: "DigitalTrustVote",
    kicker: "System concept",
    category: "Blockchain voting platform",
    description: "Tamper-resistant voting flows with encrypted identity checks, auditable results, and a trust-first system model for modern election infrastructure.",
    featured: false,
    accent: "from-purple-400 via-indigo-500 to-cyan-500",
    repo: "rahull123455/DigitalTrustVote",
    github: "https://github.com/rahull123455/DigitalTrustVote",
    live: null,
    tech: ["React", "Solidity", "Web3.js", "Node.js"],
    visual: "shield",
    frames: null,
    modalNote: "Add a screen recording or Loom embed here to turn this from a static concept modal into a true video demo.",
  },
  {
    id: "photoalbum",
    title: "My Online Photo Album",
    kicker: "Media workflow",
    category: "Responsive cloud gallery",
    description: "A responsive image platform for organizing, tagging, and sharing media collections with a focus on fast browsing, clean uploads, and crisp presentation.",
    featured: false,
    accent: "from-pink-400 via-orange-400 to-amber-300",
    repo: "rahull123455/PhotoAlbum",
    github: "https://github.com/rahull123455/PhotoAlbum",
    live: null,
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    visual: "gallery",
    frames: null,
    modalNote: "Modal shell is ready for a hosted demo video or gallery walkthrough when you have final media assets.",
  },
];

const fetchRepoStats = async (repo) => {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`);
    if (!response.ok) throw new Error(`Failed to fetch ${repo}`);
    const data = await response.json();
    return { stars: data.stargazers_count ?? 0, forks: data.forks_count ?? 0 };
  } catch {
    return { stars: 0, forks: 0 };
  }
};

const formatStat = (value) => (value >= 1000 ? `${(value / 1000).toFixed(1)}k` : `${value}`);

function TechPill({ label }) {
  const meta = TECH_META[label] ?? { icon: FaCode, className: "border-white/15 bg-white/5 text-slate-100" };
  const Icon = meta.icon;

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium shadow-[0_0_24px_rgba(34,211,238,0.08)] backdrop-blur-xl ${meta.className}`}>
      <Icon className="text-sm" />
      {label}
    </span>
  );
}

function AudioWave({ active }) {
  const bars = [16, 28, 22, 34, 18, 30, 14, 24, 19, 27];

  return (
    <div className="flex items-end gap-1 rounded-full border border-fuchsia-400/20 bg-slate-950/65 px-4 py-3 backdrop-blur-xl">
      {bars.map((base, index) => (
        <motion.span
          key={`${base}-${index}`}
          className="wave-bar block w-1.5 rounded-full bg-gradient-to-t from-fuchsia-500 via-cyan-300 to-cyan-100"
          animate={active ? { 
            height: [base * 0.55, base, base * 0.7, base * 1.15, base * 0.5], 
            opacity: [0.45, 1, 0.65, 1, 0.55] 
          } : { 
            height: base * 0.55, 
            opacity: 0.45 
          }}
          transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut", delay: index * 0.06 }}
        />
      ))}
    </div>
  );
}

function BeatFlowPhone({ frames, active }) {
  const [frameIndex, setFrameIndex] = useState(0);
  const validFrames = frames && frames.length ? frames : [fallbackImage];
  const frontFrame = validFrames[frameIndex % validFrames.length];
  const backFrame = validFrames[(frameIndex + 1) % validFrames.length];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFrameIndex((value) => (value + 1) % validFrames.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [validFrames.length]);

  return (
    <div className="relative h-[21rem] [perspective:1600px] sm:h-[24rem]">
      <motion.div
        className="phone-shell absolute left-1/2 top-2 h-[18rem] w-[9.25rem] -translate-x-[54%] rounded-[2.4rem] border border-white/10 p-2 sm:h-[20rem] sm:w-[10.3rem]"
        animate={active ? { rotateY: [-12, 10, -12], rotateX: [10, 4, 10], y: [0, -6, 0] } : { rotateY: -10, rotateX: 8, y: 0 }}
        transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
      >
        <div className="absolute left-1/2 top-2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/8" />
        <div className="h-full overflow-hidden rounded-[2rem] border border-white/8 bg-black">
          <motion.img
            key={frontFrame}
            src={frontFrame}
            alt="BeatFlow mobile preview"
            className="h-full w-full object-cover"
            initial={{ opacity: 0.2, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
          />
        </div>
      </motion.div>

      <motion.div
        className="phone-shell absolute right-4 top-14 h-[14rem] w-[7rem] rounded-[2rem] border border-fuchsia-300/20 p-2 sm:right-6 sm:h-[15rem] sm:w-[7.6rem]"
        animate={active ? { rotateY: [18, 28, 18], rotateX: [-12, -6, -12], y: [0, 8, 0] } : { rotateY: 24, rotateX: -8, y: 0 }}
        transition={{ duration: 8.4, ease: "easeInOut", repeat: Infinity, delay: 0.35 }}
      >
        <div className="h-full overflow-hidden rounded-[1.7rem] border border-white/8 bg-black">
          <motion.img
            key={backFrame}
            src={backFrame}
            alt="BeatFlow secondary screen"
            className="h-full w-full object-cover"
            initial={{ opacity: 0.2, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
          />
        </div>
      </motion.div>

      <motion.div 
        className="absolute bottom-5 left-0" 
        animate={active ? { x: [0, 6, 0], y: [0, -4, 0] } : { x: 0, y: 0 }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <AudioWave active={active} />
      </motion.div>
    </div>
  );
}

function FinTrackrVisual({ frames, active }) {
  const validFrames = frames && frames.length ? frames : [fallbackImage, fallbackImage];
  
  return (
    <div className="relative h-[20rem] sm:h-[24rem]">
      <motion.div 
        className="browser-shell absolute left-0 top-0 w-[88%] overflow-hidden rounded-[1.75rem] border border-white/10 p-3" 
        animate={active ? { rotate: [-2, 2, -2], y: [0, -6, 0] } : { rotate: -2, y: 0 }} 
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-3 flex gap-2 px-1">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <img src={validFrames[0]} alt="FinTrackR dashboard" className="h-[13rem] w-full rounded-[1.1rem] object-cover sm:h-[16rem]" />
      </motion.div>

      <motion.div 
        className="browser-shell absolute bottom-0 right-0 w-[64%] overflow-hidden rounded-[1.4rem] border border-cyan-300/10 p-2" 
        animate={active ? { rotate: [4, -1, 4], y: [0, 10, 0] } : { rotate: 4, y: 0 }} 
        transition={{ duration: 8.8, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
      >
        <img src={validFrames[1]} alt="FinTrackR analytics" className="h-[8.5rem] w-full rounded-[0.95rem] object-cover sm:h-[10rem]" />
      </motion.div>

      <motion.div 
        className="absolute left-6 top-6 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cyan-100 backdrop-blur-md" 
        animate={active ? { y: [0, -8, 0] } : { y: 0 }} 
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        Live analytics
      </motion.div>
    </div>
  );
}

function ConceptVisual({ visual, active, title }) {
  const meta = visual === "shield"
    ? { Icon: FaShieldAlt, label: "Trust architecture", panel: "from-purple-500/30 via-indigo-500/15 to-cyan-500/20" }
    : { Icon: FaImages, label: "Visual media flow", panel: "from-pink-500/30 via-orange-400/15 to-amber-400/20" };
  const Icon = meta.Icon;

  return (
    <motion.div 
      className={`relative h-[18rem] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br ${meta.panel} p-6 shadow-[0_24px_80px_rgba(15,23,42,0.4)] backdrop-blur-2xl`} 
      animate={active ? { rotateY: [-2, 2, -2], y: [0, -6, 0] } : { rotateY: 0, y: 0 }} 
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} 
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_30%),linear-gradient(140deg,rgba(255,255,255,0.05),transparent_55%)]" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-slate-950/35 px-3 py-1 text-[0.68rem] uppercase tracking-[0.26em] text-slate-200">
          <Icon />{meta.label}
        </div>
        <div>
          <div className="text-5xl text-white/90"><Icon /></div>
          <h4 className="mt-4 text-2xl font-bold text-white">{title}</h4>
          <p className="mt-2 max-w-sm text-sm leading-7 text-slate-200/85">Demo-ready card shell prepared for motion previews, live stats, and embedded walkthrough media.</p>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={project.id}
        className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/82 px-4 py-8 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#060915] shadow-[0_40px_120px_rgba(2,6,23,0.8)]"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_26%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.12),transparent_26%)]" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/20 hover:bg-white/10"
            aria-label="Close demo modal"
          >
            <FaXmark />
          </button>

          <div className="relative grid gap-8 p-6 md:p-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.34em] text-cyan-200">Demo viewer</p>
              <h3 className="mt-3 text-3xl font-black text-white md:text-4xl">{project.title}</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">{project.description}</p>

              <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-3">
                {project.frames && project.frames.length ? (
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={16}
                    slidesPerView={1}
                    loop
                    autoplay={{ delay: 2200, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    className="projects-swiper"
                  >
                    {project.frames.map((frame, index) => (
                      <SwiperSlide key={`${project.id}-modal-frame-${index}`}>
                        <div className="overflow-hidden rounded-[1.2rem] border border-white/8 bg-black">
                          <img src={frame} alt={`${project.title} demo frame ${index + 1}`} className="h-[18rem] w-full object-cover md:h-[24rem]" />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                ) : (
                  <div className="flex h-[22rem] items-center justify-center rounded-[1.2rem] border border-white/8 bg-slate-900 text-slate-300">
                    Add a recorded video or frame sequence for this project.
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
              <div>
                <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-5 text-sm leading-7 text-slate-300">
                  {project.modalNote}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <TechPill key={`${project.id}-${item}`} label={item} />
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-300/30 hover:bg-white/[0.08]"
                >
                  <FaGithub />
                  Source
                </a>
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/15"
                  >
                    <FaArrowUpRightFromSquare />
                    Launch live demo
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, repoStats, onOpenDemo }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-4 shadow-[0_30px_90px_rgba(2,6,23,0.48)] backdrop-blur-2xl"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -10, rotateX: 2.5, rotateY: project.featured ? -2 : 2 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-[0.13] transition duration-500 group-hover:opacity-[0.18]`} />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

      <div className={`relative z-10 grid h-full gap-8 ${project.featured ? "xl:grid-cols-[0.92fr_1.08fr]" : "lg:grid-cols-[0.95fr_1.05fr]"}`}>
        <div className="flex flex-col justify-between rounded-[1.55rem] border border-white/10 bg-slate-950/40 p-6 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-200">{project.kicker}</span>
              {project.featured ? <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-fuchsia-100 shadow-[0_0_24px_rgba(217,70,239,0.18)]">Featured</span> : null}
            </div>

            <p className="mt-4 text-xs uppercase tracking-[0.34em] text-slate-400">{project.category}</p>
            <h3 className={`mt-3 font-black text-white ${project.featured ? "text-3xl md:text-4xl" : "text-2xl"}`}>{project.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.tech.map((item) => <TechPill key={`${project.id}-${item}`} label={item} />)}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200">
              <FaStar className="text-amber-300" /><span>{formatStat(repoStats?.stars ?? 0)}</span>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200">
              <FaCodeBranch className="text-cyan-300" /><span>{formatStat(repoStats?.forks ?? 0)}</span>
            </div>
            <button type="button" onClick={() => onOpenDemo(project)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-fuchsia-300/30 hover:bg-white/[0.08]">
              <FaPlay className="text-fuchsia-200" />Demo reel
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-300/30 hover:bg-slate-900">
              <FaGithub />Source code
            </a>
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/15">
                <FaArrowUpRightFromSquare />{project.ctaLabel}
              </a>
            ) : (
              <button type="button" onClick={() => onOpenDemo(project)} className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-fuchsia-300/10 px-5 py-3 text-sm font-medium text-fuchsia-100 transition hover:border-fuchsia-300/40 hover:bg-fuchsia-300/15">
                <FaArrowRight />{project.ctaLabel}
              </button>
            )}
          </div>
        </div>

        <div className="relative flex flex-col justify-between rounded-[1.55rem] border border-white/10 bg-slate-950/40 p-5 backdrop-blur-xl">
          <div className="absolute inset-5 hidden translate-y-6 opacity-0 transition-all duration-500 lg:block group-hover:translate-y-0 group-hover:opacity-100">
            <div className="pointer-events-none absolute right-0 top-0 w-48 overflow-hidden rounded-[1.2rem] border border-white/10 bg-slate-950/75 shadow-[0_24px_60px_rgba(2,6,23,0.58)] backdrop-blur-xl">
              {project.previewFrame ? <img src={project.previewFrame} alt={`${project.title} hover preview`} className="h-28 w-full object-cover" /> : null}
              <div className="p-3 text-xs text-slate-200">
                <div className="uppercase tracking-[0.28em] text-cyan-200">Hover preview</div>
                <p className="mt-2 leading-6 text-slate-300">{project.live ? "Live interface snapshot ready to launch." : "Interaction reel and screen walkthrough prepared."}</p>
              </div>
            </div>
          </div>

          {project.id === "beatflow" ? (
            <BeatFlowPhone frames={project.frames} active={hovered} />
          ) : project.id === "fintrackr" ? (
            <FinTrackrVisual frames={project.frames} active={hovered} />
          ) : (
            <ConceptVisual visual={project.visual} active={hovered} title={project.title} />
          )}

          <div className="mt-6 rounded-[1.35rem] border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-400">{project.live ? "Live preview" : "Interaction preview"}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.68rem] uppercase tracking-[0.24em] text-slate-200">{project.featured ? "Large card" : "Compact card"}</span>
            </div>
            <p className="mt-3 leading-7">{project.live ? "Hover states bring the live product card forward, while GitHub telemetry keeps the surface connected to real repository activity." : "Card motion, layered depth, and demo modal hooks are ready for richer walkthrough assets as you publish them."}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const repoQueries = useQueries({
    queries: PROJECTS.map((project) => ({
      queryKey: ["repo-stats", project.repo],
      queryFn: () => fetchRepoStats(project.repo),
      staleTime: 1000 * 60 * 30,
    })),
  });

  const projects = useMemo(
    () => PROJECTS.map((project, index) => ({ ...project, repoStats: repoQueries[index]?.data })),
    [repoQueries],
  );

  return (
    <section id="projects" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <style>{sectionStyles}</style>
      <div className="project-grid absolute inset-0 opacity-55" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(168,85,247,0.16),transparent_28%),radial-gradient(circle_at_50%_80%,rgba(244,114,182,0.12),transparent_30%)]" />
      <div className="absolute left-[-8rem] top-32 h-72 w-72 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute right-[-10rem] top-44 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.75 }} className="mx-auto max-w-3xl text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200">Featured builds</span>
          <h2 className="mt-6 text-4xl font-black text-white sm:text-5xl lg:text-6xl">Projects built to feel like products, not assignments.</h2>
          <p className="mt-6 text-base leading-8 text-slate-300 sm:text-lg">A swipeable showcase with live GitHub signals, layered motion, and richer previews for the projects that matter most.</p>
        </motion.div>

        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="text-sm uppercase tracking-[0.3em] text-slate-500">3D coverflow carousel</div>
          <div className="hidden gap-3 md:flex">
            <button type="button" onClick={() => swiperInstance?.slidePrev()} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-300/30 hover:bg-white/[0.08]">Prev</button>
            <button type="button" onClick={() => swiperInstance?.slideNext()} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:border-fuchsia-300/30 hover:bg-white/[0.08]">Next</button>
          </div>
        </div>

        <div className="mt-8">
          <Swiper
            modules={[A11y, Autoplay, EffectCoverflow, Keyboard, Pagination]}
            onSwiper={setSwiperInstance}
            className="projects-swiper"
            effect="coverflow"
            grabCursor
            centeredSlides
            loop
            keyboard={{ enabled: true }}
            autoplay={{ delay: 5200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            slidesPerView={1.06}
            spaceBetween={18}
            coverflowEffect={{ rotate: 12, stretch: 0, depth: 220, modifier: 1, scale: 0.92, slideShadows: false }}
            breakpoints={{ 768: { slidesPerView: 1.18, spaceBetween: 24 }, 1024: { slidesPerView: 1.24, spaceBetween: 28 }, 1280: { slidesPerView: "auto", spaceBetween: 30 } }}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id} className={project.featured ? "!h-auto !w-[min(90vw,72rem)]" : "!h-auto !w-[min(84vw,52rem)]"}>
                <ProjectCard project={project} repoStats={project.repoStats} onOpenDemo={setSelectedProject} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, delay: 0.1 }} className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.55rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Featured focus</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">FinTrackR and BeatFlow lead the carousel with larger cinematic cards, deeper motion, and stronger interaction layers.</p>
          </div>
          <div className="rounded-[1.55rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-fuchsia-200">Mobile behavior</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">Swiper handles touch-first navigation, while the coverflow layout compresses smoothly into a clean swipe deck on smaller screens.</p>
          </div>
          <div className="rounded-[1.55rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-emerald-200">Live repo signals</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">GitHub star and fork counts are fetched via React Query so the showcase stays connected to the actual repositories.</p>
          </div>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
