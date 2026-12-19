// Dados da corretora usados em todo o site.
// Troque aqui telefone, WhatsApp, CRECI, e-mail e redes sociais.
export const site = {
  nome: "Helena Vasconcellos",
  descricaoCurta: "Corretora de Imóveis",
  creci: "CRECI 000000-F", // TODO: colocar o CRECI real
  whatsapp: "5511999999999", // TODO: DDI + DDD + número, só dígitos
  telefone: "(11) 99999-9999", // TODO
  email: "contato@helenavasconcellos.com.br", // TODO
  endereco: "Atendimento com hora marcada - São Paulo, SP", // TODO
  horario: "Segunda a sábado, das 9h às 19h",
  cidadePrincipal: "São Paulo",
  redes: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
};

export function linkWhatsApp(mensagem?: string) {
  const texto = mensagem ?? `Olá, ${site.nome}! Vim pelo site e gostaria de mais informações.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}
