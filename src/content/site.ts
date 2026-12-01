import type { SocialIconName } from "@/components/icons/SocialIcon";

// A pessoa é usada na apresentação, na autoria e nos dados estruturados.
export const person = {
  name: "Gabriel Medeiros",
  role: "Desenvolvedor de software",
} as const;

// Marca profissional.
export const brand = {
  name: "Medeiros Dev",
  tagline: "Desenvolvimento de sites e sistemas.",
  location: "Jaraguá do Sul, SC",
  availability: "Atendimento online",
} as const;

export type NavLink = {
  label: string;
  href: `/#${string}`;
};

// Âncoras com "/" funcionam também fora da home, como na página 404.
// A ordem segue a numeração das seções: Início é 00, Sobre 01... Contato 06.
export const navLinks: NavLink[] = [
  { label: "Início", href: "/#inicio" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Experiência", href: "/#experiencia" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Tecnologias", href: "/#tecnologias" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Contato", href: "/#contato" },
];

export type SocialLink = {
  label: string;
  url: string | null;
  // Nos dados estruturados, separa os perfis da pessoa dos perfis da marca.
  owner: "person" | "brand";
  // Exibido na seção Contato ao lado do nome da rede.
  handle?: string;
  icon?: SocialIconName;
};

// Com `url: null`, o rodapé mostra o item como "link pendente" e a seção
// Contato o omite, em vez de exibir um link quebrado.
export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    url: "https://www.instagram.com/medeirosdevv/",
    owner: "brand",
    handle: "@medeirosdevv",
    icon: "at-sign",
  },
  {
    label: "GitHub",
    url: "https://github.com/medeirosdev9",
    owner: "person",
    handle: "medeirosdev9",
    icon: "github",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/gabriel-leite-medeiros-211b53354/",
    owner: "person",
    handle: "gabriel-leite-medeiros",
    icon: "linkedin",
  },
];
