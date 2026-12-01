export type Education = {
  title: string;
  detail: string;
  // Exibido como selo, ex.: "Em andamento".
  status?: string;
  icon: "graduation-cap" | "cpu";
};

const education: Education[] = [
  {
    title: "Engenharia de Software",
    detail: "Católica de Santa Catarina",
    status: "Em andamento",
    icon: "graduation-cap",
  },
  {
    title: "Aprendizagem Industrial",
    detail: "Tecnologia da Informação",
    icon: "cpu",
  },
];

export const about = {
  // O "." em laranja é adicionado pelo componente.
  headline:
    "Sou desenvolvedor de software e estudante de Engenharia de Software",
  description:
    "Atuo no desenvolvimento de aplicações corporativas e, por meio da Medeiros Dev, desenvolvo sites, sistemas web, APIs e automações personalizadas para transformar ideias em soluções digitais.",
  education,
};
