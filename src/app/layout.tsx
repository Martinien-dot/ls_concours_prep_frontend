import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/context/AuthContext";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LS Prep - Plateforme de Concours",
  description: "Plateforme Mobile-First de Préparation aux Concours",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      {/* On utilise bg-slate-50 pour un fond ultra-clair et propre */}
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Header />

            {/* 
              CORRECTION MAJEURE ICI : 
              - max-w-7xl au lieu de max-w-4xl pour que ça prenne bien la place sur PC.
              - px-4 sm:px-6 lg:px-8 pour avoir de belles marges sur les côtés.
              - pt-6 sm:pt-10 pour aérer le haut de la page.
            */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-12 pt-6 sm:pt-10">
              {children}
            </main>

            <BottomNav />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}