"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  ChevronRight,
  Info,
  Pause,
  Play,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Heart
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { authContent } from "@/data/auth";
import { mediaContent } from "@/data/media";
import { memories, type MemoryCard } from "@/data/memories";
import { profileContent } from "@/data/profile";
import { seasons } from "@/data/seasons";
import { settings } from "@/data/settings";
import { siteContent } from "@/data/site-content";
import { top10 } from "@/data/top10";
import { LoveMark } from "@/components/love-mark";
import { useMusic } from "@/components/music-provider";
import { cn } from "@/lib/utils";

type Stage = "splash" | "profile" | "home";

function getRelationshipStats(startDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const now = new Date();
  const totalDays = Math.max(
    0,
    Math.floor((now.getTime() - start.getTime()) / 1000 / 60 / 60 / 24)
  );

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { totalDays, years, months, days };
}

function formatCount(value: number, singular: string, plural: string) {
  return `${value} ${value === 1 ? singular : plural}`;
}

function SectionTitle({
  title,
  subtitle
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-[1.05rem] font-semibold tracking-[-0.03em] text-white md:text-[1.45rem]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 max-w-2xl text-[0.93rem] leading-6 text-white/56">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function PosterCard({
  title,
  subtitle,
  image,
  onClick,
  className
}: {
  title: string;
  subtitle?: string;
  image: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className={cn(
        "group relative snap-start overflow-hidden rounded-[10px] border border-white/6 bg-[#121212] text-left shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition",
        className
      )}
    >
      <div className="relative aspect-[2/3] w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/8 to-transparent opacity-85" />
        <div className="absolute inset-x-0 bottom-0 p-2.5">
          <p className="text-[0.9rem] font-semibold leading-tight text-white">
            {title}
          </p>
          {subtitle ? (
            <p className="mt-1 text-[11px] leading-5 text-white/64">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </motion.button>
  );
}

function ContinueCard({
  title,
  subtitle,
  image,
  progress
}: {
  title: string;
  subtitle: string;
  image: string;
  progress: number;
}) {
  return (
    <div className="w-[19.25rem] min-w-[19.25rem] snap-start overflow-hidden rounded-[10px] border border-white/6 bg-[#141414] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
      <div className="relative aspect-[16/9] w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/14 to-transparent" />
        <button
          type="button"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm"
          aria-label={`Play ${title}`}
        >
          <Play className="h-3.5 w-3.5 fill-current" />
        </button>
        <div className="absolute inset-x-0 bottom-0 px-3 pb-3">
          <div className="mb-2 h-1 w-full overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full bg-[#e50914]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[0.92rem] font-semibold leading-tight text-white">{title}</p>
          <p className="mt-1 text-[11px] leading-5 text-white/64">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function EpisodeCard({
  title,
  description,
  number,
  image
}: {
  title: string;
  description: string;
  number: string;
  image: string;
}) {
  return (
    <div className="w-[11.5rem] min-w-[11.5rem] overflow-hidden rounded-[12px] border border-white/8 bg-[#141414] shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-[2/3] w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,9,20,0.15),transparent_35%),linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.88))]" />
        <div className="absolute left-3 top-3 rounded-full bg-[#e50914] px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
          EP {number}
        </div>
        <div className="absolute inset-x-0 bottom-0 border-t border-white/6 bg-gradient-to-t from-black via-black/78 to-transparent p-3">
          <p className="text-sm font-semibold leading-tight text-white">{title}</p>
          <p className="mt-2 text-xs leading-5 text-white/64">{description}</p>
        </div>
      </div>
    </div>
  );
}

function RankCard({
  rank,
  title,
  description,
  image
}: {
  rank: number;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <div className="relative w-[17rem] min-w-[17rem] snap-start overflow-hidden rounded-[10px] border border-white/6 bg-[#141414] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
      <div className="relative aspect-[16/10] w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,9,20,0.16),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.9))]" />
        <div className="absolute -left-3 -top-8 text-[7rem] font-black leading-none tracking-[-0.1em] text-white/7">
          {rank}
        </div>
        <div className="absolute left-3 top-3 inline-flex w-fit rounded-full bg-[#e50914] px-2 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white">
          Top 10
        </div>
        <div className="absolute inset-x-0 bottom-0 p-3.5">
          <h3 className="text-[0.92rem] font-semibold text-white">{title}</h3>
          <p className="mt-1 text-[11px] leading-5 text-white/72">{description}</p>
        </div>
      </div>
    </div>
  );
}

function MemoryModal({
  item,
  onClose
}: {
  item: MemoryCard | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/84 px-4 pb-4 pt-16 backdrop-blur-sm md:items-center md:px-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[18px] border border-white/10 bg-[#141414] shadow-[0_30px_110px_rgba(0,0,0,0.6)]"
          >
            <div className="relative h-72 w-full md:h-[24rem]">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/26 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white/90 transition hover:bg-black/70"
                aria-label="Fechar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-5 md:p-7">
              <div className="flex flex-wrap items-center gap-2">
                {item.badge ? (
                  <span className="rounded-full bg-[#e50914] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                    {item.badge}
                  </span>
                ) : null}
                <span className="text-[11px] uppercase tracking-[0.24em] text-white/45">
                  {item.date ?? "Mem?ria especial"}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-[2rem]">
                  {item.title}
                </h3>
                <p className="max-w-2xl text-sm leading-7 text-white/72 md:text-[15px]">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function MusicHeroCTA({
  isPlaying,
  available,
  errorMessage,
  onToggle,
  onVolumeChange,
  volume
}: {
  isPlaying: boolean;
  available: boolean;
  errorMessage: string | null;
  onToggle: () => void;
  onVolumeChange: (value: number) => void;
  volume: number;
}) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-white/8 bg-black/55 backdrop-blur-md">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-[#e50914] text-white shadow-[0_10px_30px_rgba(229,9,20,0.26)]">
            <Heart className="h-5 w-5 fill-current" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#e50914]" />
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/48">
                Now playing
              </p>
            </div>
            <p className="truncate text-sm font-semibold text-white">{mediaContent.music.title}</p>
            <p className="truncate text-xs text-white/52">{mediaContent.music.artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggle}
            disabled={!available}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition",
              available
                ? "bg-white text-black hover:bg-white/90"
                : "cursor-not-allowed bg-white/8 text-white/45"
            )}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isPlaying ? "Pausar" : "Tocar"}
          </button>
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 md:flex">
            {volume === 0 ? (
              <VolumeX className="h-4 w-4 text-white/55" />
            ) : (
              <Volume2 className="h-4 w-4 text-white/55" />
            )}
            <input
              aria-label="Volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(event) => onVolumeChange(Number(event.target.value))}
              className="w-24 accent-[#e50914]"
            />
          </div>
        </div>
      </div>
      {!available ? (
        <p className="border-t border-white/8 px-4 py-3 text-xs leading-5 text-white/50">
          {mediaContent.music.note}
        </p>
      ) : null}
      {errorMessage ? (
        <p className="border-t border-white/8 px-4 py-3 text-xs text-[#ff9aa6]">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

function MusicDock({
  isPlaying,
  available,
  onToggle
}: {
  isPlaying: boolean;
  available: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={onToggle}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414]/95 px-4 py-3 text-sm text-white shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#e50914] text-[11px] font-black text-white">
          <Heart className="h-3 w-3 fill-current" />
        </span>
        <span className="hidden sm:inline">{mediaContent.music.title}</span>
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </motion.button>

    </div>
  );
}

export function RomanticApp() {
  const reducedMotion = useReducedMotion();
  const router = useRouter();
  const {
    available: musicAvailable,
    isPlaying: isMusicPlaying,
    musicError,
    reveal,
    setVolume: setMusicVolume,
    stop,
    toggle: toggleMusic,
    volume: musicVolume
  } = useMusic();
  const [stage, setStage] = useState<Stage>(() => {
    if (typeof window !== "undefined" && window.sessionStorage.getItem("loveflix-home-ready") === "true") {
      return "home";
    }

    return "splash";
  });
  const [selectedMemory, setSelectedMemory] = useState<MemoryCard | null>(null);
  const [splashReady, setSplashReady] = useState(false);
  const stats = useMemo(() => getRelationshipStats(settings.relationshipStartDate), []);
  const continueWatching = [
    {
      title: "Noites que brilham",
      subtitle: "68% concluído",
      image: "/assets/photo-1.jpg",
      progress: 68
    },
    {
      title: "Fantasia e sorriso",
      subtitle: "42% concluído",
      image: "/assets/photo-2.jpg",
      progress: 42
    },
    {
      title: "Nosso retrato favorito",
      subtitle: "Assistido recentemente",
      image: "/assets/photo-3.jpg",
      progress: 88
    },
    {
      title: "Dia de sol",
      subtitle: "Mais revisto",
      image: "/assets/photo-4.jpg",
      progress: 74
    },
    {
      title: "Coleção final",
      subtitle: "Fechamento perfeito",
      image: "/assets/photo-5.jpg",
      progress: 91
    }
  ];
  const galleryPhotos = [
    { src: "/assets/photo-16.jpg", title: "Passeio no mural" },
    { src: "/assets/photo-17.jpg", title: "Noite Dragon" },
    { src: "/assets/photo-18.jpg", title: "Tarde de sol" },
    { src: "/assets/photo-1.jpg", title: "Noite brilhante" },
    { src: "/assets/photo-2.jpg", title: "Fantasia e sorriso" },
    { src: "/assets/photo-3.jpg", title: "Nosso retrato favorito" },
    { src: "/assets/photo-4.jpg", title: "Dia de sol" },
    { src: "/assets/photo-5.jpg", title: "Coleção final" },
    { src: "/assets/profile-ively.jpg", title: "Perfil da Ively" },
    { src: "/assets/sunset-love.jpg", title: "Pôr do sol de nós dois" }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setSplashReady(true), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (stage !== "home") {
      return;
    }

    void reveal();
    window.sessionStorage.removeItem("loveflix-home-ready");
  }, [reveal, stage]);

  const openProfile = () => setStage("profile");
  const openHome = () => setStage("home");
  const restart = () => {
    setSelectedMemory(null);
    setStage("profile");
  };
  const handleLogout = () => {
    stop();
    window.localStorage.removeItem(authContent.storageKey);
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white">

      <AnimatePresence mode="wait">
        {stage === "splash" ? (
          <motion.main
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-hidden bg-black"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(229,9,20,0.18),transparent_28%),linear-gradient(180deg,#000_0%,#050505_100%)]" />
            <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.18, filter: "blur(18px)" }}
                animate={
                  splashReady
                    ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                    : { opacity: 0.9, y: 5, scale: 0.96 }
                }
                transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl space-y-6"
              >
                <LoveMark size="lg" showWordmark={false} className="mx-auto" />
                <h1 className="text-4xl font-bold tracking-[-0.05em] text-white md:text-6xl">
                  {siteContent.splash.title}
                </h1>
                <p className="mx-auto max-w-xl text-sm leading-7 text-white/65 md:text-base">
                  {siteContent.splash.subtitle}
                </p>
                <motion.button
                  type="button"
                  onClick={openProfile}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e50914] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(229,9,20,0.22)] transition hover:bg-[#f40612]"
                >
                  Entrar na história
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </motion.div>
            </div>
          </motion.main>
        ) : null}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {stage === "profile" ? (
          <motion.main
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-hidden bg-black"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(229,9,20,0.08),transparent_26%),linear-gradient(180deg,#000_0%,#050505_100%)]" />
            <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-10">
              <div className="w-full max-w-4xl">
                <div className="mb-8 text-center">
                  <LoveMark size="md" className="mx-auto mb-6" />
                  <h1 className="text-3xl font-bold tracking-[-0.04em] text-white md:text-5xl">
                    {profileContent.title}
                  </h1>
                </div>
                <div className="mx-auto flex max-w-md flex-col items-center">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openHome}
                    className="group w-full"
                  >
                    <div className="relative overflow-hidden rounded-[14px] border border-white/10 bg-white/5 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
                      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(229,9,20,0.12),transparent_48%)]" />
                      <div className="relative flex items-center gap-4">
                        <div className="relative h-24 w-24 overflow-hidden rounded-[10px] border border-white/10">
                          <Image
                            src={profileContent.avatar}
                            alt={profileContent.name}
                            fill
                            className="object-cover"
                            priority
                          />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <p className="text-xs uppercase tracking-[0.24em] text-white/45">
                            Perfil principal
                          </p>
                          <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">
                            {profileContent.name}
                          </h2>
                          <p className="mt-2 text-sm leading-6 text-white/58">
                            {profileContent.subtitle}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-white/55 transition group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.button>
                  <p className="mt-5 text-center text-sm leading-6 text-white/50">
                    {profileContent.prompt}
                  </p>
                </div>
              </div>
            </div>
          </motion.main>
        ) : null}
      </AnimatePresence>

      {stage === "home" ? (
        <main className="relative min-h-screen bg-black">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(229,9,20,0.08),transparent_22%),linear-gradient(180deg,#000_0%,#080808_100%)]" />

          <header className="sticky top-0 z-30 border-b border-white/6 bg-black/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={restart}
                  className="flex items-center gap-3"
                  aria-label="Reiniciar história"
                >
                <LoveMark size="sm" />
                <div className="hidden leading-tight md:block">
                  <p className="text-xs text-white/45">
                    {formatCount(stats.years, "ano", "anos")} juntos
                  </p>
                </div>
              </button>

              <nav className="hidden items-center gap-6 text-sm text-white/62 lg:flex">
                <a className="transition hover:text-white" href="#home-hero">
                  Início
                </a>
                <a className="transition hover:text-white" href="#continue">
                  Continuar assistindo
                </a>
                <a className="transition hover:text-white" href="#seasons">
                  Séries
                </a>
                <a className="transition hover:text-white" href="#gallery">
                  Filmes
                </a>
                <a className="transition hover:text-white" href="#letter">
                  Minha lista
                </a>
              </nav>

              <div className="ml-auto flex items-center gap-3">
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/10"
                  aria-label="Pesquisar"
                >
                  <Search className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/10"
                  aria-label="Notificações"
                >
                  <Bell className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium text-white">{profileContent.name}</p>
                    <p className="text-xs text-white/45">{profileContent.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    Sair
                  </button>
                  <button
                    type="button"
                    onClick={restart}
                    className="relative h-9 w-9 overflow-hidden rounded-[8px] border border-white/10"
                    aria-label="Voltar ao perfil"
                  >
                    <Image
                      src={profileContent.avatar}
                      alt={profileContent.name}
                      fill
                      className="object-cover"
                    />
                  </button>
                </div>
              </div>
            </div>
          </header>

          <section
            id="home-hero"
            className="relative isolate overflow-hidden border-b border-white/6"
          >
            <div className="absolute inset-0">
              <Image
                src="/assets/sunset-love.jpg"
                alt="História principal"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.62)_36%,rgba(0,0,0,0.14)_66%,rgba(0,0,0,0.55)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(229,9,20,0.16),transparent_28%)]" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
            </div>

            <div className="relative mx-auto flex min-h-[74vh] max-w-[1600px] items-end px-4 py-10 sm:px-6 lg:px-8 lg:min-h-[80vh]">
              <div className="max-w-2xl pb-4 pt-20 md:pt-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/60">
                  <span>Filme/romance original</span>
                  <span>Desde 12/03/2017</span>
                </div>
                <h1 className="mt-4 max-w-xl text-4xl font-black leading-[0.92] tracking-[-0.06em] text-white md:text-6xl">
                  {siteContent.hero.title}
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-[15px]">
                  {siteContent.hero.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("moments")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-[4px] bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {siteContent.hero.primaryCta}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("letter")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-[4px] bg-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/18"
                  >
                    <Info className="h-4 w-4" />
                    {siteContent.hero.secondaryCta}
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/60">
                  <span className="font-medium text-[#46d369]">97% Match</span>
                  <span className="rounded-[4px] border border-white/10 px-2 py-1 text-[11px] uppercase tracking-[0.18em]">
                    Temporadas: 4
                  </span>
                  <span className="rounded-[4px] border border-white/10 px-2 py-1 text-[11px] uppercase tracking-[0.18em]">
                    Mozão
                  </span>
                  <span className="rounded-[4px] border border-white/10 px-2 py-1 text-[11px] uppercase tracking-[0.18em]">
                    Mozi
                  </span>
                  <span className="rounded-[4px] border border-white/10 px-2 py-1 text-[11px] uppercase tracking-[0.18em]">
                    Amor
                  </span>
                </div>

              </div>
              <div className="absolute inset-x-4 bottom-4 z-10 sm:inset-x-6 lg:inset-x-8">
                <div className="max-w-2xl">
                  <MusicHeroCTA
                    isPlaying={isMusicPlaying}
                    available={musicAvailable}
                    errorMessage={musicError}
                    onToggle={toggleMusic}
                    onVolumeChange={setMusicVolume}
                    volume={musicVolume}
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-[1600px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
            <section id="continue">
              <SectionTitle
                title="Continuar assistindo"
                subtitle="Aquela faixa que parece exatamente o que a Netflix mostra quando já conhece a sua casa."
              />
              <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 sm:px-0">
                {continueWatching.map((item) => (
                  <ContinueCard
                    key={item.title}
                    title={item.title}
                    subtitle={item.subtitle}
                    image={item.image}
                    progress={item.progress}
                  />
                ))}
              </div>
            </section>

            <section id="moments">
              <SectionTitle
                title="Em alta no meu coração"
                subtitle="Uma fila de lembranças com a cara de catálogo de streaming."
              />
              <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 sm:px-0">
                {memories.map((memory) => (
                  <PosterCard
                    key={memory.title}
                    title={memory.title}
                    image={memory.image}
                    onClick={() => setSelectedMemory(memory)}
                    className="w-[9rem] min-w-[9rem] sm:w-[10rem] sm:min-w-[10rem] md:w-[11rem] md:min-w-[11rem]"
                  />
                ))}
              </div>
            </section>

            <section>
              <SectionTitle
                title="Temporadas do nosso amor"
                subtitle="Card por card, como um carrossel de séries da Netflix."
              />
              <div className="space-y-8">
                {seasons.map((season, seasonIndex) => (
                  <div key={season.title}>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                          {season.title}
                        </p>
                        <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">
                          {season.subtitle}
                        </h3>
                      </div>
                      <div className="grid h-10 w-10 place-items-center rounded-[10px] bg-white/5 text-sm font-semibold text-white/65">
                        {seasonIndex + 1}
                      </div>
                    </div>
              <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:px-0">
                {season.episodes.map((episode, episodeIndex) => (
                    <EpisodeCard
                      key={episode.title}
                      number={`${episodeIndex + 1}`}
                      title={episode.title}
                      description={episode.description}
                      image={episode.image}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="gallery">
              <SectionTitle
                title="Acervo completo"
                subtitle="As 10 fotos que você enviou já estão no site, uma por uma, sem exceção."
              />
              <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 sm:px-0">
                {galleryPhotos.map((item) => (
                  <PosterCard
                    key={item.title}
                    title={item.title}
                    image={item.src}
                    className="w-[9.5rem] min-w-[9.5rem] sm:w-[10.5rem] sm:min-w-[10.5rem] md:w-[11rem] md:min-w-[11rem]"
                  />
                ))}
              </div>
            </section>

            <section>
              <SectionTitle
                title="O tempo que a gente coleciona"
                subtitle="Contador centralizado em conteúdo editável, com leitura forte no mobile."
              />
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  { label: "Dias juntos", value: stats.totalDays.toLocaleString("pt-BR") },
                  { label: "Meses completos", value: formatCount(stats.months, "mês", "meses") },
                  { label: "Anos", value: formatCount(stats.years, "ano", "anos") }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[16px] border border-white/8 bg-[#141414] p-5 text-center shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
                  >
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                      {item.label}
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-[-0.05em] text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="letter">
              <SectionTitle
                title={siteContent.romanticLetter.title}
                subtitle="Uma carta escura, elegante e confortável de ler no celular."
              />
              <div className="relative overflow-hidden rounded-[18px] border border-white/8 bg-[#141414] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.35)] md:p-8">
                <div className="absolute inset-y-0 left-0 w-1 bg-[#e50914]" />
                <div className="max-w-3xl">
                  <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/55">
                    <Sparkles className="h-3.5 w-3.5 text-[#e50914]" />
                    Carta romântica
                  </p>
                  <p className="text-[1.05rem] leading-[1.9] text-white/86 md:text-[1.2rem]">
                    {siteContent.romanticLetter.body}
                  </p>
                </div>
              </div>
            </section>

            <section>
              <SectionTitle
                title="Top 10 no meu coração"
                subtitle="Um ranking do casal com cara de linha de destaque da plataforma."
              />
              <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 sm:px-0">
                {top10.map((item, index) => {
                  const number = item.title.split(".")[0];
                  return (
                    <RankCard
                      key={item.title}
                      rank={Number(number) || index + 1}
                      title={item.title}
                      description={item.description}
                      image={item.image}
                    />
                  );
                })}
              </div>
            </section>

            <section className="pb-10">
              <div className="relative overflow-hidden rounded-[18px] border border-white/8 bg-[linear-gradient(135deg,rgba(229,9,20,0.22),rgba(20,20,20,0.95))] p-6 shadow-[0_22px_70px_rgba(0,0,0,0.45)] md:p-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_24%)]" />
                <div className="relative max-w-3xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/56">
                    Final
                  </p>
                  <h2 className="mt-3 max-w-2xl text-4xl font-black leading-[0.94] tracking-[-0.06em] text-white md:text-6xl">
                    {siteContent.final.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
                    {siteContent.final.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                  >
                    {siteContent.final.cta}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>
          </div>

          <MusicDock
            isPlaying={isMusicPlaying}
            available={musicAvailable}
            onToggle={toggleMusic}
          />
          <MemoryModal item={selectedMemory} onClose={() => setSelectedMemory(null)} />
        </main>
      ) : null}
    </div>
  );
}

