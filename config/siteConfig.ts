import { Disc3, Gauge, Droplet, type LucideIcon } from "lucide-react";

type Service = { title: string; description: string; icon: LucideIcon; price?: string };
type Project = { src: string; alt: string };

const colors = { primary: "#10284a", accent: "#c43120", paper: "#f4f7fc" };

// Ilustración incluida para que la demo no dependa de archivos adicionales.
const garage = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 600">
  <defs>
    <linearGradient id="paint" x2="0" y2="1">
      <stop stop-color="#ff7949"/><stop offset=".5" stop-color="${colors.accent}"/><stop offset="1" stop-color="#841c21"/>
    </linearGradient>
    <g id="wheel">
      <circle r="62" fill="#0a1628"/><circle r="42" fill="#a4b6cb"/>
      <circle r="32" fill="${colors.primary}" stroke="#eef6ff" stroke-width="8" stroke-dasharray="9 11"/>
      <path d="M-30 0H30M0-30V30M-22-22L22 22M-22 22L22-22" stroke="#bbcce0" stroke-width="8"/>
      <circle r="11" fill="#445872"/>
    </g>
  </defs>
  <path fill="${colors.primary}" d="M0 0H640V600H0z"/>
  <path fill="#31517a" d="M48 64H592V440H48z"/>
  <path stroke="#48678e" stroke-width="12" d="M48 105H592M48 144H592M48 183H592M48 222H592M48 261H592M48 300H592"/>
  <path stroke="#e1f6ff" stroke-width="12" d="M100 68H278M362 68H540"/>
  <path fill="#8198b3" d="M0 425H640V600H0z"/>
  <path stroke="#f9cc65" stroke-width="9" d="M110 425L-50 600M530 425L690 600"/>
  <ellipse cx="321" cy="457" rx="284" ry="26" fill="#10284a" opacity=".58"/>
  <path fill="url(#paint)" d="M38 399L49 305Q50 290 72 287L136 274L218 197Q229 186 256 186H351Q374 186 390 203L459 274L555 294Q597 301 602 337L610 399L574 413H65Z"/>
  <path fill="#102438" stroke="#ff966a" stroke-width="5" d="M164 273L230 207H284V273ZM302 207H354L430 273H302Z"/>
  <path fill="#426085" d="M174 267L233 211H260ZM310 211H350L370 228L310 263Z"/>
  <path stroke="#ff9e72" stroke-width="5" d="M55 309L537 306"/>
  <path stroke="#841c21" stroke-width="3" fill="none" d="M293 279V390H408L434 283"/>
  <path stroke="#ffefe2" stroke-width="7" d="M313 320H344"/>
  <path fill="#ffebad" d="M546 315H592L600 337H561Z"/>
  <path stroke="#142438" stroke-width="10" d="M565 364H604M44 368H77"/>
  <use href="#wheel" x="153" y="398"/><use href="#wheel" x="490" y="398"/>
  <path stroke="#c3d2e4" stroke-width="6" d="M218 406H425"/>
</svg>`;

export const siteConfig = {
  name: "Bayou Motor",
  language: "es" as "es" | "en",
  tagline: "Taller mecánico en Houston, TX",
  phone: "+1 (713) 555-0162",
  whatsapp: "17135550162",
  floating: "tel" as "whatsapp" | "tel" | "sms",
  email: "citas@bayoumotor.example",
  address: { streetAddress: "1820 Washington Ave", addressLocality: "Houston", addressRegion: "TX", postalCode: "77007", addressCountry: "US" },
  map: "https://www.google.com/maps?q=1820+Washington+Ave+Houston+TX+77007&output=embed",
  hours: [
    { label: "Lunes a viernes", days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "07:30", closes: "18:00" },
    { label: "Sábado", days: ["Saturday"], opens: "08:00", closes: "14:00" }
  ],
  colors,
  seo: { url: "https://bayoumotor.example", title: "Bayou Motor | Taller mecánico en Houston, TX", description: "Diagnóstico de motor, servicio de frenos y cambio de aceite en Houston. Atención en español y presupuesto antes de reparar." },
  hero: {
    title: "Tu auto,",
    emphasis: "a punto.",
    description: "Te explicamos qué falla, cuánto cuesta y qué puede esperar. Solo reparamos lo que tú autorizas.",
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(garage),
    alt: "Auto rojo en la zona de servicio del taller",
    cta: "Pedir cita", secondary: "Ver precios"
  },
  services: [
    { icon: Gauge, title: "Diagnóstico de motor", description: "Leemos los códigos de falla y revisamos qué activó la luz del motor.", price: "Desde $79" },
    { icon: Disc3, title: "Servicio de frenos", description: "Revisamos discos y líquido de frenos. El precio incluye el cambio de pastillas por eje.", price: "Desde $159" },
    { icon: Droplet, title: "Cambio de aceite", description: "Incluye filtro nuevo, hasta cinco cuartos de aceite y revisión de niveles.", price: "Desde $49" }
  ] as Service[],
  gallery: [] as Project[],
  google: {
    demo: true,
    reviews: [
      { author: "María Cruz", stars: 5, text: "Me enseñaron el desgaste de las pastillas y me explicaron por qué los discos todavía estaban bien." },
      { author: "Luis Peña", stars: 5, text: "Dejé la camioneta antes del trabajo. Me llamaron con el presupuesto y pude recogerla esa tarde." },
      { author: "Sofía Garza", stars: 5, text: "Fui el sábado por un cambio de aceite. Me atendieron en español y pagué lo que me habían cotizado." }
    ]
  },
  copy: {
    services: "Servicios", reviews: "Reseñas", contact: "Citas", projects: "Reparaciones",
    serviceTitle: "Servicios y precios", reviewTitle: "Opiniones de conductores en Houston",
    rating: "en Google", demo: "Reseñas de ejemplo", contactTitle: "Solicita una cita",
    name: "Nombre", phone: "Teléfono", message: "Marca, modelo, año y motivo de la visita", send: "Solicitar cita",
    email: "Pedir cita por correo", pending: "Enviando…", success: "Recibimos tu solicitud. Te llamaremos para confirmar la cita.",
    error: "No pudimos enviar tu solicitud. Inténtalo de nuevo o llámanos.",
    whatsapp: "Escribir por WhatsApp", tel: "Llamar al taller", sms: "Enviar SMS",
    suspended: "Sitio temporalmente suspendido por motivos administrativos.",
    maintenance: "Estamos realizando tareas de mantenimiento. Vuelve pronto."
  }
};
