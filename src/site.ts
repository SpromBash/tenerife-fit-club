// Datos de Tenerife Fit Club. Datos reales del cliente (dic 2026); lo que falta va marcado [DATO PENDIENTE].
import type { SiteConfig } from "./lib/types";

export const site: SiteConfig = {
  fictitious: true,
  lang: "es",
  url: "https://sprombash.github.io", // GitHub Pages (demo); cambiar si se compra dominio
  name: "Tenerife Fit Club",
  tagline: "Comunidad activa y saludable",
  description: "Comunidad deportiva y de bienestar en La Cuesta (La Laguna): ejercicio, nutrición y bienestar en un mismo espacio, siempre acompañado por el equipo. Primera clase gratis.",
  schemaType: "ExerciseGym",
  themeToggle: false,
  defaultTheme: "dark",
  legal: { holder: "[POR COMPLETAR: titular o sociedad]", nif: "[POR COMPLETAR: NIF/CIF]" },
  address: { street: "C. Campo y Tamayo, 5", postalCode: "38320", locality: "La Laguna", region: "Santa Cruz de Tenerife", country: "ES" },
  // geo: [DATO PENDIENTE] coordenadas exactas; el mapa busca la dirección por texto.
  phone: "624 977 868",
  phone2: "674 333 567",
  whatsapp: "34624977868", // [DATO PENDIENTE] confirmar que este número tiene WhatsApp
  whatsappText: "Hola, quiero inscribirme en Tenerife Fit Club. ¿Qué tengo que hacer?",
  email: undefined,
  hours: [ // Lunes a sábado; domingo cerrado
    { days: ["Mo", "Tu", "We", "Th", "Fr", "Sa"], opens: "09:00", closes: "12:00" },
    { days: ["Mo", "Tu", "We", "Th", "Fr", "Sa"], opens: "18:00", closes: "21:00" },
  ],
  social: [], // [DATO PENDIENTE] aún no hay redes. Formato: { label: "Instagram", url: "https://www.instagram.com/..." }
  priceRange: "€",
  thirdParty: { analytics: "none", map: "google" },
  nav: [
    { label: "Para quién", href: "#para-quien" },
    { label: "El club", href: "#club" },
    { label: "Tu primer día", href: "#primer-dia" },
    { label: "Horario y precios", href: "#horario" },
    { label: "Dónde", href: "#donde" },
  ],
  cta: { label: "Inscribirme", href: "#inscribirme" },
};
