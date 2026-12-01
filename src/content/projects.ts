export type ProjectImage = {
  src: string;
  alt: string;
  device: "desktop" | "mobile";
  // Tamanho real do arquivo, quando difere do padrão em ProjectCapture.
  size?: { width: number; height: number };
};

export type ProjectCategory = "Projeto para cliente" | "Plataforma web";

export type ProjectStatus = "published" | "in-development";

export const projectStatusLabels: Record<ProjectStatus, string> = {
  published: "Publicado",
  "in-development": "Em desenvolvimento",
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  context: string;
  objective: string;
  // Só o que já funciona. O que falta fica em `upcomingFeatures`.
  features: string[];
  upcomingFeatures?: string[];
  // Versões curtas de `features`, exibidas como etiquetas no card da home.
  highlights: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  // Textos opcionais da galeria: aviso inicial e apresentação das telas mobile.
  galleryNote?: string;
  responsiveNote?: string;
  // Cor do topo das capturas mobile. Use quando a câmera da moldura cobrir
  // algum elemento (ver PhoneFrame).
  statusBarColor?: string;
  // Omitidos até haver confirmação: não preencha com estimativas.
  year?: string;
  technologies?: string[];
  // Só para projetos publicados.
  url?: string;
  hasPreview?: boolean;
};

// Texto da barra de endereço das molduras. Sem site publicado, não mostra
// domínio.
export function getFrameLabel(project: Project) {
  return project.url
    ? new URL(project.url).hostname.replace(/^www\./, "")
    : "em desenvolvimento";
}

export const projects: Project[] = [
  {
    slug: "arena-futmais",
    title: "Arena Futmais",
    category: "Projeto para cliente",
    status: "published",
    summary:
      "Site de uma arena de futebol society, com estrutura, eventos, galeria, horários e agendamento pelo WhatsApp.",
    context:
      "Site desenvolvido para a Arena Futmais, um espaço de futebol society que também recebe campeonatos e eventos.",
    objective:
      "Apresentar a estrutura e os eventos da arena, informar horários e localização e levar o visitante ao agendamento pelo WhatsApp.",
    features: [
      "Navegação por seções em uma única página",
      "Galeria de fotos com filtros por categoria",
      "Horários de funcionamento",
      "Perguntas frequentes",
      "Localização com link para o Google Maps",
      "Agendamento pelo WhatsApp",
    ],
    highlights: ["Galeria com filtros", "Horários", "FAQ", "WhatsApp"],
    cover: {
      src: "/projects/arena-futmais/cover.webp",
      alt: "Seção de apresentação do site da Arena Futmais, com a foto da fachada.",
      device: "desktop",
    },
    gallery: [
      {
        src: "/projects/arena-futmais/desktop-2.webp",
        alt: "Seção de horários e agendamento do site da Arena Futmais.",
        device: "desktop",
      },
      {
        src: "/projects/arena-futmais/desktop-3.webp",
        alt: "Seção de localização do site da Arena Futmais, com vista aérea.",
        device: "desktop",
      },
      {
        src: "/projects/arena-futmais/mobile-1.webp",
        alt: "Seção de apresentação do site da Arena Futmais em tela de celular.",
        device: "mobile",
      },
      {
        src: "/projects/arena-futmais/mobile-2.webp",
        alt: "Seção de horários do site da Arena Futmais em tela de celular.",
        device: "mobile",
      },
    ],
    url: "https://arenafutmais.com.br/",
    hasPreview: true,
  },
  {
    slug: "medeiros-climatizacao",
    title: "Medeiros Climatização",
    category: "Plataforma web",
    status: "in-development",
    summary:
      "Plataforma web para uma empresa de climatização, com apresentação de serviços, agendamentos, autenticação, área do cliente e painel administrativo. A solicitação de orçamentos está em desenvolvimento.",
    context:
      "Plataforma em desenvolvimento para a Medeiros Climatização, que oferece instalação, manutenção, limpeza e conserto de ar-condicionado.",
    objective:
      "Reunir em um só lugar a apresentação dos serviços, a solicitação de orçamentos e os agendamentos, com uma área para o cliente e um painel para a empresa.",
    features: [
      "Apresentação da empresa e dos serviços",
      "Solicitação de agendamento com data de preferência",
      "Definição e confirmação do horário pela empresa",
      "Cadastro, login e recuperação de senha",
      "Área do cliente para acompanhar as solicitações",
      "Painel administrativo para gerenciar as solicitações",
    ],
    upcomingFeatures: [
      "Solicitação de orçamentos pelo site",
      "Edição dos dados da conta pelo cliente",
    ],
    highlights: [
      "Agendamentos",
      "Autenticação",
      "Área do cliente",
      "Painel administrativo",
    ],
    cover: {
      src: "/projects/medeiros-climatizacao/cover.webp",
      alt: "Seção da página inicial da Medeiros Climatização com as quatro etapas do pedido ao atendimento.",
      device: "desktop",
      size: { width: 1408, height: 880 },
    },
    gallery: [
      {
        src: "/projects/medeiros-climatizacao/desktop-2.webp",
        alt: "Página de serviços, com instalação, manutenção, limpeza e higienização, e conserto.",
        device: "desktop",
        size: { width: 1440, height: 900 },
      },
      {
        src: "/projects/medeiros-climatizacao/desktop-3.webp",
        alt: "Tela de login, com campos de e-mail e senha e os recursos da área do cliente.",
        device: "desktop",
        size: { width: 1440, height: 900 },
      },
      {
        src: "/projects/medeiros-climatizacao/desktop-4.webp",
        alt: "Topo da área do cliente, com o botão de nova solicitação e o próximo atendimento confirmado.",
        device: "desktop",
        size: { width: 1280, height: 438 },
      },
      {
        src: "/projects/medeiros-climatizacao/desktop-5.webp",
        alt: "Trecho do painel administrativo, com indicadores e o início da lista de solicitações pendentes.",
        device: "desktop",
        size: { width: 1280, height: 322 },
      },
      {
        src: "/projects/medeiros-climatizacao/mobile-1.webp",
        alt: "Abertura da página inicial da Medeiros Climatização em tela de celular.",
        device: "mobile",
        size: { width: 390, height: 844 },
      },
      {
        src: "/projects/medeiros-climatizacao/mobile-2.webp",
        alt: "Área do cliente em tela de celular, com o próximo atendimento confirmado.",
        device: "mobile",
        size: { width: 390, height: 844 },
      },
    ],
    galleryNote:
      "Recortes de capturas reais do projeto. A área do cliente e o painel administrativo mostram dados de teste.",
    responsiveNote:
      "No celular, o conteúdo fica em uma coluna e a navegação passa para um menu. Abaixo, a página inicial e a área do cliente.",
    statusBarColor: "#12314d",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
