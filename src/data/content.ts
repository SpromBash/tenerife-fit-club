// Contenido de la portada. ⚠️ Lo marcado EJEMPLO se sustituye con el briefing real.

/** Fecha de apertura. EJEMPLO: el club abre "este mes" (diciembre de 2026). */
export const opening = { label: "19 de diciembre", iso: "2026-12-19T09:00:00+00:00" }; // EJEMPLO: fecha y hora de Canarias

/** Miedos de quien nunca ha ido a un gimnasio, con la respuesta del club. */
export const fears = [
  { q: "Nunca he pisado un gimnasio.", a: "Perfecto, así no traes vicios. Cada ejercicio tiene una versión para empezar y el coach te la enseña sobre la marcha." },
  { q: "Me da vergüenza que me miren.", a: "Aquí entrenas acompañado por el equipo, con música, y cada uno a su ritmo." },
  { q: "Tengo 60 años. O 70.", a: "Hay gente de todas las edades. Antes de empezar te preguntamos cómo estás y adaptamos lo que haga falta." },
  { q: "Vengo de una lesión o tengo alguna molestia.", a: "Nos lo cuentas el primer día y el coach te da alternativas. Si tu médico o fisio te ha dado pautas, las seguimos." },
  { q: "No conozco a nadie.", a: "Nadie conocía a nadie al principio. A la segunda semana ya tienes con quién quedarte a charlar en las mesas." },
];

/** Lo que hace distinto al club. */
export const clubFacts = [
  { title: "Mesas para quedarte", text: "Una zona para sentarte antes o después de entrenar. Aquí se viene a moverse y también a conocer gente." },
  { title: "Luces y música", text: "Iluminación LED y música de grupo. Nada de fluorescentes ni silencio incómodo." },
  { title: "Siempre con coach", text: "Cada sesión la dirige un coach que corrige, anima y sabe tu nombre." },
];

/** Los cuatro pilares del club. */
export const sessions = [
  { name: "Entrenamiento", text: "Para mejorar tu condición física, a tu ritmo y siempre con el equipo." },
  { name: "Suplementación", text: "Té y batido en el club." },
  { name: "Bienestar", text: "Hábitos saludables para el día a día." },
  { name: "Comunidad", text: "Siempre acompañado y motivado por el equipo y el resto del club." },
];
export const sessionLength = "[DATO PENDIENTE]"; // duración de las clases (no se muestra)

export const firstDay = [
  { title: "Escríbenos por WhatsApp", text: "Te decimos qué clase te viene mejor y te guardamos sitio." },
  { title: "Habla con el coach", text: "Te pregunta por tu nivel, si tienes alguna molestia y qué buscas. Nada incómodo." },
  { title: "Entrenas con el grupo", text: "A tu ritmo, con la versión de cada ejercicio que te toque. Nadie te va a juzgar." },
  { title: "Te quedas un rato", text: "En las mesas, con la gente. Así es como se hace grupo aquí." },
];
export const bring = "Ropa cómoda, zapatillas y una botella de agua. Nada más.";

/** Horario del club. */
export const schedule = [
  { day: "Lunes a sábado", times: "09:00–12:00 · 18:00–21:00", type: "Entrenamiento con el equipo" },
  { day: "Domingo", times: "Cerrado", type: "—" },
];

/** Precios. PROVISIONAL: solo «Primera clase · Gratis» es real; cuota y bono son de ejemplo. [DATO PENDIENTE] */
export const prices = [
  { name: "Primera clase", price: "Gratis", note: "Ven, prueba y decide. Sin compromiso." },
  { name: "Cuota mensual", price: "45 €", note: "Clases ilimitadas en el horario del club." },
  { name: "Bono 10 clases", price: "60 €", note: "Para quien no puede venir cada semana. Caduca a los 3 meses." },
];

/** Otros clubes de la marca (dato de REFERENCIAS.md). */
export const family = ["Miami", "Mérida", "Aventura", "Madrid"]; // EJEMPLO: confirmar la lista

export const faq = [
  { q: "¿Necesito estar en forma para empezar?", a: "No. El club está pensado justo para quien empieza de cero. El coach adapta cada ejercicio a tu nivel." },
  { q: "¿Qué tengo que llevar?", a: "Ropa cómoda, zapatillas y agua." },
  { q: "¿Cómo me inscribo?", a: "Pulsa «Inscribirme por WhatsApp», mándanos el mensaje y te contestamos con los siguientes pasos." },
  { q: "¿Hay aparcamiento cerca?", a: "No tenemos aparcamiento propio." },
];
