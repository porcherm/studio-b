export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "cabelo",
    name: "Cabelo e corte",
    category: "Cabelo",
    description: "Consulte opções de corte e finalização.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "barbearia",
    name: "Barbearia",
    category: "Barbearia",
    description: "Consulte o atendimento de barbearia.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "sobrancelha",
    name: "Sobrancelhas",
    category: "Beleza",
    description: "Confirme serviços de sobrancelha e disponibilidade.",
    icon: "Ruler",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
