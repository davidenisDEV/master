import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { siteConfig } from "@/config/site-config";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/components/contexts/LanguageContext"; 

export const metadata: Metadata = {
  title: siteConfig.business.name + " | Backend, automação e dados",
  description: siteConfig.business.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {/* ENVOLVENDO A APLICAÇÃO COM O IDIOMA */}
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>

      </body>
    </html>
  );
}