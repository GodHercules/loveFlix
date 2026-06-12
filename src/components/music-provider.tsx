"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { mediaContent } from "@/data/media";

type MusicContextValue = {
  available: boolean;
  isPlaying: boolean;
  musicError: string | null;
  volume: number;
  pause: () => void;
  reveal: () => Promise<void>;
  setVolume: (value: number) => void;
  startMuted: () => Promise<void>;
  stop: () => void;
  toggle: () => Promise<void>;
};

const MusicContext = createContext<MusicContextValue | null>(null);

const MUSIC_ARMED_KEY = "loveflix-music-armed";

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicError, setMusicError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(0.7);
  const [armed, setArmed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.sessionStorage.getItem(MUSIC_ARMED_KEY) === "true";
  });
  const available = Boolean(mediaContent.music.enabled && mediaContent.music.src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = armed ? 0 : volume;
  }, [armed, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  function setVolume(value: number) {
    setVolumeState(value);
    const audio = audioRef.current;
    if (audio && !armed) {
      audio.volume = value;
    }
  }

  async function startMuted() {
    const audio = audioRef.current;
    if (!audio || !available) {
      return;
    }

    try {
      audio.muted = true;
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      setMusicError(null);
      setArmed(true);
      window.sessionStorage.setItem(MUSIC_ARMED_KEY, "true");
    } catch {
      setIsPlaying(false);
      setMusicError("O navegador bloqueou a reprodução automática. Toque novamente para iniciar.");
    }
  }

  async function reveal() {
    const audio = audioRef.current;
    if (!audio || !available) {
      return;
    }

    try {
      if (audio.paused) {
        await audio.play();
      }

      audio.muted = false;
      audio.volume = volume;
      setIsPlaying(true);
      setMusicError(null);
      setArmed(false);
      window.sessionStorage.removeItem(MUSIC_ARMED_KEY);
    } catch {
      setIsPlaying(false);
      setMusicError("O navegador bloqueou a reprodução automática. Toque novamente para iniciar.");
    }
  }

  function pause() {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.pause();
    setIsPlaying(false);
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio || !available) {
      return;
    }

    try {
      if (audio.paused) {
        audio.muted = false;
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
        setArmed(false);
        window.sessionStorage.removeItem(MUSIC_ARMED_KEY);
        setMusicError(null);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch {
      setIsPlaying(false);
      setMusicError("O navegador bloqueou a reprodução automática. Toque novamente para iniciar.");
    }
  }

  function stop() {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    audio.muted = false;
    setIsPlaying(false);
    setArmed(false);
    window.sessionStorage.removeItem(MUSIC_ARMED_KEY);
  }

  const value: MusicContextValue = {
    available,
    isPlaying,
    musicError,
    volume,
    pause,
    reveal,
    setVolume,
    startMuted,
    stop,
    toggle
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio ref={audioRef} src={available ? mediaContent.music.src : undefined} loop />
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const value = useContext(MusicContext);
  if (!value) {
    throw new Error("useMusic must be used within a MusicProvider");
  }

  return value;
}
