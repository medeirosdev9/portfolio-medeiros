import Image from "next/image";
import type { ComponentProps } from "react";
import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  // Defina só a altura (mínimo de 20px): a largura acompanha a proporção.
  className?: string;
  loading?: ComponentProps<typeof Image>["loading"];
};

// Logo oficial m.dev V6 para fundos escuros. O arquivo é uma cópia exata do
// brand kit: não edite nem aplique filtros, cores ou efeitos. As dimensões são
// as do viewBox original; o next/image entrega o SVG sem otimizar.
export function Logo({ className, loading }: LogoProps) {
  return (
    <Image
      src="/brand/logo-dark.svg"
      alt={brand.name}
      width={357.67}
      height={100}
      loading={loading}
      className={cn("w-auto shrink-0", className)}
    />
  );
}
