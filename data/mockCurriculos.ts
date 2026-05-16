// data/mockCurriculos.ts
export interface Experiencia {
  empresa: string;
  cargoEmpresa: string;
  periodo: string;
  descricao: string;
}

export interface Formacao {
  instituicao: string;
  curso: string;
  anoConclusao: string;
}

export interface Curriculo {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  habilidades: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  fotoUrl?: string;
}

// Função utilitária para pegar os currículos salvos no navegador
export const obterCurriculosDoStorage = (): Curriculo[] => {
  if (typeof window === "undefined") return [];
  const dados = localStorage.getItem("curriculo_hub_dados");
  if (!dados) {
    // Dados iniciais padrão se o localStorage estiver vazio
    const dadosIniciais: Curriculo[] = [
      {
        id: "1",
        nome: "Ana Souza",
        cargo: "Desenvolvedora Frontend Senior",
        email: "ana.souza@email.com",
        telefone: "(11) 98888-7777",
        cpf: "123.456.789-00",
        resumo: "Profissional com mais de 5 anos de experiência em React e Next.js.",
        habilidades: "React, Next.js, TypeScript, Tailwind CSS, Shadcn/ui",
        experiencias: [{ empresa: "Tech SaaS", cargoEmpresa: "Dev Frontend", periodo: "2021 - Presente", descricao: "Criação de painéis corporativos" }],
        formacoes: [{ instituicao: "FIAP", curso: "Análise de Sistemas", anoConclusao: "2020" }],
        fotoUrl: "/avatar-default.png"
      }
    ];
    localStorage.setItem("curriculo_hub_dados", JSON.stringify(dadosIniciais));
    return dadosIniciais;
  }
  return JSON.parse(dados);
};

export const adicionarCurriculoAoStorage = (curriculo: Omit<Curriculo, "id">) => {
  const listaAtual = obterCurriculosDoStorage();
  const novo: Curriculo = {
    id: String(listaAtual.length + 1),
    ...curriculo
  };
  listaAtual.push(novo);
  localStorage.setItem("curriculo_hub_dados", JSON.stringify(listaAtual));
  return novo;
};