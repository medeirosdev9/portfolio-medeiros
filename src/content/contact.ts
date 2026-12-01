const whatsappNumber = "5547991262173";
const whatsappMessage =
  "Olá, Gabriel! Vi seu portfólio e gostaria de conversar sobre um projeto.";
const quoteMessage =
  "Olá! Gostaria de solicitar um orçamento para um projeto com a Medeiros Dev.";

function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// O número fica só no link: não é exibido na página.
export const contact = {
  // O "?" em laranja é adicionado pelo componente.
  title: "Vamos conversar sobre o seu projeto",
  description:
    "Conte o que você precisa. Para orçamentos e dúvidas, o caminho mais rápido é o WhatsApp.",
  whatsapp: {
    label: "Conversar no WhatsApp",
    url: whatsappUrl(whatsappMessage),
  },
  // Usado pelo QuoteButton, no Hero e em Serviços.
  quote: {
    label: "Solicitar orçamento",
    url: whatsappUrl(quoteMessage),
  },
  channelsTitle: "Outros canais",
};
