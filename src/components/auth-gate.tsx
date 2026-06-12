"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { authContent } from "@/data/auth";
import { LoveMark } from "@/components/love-mark";

export function AuthGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const authed = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      return () => window.removeEventListener("storage", callback);
    },
    () => window.localStorage.getItem(authContent.storageKey) === "true",
    () => false
  );

  useEffect(() => {
    if (!authed && pathname !== "/login") {
      router.replace("/login");
    }

    if (authed && (pathname === "/login" || pathname === "/")) {
      router.replace("/home");
    }
  }, [authed, pathname, router]);

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-black text-white">
        <div className="space-y-3 text-center">
          <LoveMark size="sm" className="mx-auto" />
          <p className="text-sm text-white/55">Abrindo a experiência...</p>
        </div>
      </div>
    );
  }

  if (!authed && pathname !== "/login") {
    return null;
  }

  return <>{children}</>;
}
