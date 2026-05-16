import * as yup from "yup";

export const curriculoSchema = yup.object({
  nome: yup.string().required("Nome é obrigatório"),
  cargo: yup.string().required("Cargo é obrigatório"),
  email: yup.string().email("E-mail inválido").required("E-mail é obrigatório"),
  telefone: yup.string().required("Telefone é obrigatório"),
  cpf: yup.string().required("CPF é obrigatório"),
  resumo: yup.string().required("Resumo é obrigatório").min(50, "O resumo profissional deve ter ao menos 50 caracteres"),
  habilidades: yup.string().required("Habilidades são obrigatórias").min(50, "As habilidades técnicas devem ter ao menos 50 caracteres"),
  experiencias: yup.array().of(
    yup.object({
      empresa: yup.string(),
      cargoEmpresa: yup.string(),
      periodo: yup.string(),
      descricao: yup.string(),
    }).test(
      "experiencia-preenchida-ou-vazia",
      "Preencha todos os campos da experiência ou deixe todos em branco",
      (value) => {
        if (!value) return true;
        const hasAnyValue = [value.empresa, value.cargoEmpresa, value.periodo, value.descricao].some(Boolean);
        if (!hasAnyValue) return true;
        return [value.empresa, value.cargoEmpresa, value.periodo, value.descricao].every(Boolean);
      }
    )
  ).notRequired(),
  formacoes: yup.array().of(
    yup.object({
      instituicao: yup.string().required("Instituição é obrigatória"),
      curso: yup.string().required("Curso é obrigatório"),
      anoConclusao: yup.string().required("Ano de conclusão é obrigatório"),
    })
  ).required("Formações são obrigatórias"),
});

export type CurriculoFormData = yup.InferType<typeof curriculoSchema>;
