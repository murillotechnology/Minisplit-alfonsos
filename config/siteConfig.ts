import { AirVent, Fan, Wrench, type LucideIcon } from "lucide-react";

type Service = { title: string; description: string; icon: LucideIcon; price?: string };
type Project = { src: string; alt: string };
type Hours = { label: string; days: string[]; opens: string; closes: string };
type Review = { author: string; stars: number; text: string };

const name = "Allfonsos Minisplit";
const colors = { primary: "#103552", accent: "#00758a", paper: "#f4fbff" };
const unit = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 600">
  <rect width="640" height="600" fill="${colors.primary}"/>
  <circle cx="320" cy="300" r="260" fill="${colors.accent}"/>
  <rect x="65" y="155" width="510" height="170" rx="28" fill="#f4fbff"/>
  <path d="M90 290H550L535 325H105Z" fill="#173d52"/>
  <path d="M105 307H535" stroke="#90cddd" stroke-width="5"/>
  <circle cx="525" cy="250" r="7" fill="#00a99e"/>
  <path d="M175 360Q175 425 115 450M320 360V490M465 360Q465 425 525 450" stroke="#aff4ff" stroke-width="13" stroke-linecap="round" fill="none"/>
</svg>`;

export const siteConfig = {
  name,
  language: "es" as "es" | "en",
  tagline: "Aire acondicionado residencial en Houston, TX",
  demo: true,
  phone: "+1 (713) 555-0148",
  whatsapp: "17135550148",
  floating: "tel" as "whatsapp" | "tel" | "sms",
  email: "citas@allfonsos.example",
  address: { streetAddress: "123 Example Lane", addressLocality: "Houston", addressRegion: "TX", postalCode: "77002", addressCountry: "US" },
  map: "https://www.google.com/maps?q=Houston+TX&output=embed",
  hours: [
    { label: "Lunes a viernes", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { label: "Sábado", days: ["Saturday"], opens: "09:00", closes: "14:00" }
  ] as Hours[],
  colors,
  seo: {
    url: undefined as string | undefined,
    title: name + " | Aire acondicionado residencial en Houston, TX",
    description: "Minisplits para climatizar las habitaciones de tu casa en Houston, Texas."
  },
  hero: {
    title: "Tu casa,",
    emphasis: "más fresca.",
    description: "Con un minisplit puedes ajustar la temperatura de cada habitación que tenga su propia unidad.",
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(unit),
    alt: "Minisplit de pared con flujo de aire frío",
    cta: "Solicitar una cita", secondary: "Ver servicios"
  },
  services: [
    { icon: AirVent, title: "Instalación de minisplits", description: "Te ayudamos a elegir la capacidad del equipo según el tamaño de la habitación y lo instalamos en tu casa." },
    { icon: Wrench, title: "Reparación", description: "Revisamos por qué tu equipo dejó de enfriar, gotea o hace ruidos extraños." },
    { icon: Fan, title: "Mantenimiento", description: "Limpiamos filtros y serpentines, revisamos el drenaje y comprobamos el flujo de aire." }
  ] as Service[],
  gallery: [] as Project[],
  google: { demo: false, reviews: [] as Review[] },
  copy: {
    services: "Servicios", reviews: "Reseñas", contact: "Contacto", projects: "Proyectos",
    serviceTitle: "Aire acondicionado para tu hogar", reviewTitle: "Opiniones de clientes",
    demoNotice: "Demostración · Servicios, horarios y datos de contacto de muestra. No se reciben citas.",
    rating: "en Google", demo: "Reseñas de ejemplo", contactTitle: "Solicita una cita",
    name: "Nombre", phone: "Teléfono", message: "¿Qué necesitas para tu casa?", send: "Enviar solicitud",
    email: "Pedir cita por correo", pending: "Enviando…", success: "Recibimos tu solicitud. Te llamaremos para confirmar la cita.",
    error: "No pudimos enviar tu solicitud. Inténtalo de nuevo.",
    whatsapp: "Escribir por WhatsApp", tel: "Llamar", sms: "Enviar SMS",
    suspended: "Sitio temporalmente suspendido por motivos administrativos.",
    maintenance: "Estamos realizando tareas de mantenimiento. Vuelve pronto."
  }
};
