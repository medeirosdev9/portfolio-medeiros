import { AtSign } from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import type { BrandLogoName } from "@/components/icons/brands/logos";

export type SocialIconName = BrandLogoName | "at-sign";

type SocialIconProps = {
  name: SocialIconName;
  className?: string;
};

// Ícone decorativo de um canal. O Instagram usa o AtSign do Lucide, como no
// manual da marca; os demais usam o logo da própria rede.
export function SocialIcon({ name, className }: SocialIconProps) {
  if (name === "at-sign") return <AtSign aria-hidden className={className} />;

  return <BrandLogo name={name} className={className} />;
}
