// Datos de Tenerife Fit Club. ⚠️ Casi todo es de EJEMPLO hasta que llegue el briefing real:
// buscar "EJEMPLO" en src/ para ver lo que falta sustituir.
import type { SiteConfig } from "./lib/types";

export const site: SiteConfig = {
  fictitious: true,
  lang: "es",
  url: "https://sprombash.github.io", // GitHub Pages (demo); cambiar si se compra dominio
  name: "Tenerife Fit Club",
  tagline: "Entreno en grupo con coach en La Cuesta",
  description: "Club de entreno en grupo con coach en La Cuesta (La Laguna). Para todas las edades y niveles, también si nunca has pisado un gimnasio. Inscríbete por WhatsApp.",
  schemaType: "ExerciseGym",
  themeToggle: false,
  defaultTheme: "dark",
  legal: { holder: "[POR COMPLETAR: titular o sociedad]", nif: "[POR COMPLETAR: NIF/CIF]" },
  address: { street: "Calle de ejemplo, 1", postalCode: "38320", locality: "La Cuesta, San Cristóbal de La Laguna", region: "Santa Cruz de Tenerife", country: "ES" }, // EJEMPLO
  geo: { lat: 28.4627, lng: -16.2823 }, // EJEMPLO: centro aproximado de La Cuesta
  phone: "+34 600 000 000", // EJEMPLO
  whatsapp: "34600000000", // EJEMPLO
  whatsappText: "Hola, quiero inscribirme en Tenerife Fit Club. ¿Qué tengo que hacer?",
  email: undefined,
  hours: [ // EJEMPLO: horario de apertura del club
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "07:00", closes: "10:30" },
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "17:00", closes: "21:30" },
    { days: ["Sa"], opens: "09:00", closes: "12:00" },
  ],
  social: [{ label: "Instagram", url: "https://www.instagram.com/miami.fitclub/" }], // EJEMPLO: cambiar por el de Tenerife
  priceRange: "€",
  thirdParty: { analytics: "none", map: "osm-click" },
  nav: [
    { label: "Para quién", href: "#para-quien" },
    { label: "El club", href: "#club" },
    { label: "Tu primer día", href: "#primer-dia" },
    { label: "Horario y precios", href: "#horario" },
    { label: "Dónde", href: "#donde" },
  ],
  cta: { label: "Inscribirme", href: "#inscribirme" },
};
