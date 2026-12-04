// GENERADO por scripts/build-tokens.mjs (estilo: fitclub) + itálica de Montserrat añadida a mano:
// los titulares de la marca van siempre en cursiva (styles/fitclub.md → Uso). Si se regenera, volver a añadirla.
import "@fontsource-variable/montserrat";
import "@fontsource-variable/montserrat/wght-italic.css";
import "@fontsource-variable/manrope";

// Archivos latinos que Base.astro precarga (<link rel="preload">): evitan el salto de
// diseño (CLS) cuando la fuente llega tarde y sustituye a la de reserva.
import f0 from "@fontsource-variable/montserrat/files/montserrat-latin-wght-italic.woff2?url";
import f1 from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
export const preload: string[] = [f0, f1];
