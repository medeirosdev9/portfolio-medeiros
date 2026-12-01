import { MessageCircle } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SocialIcon } from "@/components/icons/SocialIcon";
import { Container } from "@/components/ui/Container";
import { brand, person, socialLinks } from "@/content/site";

// Com Cache Components, a data precisa ficar em um trecho cacheado.
async function CurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

// py-2: área de toque de 36px de altura. O espaçamento visual entre os links
// continua o mesmo, porque a lista não tem mais `gap` vertical.
const linkStyles =
  "inline-flex items-center gap-2.5 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-16 md:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo className="h-6" />
            <p className="mt-6 text-sm leading-label font-medium text-balance">
              {person.name}
              <span className="text-muted"> · {person.role}</span>
            </p>
            <p className="mt-3 text-sm leading-body tracking-body text-muted">
              {brand.tagline}
              <br />
              {brand.location} | {brand.availability}
            </p>
          </div>

          <nav aria-label="Rodapé">
            {/* Com quatro links, as duas colunas só cabem a partir de 1024px.
                lg:-mb-2 compensa o py-2 para alinhar a base dos links com a
                última linha ao lado. */}
            <ul className="flex flex-col md:flex-row md:gap-10 lg:-mb-2">
              {socialLinks.map(({ label, url, icon }) => (
                <li key={label}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkStyles}
                    >
                      {icon && (
                        <SocialIcon
                          name={icon}
                          className="size-5 shrink-0 text-accent"
                        />
                      )}
                      {label}
                      <span className="sr-only">(abre em nova aba)</span>
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-muted">
                      {label} <span className="text-xs">(link pendente)</span>
                    </span>
                  )}
                </li>
              ))}
              <li>
                <Link href="/#contato" className={linkStyles}>
                  <MessageCircle
                    aria-hidden
                    className="size-5 shrink-0 text-accent"
                  />
                  Contato
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-16 text-xs text-muted">
          © <CurrentYear /> {person.name}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
