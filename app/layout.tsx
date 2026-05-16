// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Header from "../components/header";
import Footer from "../components/footer";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Currículo Hub",
  description: "Gere seu currículo profissional de forma simples",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      {/* Adicionamos h-full nas tags estruturais para o footer fixar embaixo se a página tiver pouco conteúdo */}
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50`}>
        
        <Header /> 
        
        {/* O container principal ganha flex-1 para empurrar o footer para o final da tela */}
        <div className="flex-1">
          {children}
        </div>
        
        <Footer /> {/* 👈 O FOOTER FICA AQUI, NO FINAL DE TUDO */}
        
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}