import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// O template do layout completa o título com " | <nome>". `robots` substitui
// o do layout (index em produção), que contradiria o noindex da 404.
export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-24 md:py-40">
      <p className="text-sm leading-label font-medium text-accent tabular-nums">404</p>
      <h1 className="mt-8 font-display text-5xl leading-title font-bold tracking-title text-balance sm:text-7xl lg:text-8xl">
        Página não encontrada
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-body tracking-body text-muted">
        O endereço acessado não existe ou foi alterado.
      </p>
      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Button href="/">Voltar ao início</Button>
        <Button href="/#projetos" variant="secondary">
          Ver projetos
        </Button>
      </div>
    </Container>
  );
}
