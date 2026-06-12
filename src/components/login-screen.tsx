"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Lock, User } from "lucide-react";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { authContent } from "@/data/auth";
import { LoveMark } from "@/components/love-mark";
import { useMusic } from "@/components/music-provider";
import { settings } from "@/data/settings";

export function LoginScreen() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const { startMuted } = useMusic();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    const isAuthed = window.localStorage.getItem(authContent.storageKey) === "true";
    if (isAuthed) {
      router.replace("/home");
    }
  }, [router]);

  useEffect(() => {
    if (!showIntro) {
      return;
    }

    const timer = window.setTimeout(() => {
      router.replace("/home");
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [router, showIntro]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password.trim() === authContent.password) {
      window.localStorage.setItem(authContent.storageKey, "true");
      window.sessionStorage.setItem("loveflix-home-ready", "true");
      void startMuted();
      setError(null);
      setShowIntro(true);
      return;
    }

    setError("Senha incorreta. Tente novamente.");
  }

  if (!mounted) {
    return (
      <div className="grid min-h-screen place-items-center bg-black text-white">
        <div className="space-y-3 text-center">
          <LoveMark size="sm" className="mx-auto" />
          <p className="text-sm text-white/55">Carregando login...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(229,9,20,0.14),transparent_30%),linear-gradient(180deg,#000_0%,#050505_100%)]" />
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/assets/photo-4.jpg"
          alt="Fundo de login"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="px-5 py-5 sm:px-8">
          <LoveMark size="sm" />
        </header>

        <AnimatePresence mode="wait">
          {showIntro ? (
            <motion.div
              key="intro"
              className="relative flex flex-1 items-center justify-center overflow-hidden px-6 pb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black" />
              <motion.div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[42rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,rgba(229,9,20,0.02),rgba(229,9,20,0.55),rgba(229,9,20,0.02))] blur-3xl"
                initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: -7 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgba(229,9,20,0.92),transparent)]"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
              <div className="relative z-10 text-center">
                <motion.div
                  className="mb-6 flex items-center justify-center"
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 12, scale: 0.18, filter: "blur(18px)" }
                  }
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                  }
                  transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
                >
                  <LoveMark
                    size="lg"
                    showWordmark={false}
                    className="shadow-[0_24px_100px_rgba(229,9,20,0.44)]"
                  />
                </motion.div>
                <motion.p
                  className="mt-4 text-xs uppercase tracking-[0.42em] text-white/32"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 1.1 }}
                >
                  {settings.siteName}
                </motion.p>
              </div>
            </motion.div>
          ) : (
            <div key="form" className="flex flex-1 items-center justify-center px-5 pb-10">
              <div className="w-full max-w-md rounded-[20px] border border-white/10 bg-black/72 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-8">
                <div className="mb-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">
                    Entrada restrita
                  </p>
                  <h1 className="text-3xl font-black tracking-[-0.05em] text-white">
                    Quem está assistindo?
                  </h1>
                  <p className="text-sm leading-6 text-white/60">
                    Selecione o perfil já definido e digite a senha para entrar na experiência.
                  </p>
                </div>

                <div className="mb-6 flex items-center gap-3 rounded-[14px] border border-white/8 bg-white/5 p-4">
                  <div className="grid h-12 w-12 place-items-center rounded-[10px] bg-[#e50914] text-white">
                    <User className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">Usuário</p>
                    <p className="truncate text-base font-semibold text-white">
                      {authContent.profileName}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-white/72">Senha</span>
                    <div className="flex items-center gap-3 rounded-[12px] border border-white/10 bg-black/40 px-4 py-3 focus-within:border-white/25">
                      <Lock className="h-4 w-4 text-white/35" />
                      <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Digite a senha"
                        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"
                        autoComplete="current-password"
                      />
                    </div>
                  </label>

                  {error ? (
                    <p className="text-sm text-[#ff9aa6]">{error}</p>
                  ) : (
                    <p className="text-xs leading-5 text-white/45">
                      Dica: a senha é a data que marcou o começo de tudo.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#e50914] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#f40612]"
                  >
                    Entrar
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="mt-6 flex items-center justify-between text-xs text-white/45">
                  <span>Perfil principal bloqueado</span>
                  <span>{settings.siteName}</span>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
