import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/onest";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealRoot } from "@/components/RevealRoot";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Sign } from "@/components/graphics";

export const metadata: Metadata = {
  title: { default: "ULKA — игровая платформа метанавыков для детей 10–14 лет", template: "%s · ULKA" },
  description:
    "Вы знаете оценки ребёнка. Узнайте его силу. Первая миссия ULKA — игра по интересам, после которой родитель видит карту сил ребёнка. Без оценок и регистрации.",
  openGraph: { title: "ULKA — узнайте силу своего ребёнка", description: "Игровая платформа метанавыков для детей 10–14 лет.", locale: "ru_RU", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FFFFFF" };

const bootScript = `try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('ulka-splash')){d.classList.add('no-splash')}else{sessionStorage.setItem('ulka-splash','1')}}catch(e){document.documentElement.classList.add('js','no-splash')}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <div className="splash" aria-hidden="true">
          <Sign />
        </div>
        <a href="#main" className="skip-link">
          К содержимому
        </a>
        <Header />
        <ScrollProgress />
        <main id="main">{children}</main>
        <Footer />
        <RevealRoot />
      </body>
    </html>
  );
}
