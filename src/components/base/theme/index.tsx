"use client";

import dynamic from "next/dynamic";

const ThemeProvider = dynamic(() => import("@/hooks/use-theme"), {
  ssr: false,
});

export default function ThemeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
