// app/sistema/paginas/curriculos/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { obterCurriculosDoStorage, Curriculo } from "@/data/mockCurriculos";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ListaCurriculosPage() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([]);

  // Carrega os dados do localStorage de forma segura no lado do cliente
  useEffect(() => {
    setCurriculos(obterCurriculosDoStorage());
  }, []);

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-6 flex-1 bg-slate-50">
      
      {/* Cabeçalho da Seção interna */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Banco de <span className="text-purple-600">Currículos</span>
          </h1>
          <p className="text-slate-500 text-sm">
            Gerencie e visualize os profissionais cadastrados no sistema através do LocalStorage
          </p>
        </div>
        
      </div>

      {/* Grid de Cards */}
      {curriculos.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
          <p className="text-slate-500 font-medium">Nenhum currículo cadastrado no sistema ainda.</p>
          <Link href="/sistema/pagina/curriculos/novo" className="inline-block mt-4">
            <Button variant="outline" className="text-indigo-600 border-indigo-200 hover:bg-indigo-50">
              Cadastrar o Primeiro
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curriculos.map((curr) => (
            <Card 
              key={curr.id} 
              className="flex flex-col justify-between hover:shadow-lg transition-all border-l-4 border-l-indigo-600 bg-white"
            >
              {/* Header do Card com Foto Fake */}
              <CardHeader className="flex flex-row items-center gap-4 pb-3">
                {curr.fotoUrl && curr.fotoUrl !== "/avatar-default.png" ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden border bg-slate-100 flex items-center justify-center text-[10px] text-slate-400 font-mono text-center px-1 break-all">
                    {/* Como é uma simulação de imagem local na public, exibimos o indicador visual */}
                    📷 public
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                    {curr.nome.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="overflow-hidden">
                  <CardTitle className="text-lg font-bold text-slate-800 truncate">{curr.nome}</CardTitle>
                  <p className="text-sm font-medium text-purple-600 truncate">{curr.cargo}</p>
                </div>
              </CardHeader>

              {/* Corpo do Card com o Resumo Profissional */}
              <CardContent className="space-y-3 flex-1">
                <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {curr.resumo}
                </p>
                
                {/* Exibição sutil das habilidades em formato de Badges do shadcn */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {curr.habilidades.split(",").slice(0, 3).map((hab: string, idx: number) => (
                    <Badge key={idx} variant="secondary" className="bg-slate-100 text-slate-600 text-[10px] font-normal">
                      {hab.trim()}
                    </Badge>
                  ))}
                  {curr.habilidades.split(",").length > 3 && (
                    <span className="text-[10px] text-slate-400 font-medium self-center ml-1">
                      +{curr.habilidades.split(",").length - 3}
                    </span>
                  )}
                </div>
              </CardContent>

              {/* Rodapé do Card com link para a rota dinâmica */}
              <CardFooter className="pt-0">
                <Link href={`/sistema/pagina/curriculos/${curr.id}`} className="w-full">
                  <Button 
                    variant="outline" 
                    className="w-full text-indigo-600 border-indigo-100 hover:text-indigo-700 hover:bg-indigo-50/50 font-medium"
                  >
                    Ver Detalhes / Gestão
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}