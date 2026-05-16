// components/Header.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 text-white border-b border-slate-800/60 print:hidden shadow-md">
         <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-2">
          <Badge className="bg-indigo-500 hover:bg-indigo-600 px-3 py-1 text-sm rounded-full">
            Novidade: Gerador de PDFs Inteligente
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Gerenciador de Currículos
          </h1>
          
          <div className="pt-4 flex justify-center gap-4">
            <Link href="/sistema/pagina/curriculos">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 font-semibold text-white px-8">
                Base de Curriculos
              </Button>
            </Link>
            <Link href="/sistema/pagina/curriculos/novo">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 font-semibold text-white px-8">
                Cadastrar Novo Currículo
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </header>
  );
}