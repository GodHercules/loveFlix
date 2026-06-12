"use client";

import type { ReactNode } from "react";

import { MusicProvider } from "@/components/music-provider";

export function AppShell({ children }: { children: ReactNode }) {
  return <MusicProvider>{children}</MusicProvider>;
}
