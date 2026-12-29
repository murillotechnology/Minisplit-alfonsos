import type { CSSProperties, ReactNode } from "react";
import { siteConfig as s } from "@/config/siteConfig";
import "./globals.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang={s.language}>
    <body style={{ "--brand": s.colors.primary, "--accent": s.colors.accent, "--paper": s.colors.paper } as CSSProperties}>
      {children}
    </body>
  </html>;
}
