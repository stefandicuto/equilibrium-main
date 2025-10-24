"use client";
import { PropsWithChildren, useEffect } from "react";

export type ThemeConfig = { primary?: string; bg?: string; baseFontPx?: number };

export default function ThemeProvider({ children, config }: PropsWithChildren<{ config?: ThemeConfig }>) {
  useEffect(() => {
    const c = { primary: "#fa5d89", bg: "#fefaf1", baseFontPx: 16, ...(config ?? {}) };
    document.documentElement.style.setProperty("--primary", c.primary!);
    document.documentElement.style.setProperty("--bg", c.bg!);
    const greeting = document.getElementById("greeting");
    const mainDesc = document.getElementById("main-description");
    if (greeting) (greeting as HTMLElement).style.fontSize = `${(c.baseFontPx ?? 16) * 3.5}px`;
    if (mainDesc) (mainDesc as HTMLElement).style.fontSize = `${(c.baseFontPx ?? 16) * 1.25}px`;
  }, [config]);

  return <>{children}</>;
}
