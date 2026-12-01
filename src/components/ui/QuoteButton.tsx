import { ArrowUpRight } from "lucide-react";
import { Button, ButtonIcon } from "@/components/ui/Button";
import { contact } from "@/content/contact";

// Chamada comercial principal: abre o WhatsApp com a mensagem de orçamento.
export function QuoteButton() {
  return (
    <Button
      href={contact.quote.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {contact.quote.label}
      <span className="sr-only">pelo WhatsApp (abre em nova aba)</span>
      <ButtonIcon direction="up-right">
        <ArrowUpRight aria-hidden className="size-4" />
      </ButtonIcon>
    </Button>
  );
}
