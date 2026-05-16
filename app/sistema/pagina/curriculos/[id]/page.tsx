// app/sistema/pagina/curriculos/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { obterCurriculosDoStorage, Curriculo } from "@/data/mockCurriculos";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

export default function DetalhesCurriculoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const [curriculo, setCurriculo] = useState<Curriculo | null>(null);

  useEffect(() => {
    if (!id) return;
    setCurriculo(obterCurriculosDoStorage().find((c) => c.id === id) ?? null);
  }, [id]);

  if (!curriculo) {
    return (
      <div className="text-center py-20">
        <p className="text-xl font-medium text-red-500">Currículo não encontrado.</p>
        <Link href="/sistema/pagina/curriculos">
          <Button className="mt-4">Voltar para a Lista</Button>
        </Link>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleExcluir = () => {
    toast.error("Ação de exclusão simulada com sucesso!");
    router.push("/sistema/pagina/curriculos");
  };

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-6 max-w-4xl">
      {/* Menu de Ações Superior (Esconde na impressão) */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-slate-100 p-4 rounded-xl print:hidden">
        <Link href="/sistema/pagina/curriculos">
          <Button variant="ghost">← Voltar para Lista</Button>
        </Link>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-green-600 hover:bg-green-700 text-white">
            🖨️ Imprimir / Salvar PDF
          </Button>
          <Button onClick={handleExcluir} variant="destructive">
            🗑️ Excluir Candidato
          </Button>
        </div>
      </div>

      {/* Modelo de Impressão do Currículo */}
      <Card className="shadow-lg border-t-8 border-indigo-600 bg-white text-black min-h-[297mm] p-8 md:p-12 print:border-0 print:shadow-none print:p-0">
        <div className="space-y-6">
          {/* Cabeçalho */}
          <div className="border-b pb-6 flex justify-between items-start gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900">{curriculo.nome}</h1>
              <p className="text-xl text-indigo-600 font-semibold">{curriculo.cargo}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm pt-2 text-slate-600 font-medium">
                <span>📧 {curriculo.email}</span>
                <span>📞 {curriculo.telefone}</span>
              </div>
            </div>
            {curriculo.fotoUrl && (
              <img src={curriculo.fotoUrl} alt={curriculo.nome} className="w-24 h-24 rounded-lg object-cover border bg-slate-50" />
            )}
          </div>

          {/* Resumo */}
          <div className="space-y-2">
            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-900">Resumo Profissional</h2>
            <p className="text-sm md:text-base leading-relaxed whitespace-pre-line text-slate-700">{curriculo.resumo}</p>
          </div>

          {/* Habilidades */}
          <div className="space-y-2">
            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-900">Habilidades Técnicas</h2>
            <p className="text-sm md:text-base leading-relaxed whitespace-pre-line text-slate-700">{curriculo.habilidades}</p>
          </div>

          {/* Experiência */}
          <div className="space-y-2">
            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-900">Experiência Profissional</h2>
            <div className="space-y-4">
              {curriculo.experiencias.map((exp, index) => (
                <div key={index} className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">{exp.cargoEmpresa} • {exp.empresa}</p>
                  <p className="text-xs text-slate-500">{exp.periodo}</p>
                  <p className="text-sm leading-relaxed text-slate-700">{exp.descricao}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Formação */}
          <div className="space-y-2">
            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-900">Formação Acadêmica</h2>
            <div className="space-y-4">
              {curriculo.formacoes.map((form, index) => (
                <div key={index}>
                  <p className="text-sm font-semibold text-slate-900">{form.curso}</p>
                  <p className="text-xs text-slate-500">{form.instituicao} • {form.anoConclusao}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </main>
  );
}