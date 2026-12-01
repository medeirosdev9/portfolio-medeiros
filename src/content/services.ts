// Cada chave corresponde a um ícone Lucide em Services.tsx.
export type ServiceIcon = "globe" | "layers" | "braces" | "workflow";

export type Service = {
  title: string;
  description: string;
  icon: ServiceIcon;
};

export const servicesIntro =
  "Do site institucional ao sistema completo: soluções web sob medida, do frontend ao backend.";

// Os mesmos quatro serviços divulgados no Instagram da Medeiros Dev.
export const services: Service[] = [
  {
    title: "Sites e Landing Pages",
    description:
      "Desenvolvimento de sites institucionais, páginas de vendas, portfólios e landing pages responsivas, com foco em desempenho e presença digital.",
    icon: "globe",
  },
  {
    title: "Sistemas Web e Plataformas",
    description:
      "Desenvolvimento de sistemas personalizados, plataformas digitais, painéis administrativos e soluções para gerenciamento de negócios.",
    icon: "layers",
  },
  {
    title: "APIs e Integrações",
    description:
      "Desenvolvimento de APIs e integração entre sistemas, serviços externos e bancos de dados.",
    icon: "braces",
  },
  {
    title: "Automações e Soluções Personalizadas",
    description:
      "Automatização de processos, redução de tarefas manuais e desenvolvimento de soluções sob medida para cada negócio.",
    icon: "workflow",
  },
];
