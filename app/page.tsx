// app/page.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <main className="min-h-[80vh] bg-slate-50">
      {/* Hero Section */}



      {/* Seção de Benefícios */}
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Por que usar o Currículo Hub?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-indigo-600">✨ Padronização Visual</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">
              Todos os currículos exportados seguem uma estrutura limpa, moderna e otimizada para leitura de recrutadores (ATS).
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-indigo-600">📁 Gestão Centralizada</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">
              Esqueça dezenas de arquivos DOCX espalhados. Visualize todos os candidatos cadastrados em uma única lista organizada.
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-indigo-600">🖨️ Exportação Pronta para PDF</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">
              Gere versões para impressão ou salve como arquivo PDF usando folhas de estilo otimizadas que escondem menus desnecessários.
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}