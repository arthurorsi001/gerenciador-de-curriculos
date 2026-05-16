// components/Footer.tsx
"use client";

import Link from "next/link";

export default function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-white border-t border-slate-800/60 print:hidden mt-auto">
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white py-20 px-4 text-center">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* COLUNA 1: Identidade Visual (Mesmo padrão do Header) */}
          <div>
            <Link href="/" className="font-extrabold text-lg tracking-tight text-indigo-400 hover:opacity-90 transition-opacity">
              Gerenciador de <span className="text-purple-500">Currículos</span>
            </Link>
            <p className="text-xs text-slate-400 mt-2">
              Sua plataforma inteligente para organização e exportação de currículos profissionais.
            </p>
          </div>

          {/* COLUNA 2: Links Secundários de Navegação */}
          <div className="flex flex-col space-y-2 text-sm">
            <span className="font-semibold text-slate-300 text-xs uppercase tracking-wider">Navegação</span>
            <Link href="/" className="text-slate-400 hover:text-white transition-colors">
              Página Inicial (Home)
            </Link>
            <Link href="/sistema/paginas/curriculos" className="text-slate-400 hover:text-white transition-colors">
              Lista de Currículos
            </Link>
          </div>

          {/* COLUNA 3: Contatos solicitados */}
          <div className="flex flex-col space-y-2 text-sm">
            <span className="font-semibold text-slate-300 text-xs uppercase tracking-wider">Contato & Suporte</span>
            <a 
              href="mailto:sistemadecurriculos@curriculos.com" 
              className="text-slate-400 hover:text-indigo-400 transition-colors break-all"
            >
              📧 sistemadecurriculos@curriculos.com
            </a>
            <a 
              href="tel:12345678910" 
              className="text-slate-400 hover:text-indigo-400 transition-colors"
            >
              📞 (12) 34567-8910
            </a>
          </div>

        </div>

        {/* Linha de Direitos Autorais inferior */}
        <div className="border-t border-slate-800/40 mt-8 pt-4 text-center text-xs text-slate-500">
          © {anoAtual} Gerenciador de Currículos. Todos os direitos reservados.
        </div>
      </div>
      </section>
    </footer>
  );
}