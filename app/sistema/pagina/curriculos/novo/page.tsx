// app/sistema/paginas/curriculos/novo/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, FieldErrors, Resolver, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import { curriculoSchema, CurriculoFormData } from "@/schemas/curriculo";
import { adicionarCurriculoAoStorage, Experiencia } from "@/data/mockCurriculos";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NovoCurriculoPage() {
  const router = useRouter();
  const [fotoNome, setFotoNome] = useState<string>("");
  const [carregandoFoto, setCarregandoFoto] = useState(false);

  const { register, control, handleSubmit, setValue, formState: { errors, isValid } } = useForm<CurriculoFormData>({
    resolver: yupResolver(curriculoSchema) as Resolver<CurriculoFormData>,
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      experiencias: [{ empresa: "", cargoEmpresa: "", periodo: "", descricao: "" }],
      formacoes: [{ instituicao: "", curso: "", anoConclusao: "" }]
    }
  });

  const [cpfValue, setCpfValue] = useState<string>("");
  const [telefoneValue, setTelefoneValue] = useState<string>("");

  const formatCPF = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatTelefone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10) {
      return digits.replace(/^(\d{2})(\d{0,4})(\d{0,4})$/, "($1) $2-$3").trim().replace(/-$/, "");
    }

    return digits.replace(/^(\d{2})(\d{5})(\d{0,4})$/, "($1) $2-$3").trim().replace(/-$/, "");
  };

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setCpfValue(formatted);
    setValue("cpf", formatted, { shouldValidate: true, shouldDirty: true });
  };

  const handleTelefoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatTelefone(e.target.value);
    setTelefoneValue(formatted);
    setValue("telefone", formatted, { shouldValidate: true, shouldDirty: true });
  };

  // Configuração dos Arrays Dinâmicos (React Hook Form)
  const { fields: camposExp, append: adicionarExp, remove: removerExp } = useFieldArray({
    control,
    name: "experiencias"
  });

  const { fields: camposForm, append: adicionarForm, remove: removerForm } = useFieldArray({
    control,
    name: "formacoes"
  });

  // Upload Fake apontando para a pasta public do projeto
  const handleFakeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCarregandoFoto(true);
      const nomeDoArquivo = e.target.files[0].name;
      
      setTimeout(() => {
        // Simulamos que salvamos o arquivo dentro da pasta public/
        setFotoNome(`/public/${nomeDoArquivo}`);
        setCarregandoFoto(false);
        toast.success("Foto vinculada à pasta public do projeto (Simulação)!");
      }, 1000);
    }
  };

  const normalizeExperiencias = (experiencias?: CurriculoFormData["experiencias"]): Experiencia[] => {
    return (experiencias ?? [])
      .filter((exp): exp is { empresa: string; cargoEmpresa: string; periodo: string; descricao: string } =>
        Boolean(exp?.empresa || exp?.cargoEmpresa || exp?.periodo || exp?.descricao)
      )
      .map((exp) => ({
        empresa: exp.empresa ?? "",
        cargoEmpresa: exp.cargoEmpresa ?? "",
        periodo: exp.periodo ?? "",
        descricao: exp.descricao ?? ""
      }));
  };

  const onSubmit: SubmitHandler<CurriculoFormData> = (data) => {
    const curriculoParaSalvar = {
      ...data,
      experiencias: normalizeExperiencias(data.experiencias),
      formacoes: data.formacoes ?? [],
      fotoUrl: fotoNome || "/avatar-default.png"
    };

    adicionarCurriculoAoStorage(curriculoParaSalvar);

    toast.success("Candidato cadastrado e salvo no LocalStorage!");
    router.push("/sistema/pagina/curriculos");
  };

  const onError = (errors: FieldErrors<CurriculoFormData>) => {
    if (Object.keys(errors).length > 0) {
      toast.error("Corrija os campos obrigatórios e insira pelo menos 50 caracteres onde for necessário.");
    }
  };

  return (
    <main className="container mx-auto p-4 md:p-8 max-w-3xl">
      <Card className="shadow-md border-t-4 border-indigo-600 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl font-extrabold text-slate-900">
            Cadastrar Novo <span className="text-purple-600">Candidato</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-6">
            
            {/* Seção Upload Fake na pasta Public */}
            <div className="bg-slate-50 p-4 rounded-lg border border-dashed border-slate-300 text-center space-y-2">
              <Label htmlFor="foto" className="cursor-pointer font-semibold text-slate-700 block">
                {carregandoFoto ? "Processando..." : "📷 Upload de Imagem (Diretório public/)"}
              </Label>
              <Input id="foto" type="file" accept="image/*" onChange={handleFakeUpload} className="hidden" />
              {fotoNome && (
                <p className="text-xs font-mono text-green-600 bg-green-50 p-2 rounded">
                  Caminho gerado: {fotoNome}
                </p>
              )}
            </div>

            {/* Dados Básicos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nome">Nome Completo</Label>
                <Input id="nome" {...register("nome")} placeholder="Ex: Maria Oliveira" />
                {errors.nome && <p className="text-destructive text-sm mt-1">{errors.nome.message}</p>}
              </div>
              <div>
                <Label htmlFor="cargo">Cargo Desejado</Label>
                <Input id="cargo" {...register("cargo")} placeholder="Ex: Desenvolvedor React" />
                {errors.cargo && <p className="text-destructive text-sm mt-1">{errors.cargo.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" {...register("email")} placeholder="maria@email.com" />
                {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  {...register("telefone")}
                  value={telefoneValue}
                  onChange={handleTelefoneChange}
                  placeholder="(11) 99999-9999"
                />
                {errors.telefone && <p className="text-destructive text-sm mt-1">{errors.telefone.message}</p>}
              </div>
              <div>
                <Label htmlFor="cpf">CPF</Label>
                <Input
                  id="cpf"
                  {...register("cpf")}
                  value={cpfValue}
                  onChange={handleCpfChange}
                  placeholder="000.000.000-00"
                />
                {errors.cpf && <p className="text-destructive text-sm mt-1">{errors.cpf.message}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="habilidades">Habilidades Técnicas</Label>
              <Input id="habilidades" {...register("habilidades")} placeholder="JavaScript, React, Node.js, CSS" />
              <p className="text-xs text-slate-400 mt-1">Separe os termos por vírgula.</p>
              {errors.habilidades && <p className="text-destructive text-sm mt-1">{errors.habilidades.message}</p>}
            </div>

            <div>
              <Label htmlFor="resumo">Resumo Profissional</Label>
              <Textarea id="resumo" {...register("resumo")} placeholder="Fale brevemente sobre sua trajetória..." rows={3} />
              {errors.resumo && <p className="text-destructive text-sm mt-1">{errors.resumo.message}</p>}
            </div>

            {/* SEÇÃO DINÂMICA: EXPERIÊNCIAS PROFISSIONAIS */}
            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-lg">💼 Experiências Profissionais</h3>
                <Button 
                  type="button" 
                  size="sm" 
                  onClick={() => adicionarExp({ empresa: "", cargoEmpresa: "", periodo: "", descricao: "" })}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  ＋ Adicionar Empresa
                </Button>
              </div>
              {errors.experiencias?.message && <p className="text-destructive text-sm">{errors.experiencias.message}</p>}

              {camposExp.map((item, index) => (
                <div key={item.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Label>Empresa</Label>
                      <Input {...register(`experiencias.${index}.empresa` as const)} placeholder="Nome da Empresa" />
                      {errors.experiencias?.[index]?.empresa && <p className="text-destructive text-xs mt-1">{errors.experiencias[index]?.empresa?.message}</p>}
                    </div>
                    <div>
                      <Label>Cargo Exercido</Label>
                      <Input {...register(`experiencias.${index}.cargoEmpresa` as const)} placeholder="Ex: Analista Pleno" />
                      {errors.experiencias?.[index]?.cargoEmpresa && <p className="text-destructive text-xs mt-1">{errors.experiencias[index]?.cargoEmpresa?.message}</p>}
                    </div>
                    <div>
                      <Label>Período</Label>
                      <Input {...register(`experiencias.${index}.periodo` as const)} placeholder="Ex: 2022 - 2024" />
                      {errors.experiencias?.[index]?.periodo && <p className="text-destructive text-xs mt-1">{errors.experiencias[index]?.periodo?.message}</p>}
                    </div>
                  </div>
                  <div>
                    <Label>Descrição das Atividades</Label>
                    <Textarea {...register(`experiencias.${index}.descricao` as const)} placeholder="O que você fazia lá..." rows={2} />
                    {errors.experiencias?.[index]?.descricao && <p className="text-destructive text-xs mt-1">{errors.experiencias[index]?.descricao?.message}</p>}
                  </div>
                  {camposExp.length > 1 && (
                    <Button 
                      type="button" 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => removerExp(index)}
                      className="absolute top-2 right-2 px-2 py-1 h-auto text-xs"
                    >
                      Remover
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* SEÇÃO DINÂMICA: FORMAÇÃO ACADÊMICA */}
            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-lg">🎓 Formações Acadêmicas</h3>
                <Button 
                  type="button" 
                  size="sm" 
                  onClick={() => adicionarForm({ instituicao: "", curso: "", anoConclusao: "" })}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  ＋ Adicionar Formação
                </Button>
              </div>
              {errors.formacoes?.message && <p className="text-destructive text-sm">{errors.formacoes.message}</p>}

              {camposForm.map((item, index) => (
                <div key={item.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Label>Instituição de Ensino</Label>
                    <Input {...register(`formacoes.${index}.instituicao` as const)} placeholder="Ex: USP, Harvard..." />
                    {errors.formacoes?.[index]?.instituicao && <p className="text-destructive text-xs mt-1">{errors.formacoes[index]?.instituicao?.message}</p>}
                  </div>
                  <div>
                    <Label>Nome do Curso</Label>
                    <Input {...register(`formacoes.${index}.curso` as const)} placeholder="Ex: Bacharel em Computação" />
                    {errors.formacoes?.[index]?.curso && <p className="text-destructive text-xs mt-1">{errors.formacoes[index]?.curso?.message}</p>}
                  </div>
                  <div>
                    <Label>Ano de Conclusão</Label>
                    <Input {...register(`formacoes.${index}.anoConclusao` as const)} placeholder="Ex: 2024" />
                    {errors.formacoes?.[index]?.anoConclusao && <p className="text-destructive text-xs mt-1">{errors.formacoes[index]?.anoConclusao?.message}</p>}
                  </div>
                  {camposForm.length > 1 && (
                    <Button 
                      type="button" 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => removerForm(index)}
                      className="absolute top-2 right-2 px-2 py-1 h-auto text-xs"
                    >
                      Remover
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Botões do Formulário */}
            <div className="flex gap-4 pt-4 border-t">
              <Button type="button" variant="outline" className="w-1/3" onClick={() => router.push("/sistema/pagina/curriculos")}>
                Cancelar
              </Button>
              <Button
                type="submit"
                size="lg"
                disabled={!isValid}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-white px-8"
              >
                Salvar Cadastro
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </main>
  );
}