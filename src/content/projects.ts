export type ProjectImage = {
  src: string;
  alt: string;
  device: "desktop" | "mobile";
  // Tamanho real do arquivo, quando difere do padrão em ProjectCapture.
  size?: { width: number; height: number };
};

export type ProjectCategory = "Projeto para cliente" | "Plataforma web";

export type ProjectStatus = "published" | "in-development";

export type ProjectMetric = {
  value: string;
  // Escala exibida ao lado do valor, como "/100". Omitida em notas como "A+".
  outOf?: string;
  label: string;
};

// Medições pontuais: a nota de rodapé registra a data e as fontes, porque os
// valores podem mudar em medições futuras.
export type ProjectResults = {
  description: string;
  metrics: ProjectMetric[];
  details: string[];
  note: string;
};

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
  // Só com medições verificadas.
  results?: ProjectResults;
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
      "Site institucional de uma arena de futebol society, desenvolvido com foco em experiência do usuário, desempenho e conversão de visitantes em clientes.",
    context:
      "Site oficial da Arena Futmais, um espaço de futebol society que também recebe campeonatos e eventos. Em dezembro de 2026, o site passou por uma modernização completa, publicada como uma nova versão.",
    objective:
      "Apresentar a estrutura, os eventos e os horários da arena com uma experiência rápida e acessível em qualquer dispositivo, levando o visitante ao agendamento pelo WhatsApp.",
    features: [
      "Identidade visual esportiva",
      "Interface responsiva, com animações e microinterações",
      "Galeria interativa com filtros por categoria e lightbox",
      "Indicador do horário habitual de funcionamento, sem relação com a disponibilidade de reservas",
      "Agendamento pelo WhatsApp e localização no Google Maps",
      "Imagens otimizadas em WebP e AVIF",
      "Cuidados com SEO, acessibilidade, desempenho e segurança",
    ],
    highlights: [
      "Design responsivo",
      "Galeria interativa",
      "Integração WhatsApp",
      "SEO otimizado",
    ],
    cover: {
      src: "/projects/arena-futmais/cover.webp",
      alt: "Abertura do site da Arena Futmais, com o título Futebol Society, o botão de agendamento pelo WhatsApp e a faixa de horários sobre a foto da quadra.",
      device: "desktop",
    },
    gallery: [
      {
        src: "/projects/arena-futmais/desktop-2.webp",
        alt: "Seção de estrutura, com fotos da quadra coberta e do gramado sintético.",
        device: "desktop",
      },
      {
        src: "/projects/arena-futmais/desktop-3.webp",
        alt: "Galeria de fotos com filtros por categoria: Todas, Nossa Arena, Campeonatos, Eventos e Momentos Especiais.",
        device: "desktop",
      },
      {
        src: "/projects/arena-futmais/desktop-4.webp",
        alt: "Seção de horários e agendamento, com a tabela de funcionamento, o indicador de horário habitual e o botão de consulta pelo WhatsApp.",
        device: "desktop",
      },
      {
        src: "/projects/arena-futmais/mobile-1.webp",
        alt: "Abertura do site da Arena Futmais em tela de celular.",
        device: "mobile",
      },
      {
        src: "/projects/arena-futmais/mobile-2.webp",
        alt: "Galeria de fotos em tela de celular, com os filtros e as fotos em duas colunas.",
        device: "mobile",
      },
    ],
    galleryNote:
      "Capturas da versão publicada em dezembro de 2026. O indicador de funcionamento aparece como estava no momento da captura.",
    responsiveNote:
      "No celular, o conteúdo fica em uma coluna, a navegação passa para um menu e o botão de agendamento pelo WhatsApp acompanha a rolagem. Abaixo, a abertura e a galeria.",
    statusBarColor: "#0d1f16",
    year: "2026",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide Icons",
      "Sharp",
      "Netlify",
    ],
    results: {
      description:
        "Uma experiência otimizada para diferentes dispositivos, com foco em velocidade, visibilidade e segurança.",
      metrics: [
        { value: "97", outOf: "/100", label: "Performance mobile" },
        { value: "100", outOf: "/100", label: "Performance desktop" },
        { value: "100", outOf: "/100", label: "SEO" },
        { value: "A+", label: "Security Headers" },
      ],
      details: [
        "100 em acessibilidade",
        "100 em boas práticas",
        "38 testes automatizados aprovados",
        "0 vulnerabilidades identificadas pelo npm audit",
      ],
      note: "Resultados registrados em 03/12/2026. PageSpeed Insights, Security Headers e validações técnicas do projeto.",
    },
    // Sem prévia interativa: os cabeçalhos de segurança do site impedem a
    // exibição em iframe.
    url: "https://arenafutmais.com.br/",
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
