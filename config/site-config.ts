// src/config/site-config.ts

export const siteConfig = {
  /* =============================================================================
  1. INFORMAÇÕES BÁSICAS (BUSINESS)
  =============================================================================
  */
  business: {
    name: "David Denis",
    role: "Desenvolvedor Full Stack",
    description: "David Denis, desenvolvedor full stack em Fortaleza. Projetos de backend, automação de processos, integração de APIs e engenharia de dados.",
    whatsapp: "5585997751777",
    email: "daviddenis0112@gmail.com",
    address: "Fortaleza, CE",
    bookingLink: "https://wa.me/5585997751777", 
  },

  /* =============================================================================
  2. NAVEGAÇÃO E LINKS SOCIAIS
  =============================================================================
  Controla os links do Navbar, Footer e botões de redes sociais.
  */
  navItems: [
    { label: "Início", href: "#hero" },
    { label: "Serviços", href: "#services" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "FAQ", href: "#faq" },
    { label: "Contato", href: "#contact" },
  ],
  social: {
    github: "https://github.com/davidenisDEV",
    linkedin: "https://www.linkedin.com/in/daviddenisdev/",
    instagram: "https://www.instagram.com/oliveirinhajrr/",
  },

};
