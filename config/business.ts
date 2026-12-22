/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Studio B Cachoeirinha",
  brand: "Studio B",
  label: "Salão e barbearia",
  theme: "studio",
  headline: "Beleza para o seu dia a dia.",
  subtitle:
    "Salão de beleza e barbearia no Centro de Cachoeirinha. Encontre o cuidado que você procura e converse com a equipe.",
  cta: "Ligar para consultar",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99285-9509",
  number: "5551992859509",
  whatsapp: false,
  address: "Av. General Flores da Cunha, 1018, sala 101",
  district: "Centro",
  social: "https://www.instagram.com/studiobcachoeirinha_/",
  socialLabel: "Instagram",
  intro:
    "Studio de beleza e barbearia localizado na avenida General Flores da Cunha. Consulte os procedimentos oferecidos atualmente.",
  photo: "Stylist ajustando cabelos em um salão conceitual.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Cabelo", "Converse sobre a mudança de visual que deseja."],
    ["Barbearia", "Consulte opções e horários."],
    ["Beleza", "Peça informações sobre outros cuidados."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "SB",
  phoneNumber: "5551992859509",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
