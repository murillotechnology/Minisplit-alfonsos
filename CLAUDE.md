# CLAUDE.md - Arquitectura y Reglas del Proyecto WaaS

## 1. Visión del Proyecto
Este repositorio es un **Boilerplate (plantilla base modular)** diseñado para construir y desplegar sitios web profesionales bajo el modelo **Website as a Service (WaaS)** para negocios locales en **Estados Unidos** y **Latinoamérica**.

El objetivo técnico es que cualquier cliente nuevo pueda clonarse, personalizarse y desplegarse en menos de 24 horas editando principalmente un único archivo de configuración centralizada.

## 2. Stack Tecnológico Obligatorio
- **Framework:** Next.js (App Router) con TypeScript.
- **Estilos:** Tailwind CSS (diseño 100% *mobile-first* y responsivo).
- **Iconos:** `lucide-react`.
- **Despliegue:** Vercel o Cloudflare Pages (compatibilidad con variables de entorno estándar).

## 3. Reglas de Arquitectura y Archivos Clave
1. **Configuración Centralizada (`config/siteConfig.ts`):**
   - Toda la información variable del negocio debe vivir aquí: nombre comercial, eslogan, idioma (`"es"` | `"en"`), teléfono, número de WhatsApp, dirección física, enlace de Google Maps, horarios, paleta de colores primaria/secundaria, lista de servicios (con precios opcionales), galería de trabajos, reseñas reales de Google y metadatos SEO.
   - Ningún componente visual debe tener textos o teléfonos escritos en duro (*hardcoded*). Todo debe leerse desde `siteConfig.ts`.
2. **Control de Suscripción y Suspensión Remota:**
   - Leer la variable de entorno `NEXT_PUBLIC_SITE_STATUS` (valores permitidos: `"active"`, `"suspended"`, `"maintenance"`).
   - Si el valor es `"suspended"`, renderizar una pantalla limpia y profesional indicando *"Sitio temporalmente fuera de servicio por mantenimiento administrativo"* sin eliminar rutas ni romper el servidor.
3. **Componentes de Conversión Móvil:**
   - **Header fijo:** Logo/nombre, enlaces de navegación rápida y botón de acción directa.
   - **Botón flotante persistente (esquina inferior derecha):** Debe adaptarse según el mercado configurado en `siteConfig.ts` (WhatsApp directo para LATAM/Hispanos; Llamada directa o SMS para EE. UU.).
   - **Hero Section:** Titular orientado a beneficios locales, subtítulo claro y llamado a la acción (CTA) principal y secundario.
   - **Sección de Servicios:** Tarjetas limpias con descripción breve y precio opcional.
   - **Prueba Social:** Sección dedicada a mostrar calificación en estrellas y reseñas reales extraídas de Google Maps.
   - **Contacto y Ubicación:** Formulario funcional listo para conectar por webhook (Make/n8n/Resend) + mapa embebido.
4. **SEO Local Automático:**
   - Inyectar automáticamente un script JSON-LD de tipo `LocalBusiness` (Schema.org) generado dinámicamente a partir de `config/siteConfig.ts`.

## 4. Convenciones de Trabajo con IA
- Mantener el código limpio, modular y sin dependencias innecesarias.
- Al crear o modificar secciones, verificar siempre que el diseño luzca impecable en pantallas móviles (375px) antes que en escritorio.
- No incluir comentarios innecesarios ni código muerto.
