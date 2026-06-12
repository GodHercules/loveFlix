import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppShell } from "@/components/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOVEFLIX",
  description:
    "Experiência romântica premium em estilo streaming, feita para homenagear a história de Hercules e Ively."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#06070c] text-white antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
