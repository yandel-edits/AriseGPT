import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AriseGPT · SYSTEM — Fase 0: Plan",
  description:
    "AriseGPT (created by yandel.edits) — Fase 0: arquitectura, modelos, video con Higgsfield/Kling, amenazas, costos y riesgos.",
};

// Aplica el tema guardado antes de pintar para evitar parpadeos.
const themeScript = `(function(){try{var m=localStorage.getItem('arise-theme')||'auto';var t=m;if(m==='auto'){var h=new Date().getHours();t=(h>=7&&h<19)?'living':'system';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-theme="living" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
