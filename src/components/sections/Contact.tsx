import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { SocialIcon } from "@/components/icons/SocialIcon";
import { Button, ButtonIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { StatementHeading } from "@/components/ui/StatementHeading";
import { contact } from "@/content/contact";
import { socialLinks } from "@/content/site";
import { contentGrid } from "@/lib/layout";

export function Contact() {
  const channels = socialLinks.filter(
    (link): link is typeof link & { url: string } => link.url !== null,
  );

  return (
    <SectionWrapper id="contato" aria-labelledby="contato-titulo">
      <Reveal>
        <StatementHeading id="contato-titulo" eyebrow="06 — Contato">
          {contact.title}
          <span className="text-accent">?</span>
        </StatementHeading>
      </Reveal>

      <Reveal delay={0.1} className={`${contentGrid} mt-12 md:mt-20`}>
        <div className="md:col-start-2">
          <p className="max-w-2xl text-lg leading-body tracking-body text-muted md:text-xl">
            {contact.description}
          </p>
          <Button
            href={contact.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 w-full sm:w-auto"
          >
            <BrandLogo name="whatsapp" className="size-[18px]" />
            {contact.whatsapp.label}
            <span className="sr-only">(abre em nova aba)</span>
            <ButtonIcon direction="up-right">
              <ArrowUpRight aria-hidden className="size-4" />
            </ButtonIcon>
          </Button>
        </div>
      </Reveal>

      {channels.length > 0 && (
        <Reveal
          delay={0.15}
          className={`${contentGrid} mt-16 md:mt-24 md:border-t md:border-border`}
        >
          <h3 className="text-sm leading-label font-medium text-muted md:pt-8">
            {contact.channelsTitle}
          </h3>
          <ul className="border-t border-border md:border-t-0">
            {channels.map(({ label, url, handle, icon }) => (
              <li key={label}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 border-b border-border py-6 transition-colors duration-300 hover:border-accent"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <span className="flex items-center gap-4 font-display text-2xl leading-heading font-semibold tracking-heading text-muted transition-colors duration-300 group-hover:text-foreground sm:text-3xl">
                      {icon && (
                        <SocialIcon
                          name={icon}
                          className="size-6 shrink-0 text-accent"
                        />
                      )}
                      {label}
                    </span>
                    {handle && (
                      <span className="truncate text-sm font-medium text-muted">
                        {handle}
                      </span>
                    )}
                  </span>
                  <span className="sr-only">(abre em nova aba)</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-muted transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transition-colors motion-reduce:group-hover:translate-none"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </SectionWrapper>
  );
}
