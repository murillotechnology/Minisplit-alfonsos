# Boilerplate WaaS

En PowerShell, ejecuta `npm.cmd ci` en una copia nueva y `npm.cmd run dev` para abrir http://localhost:3000. Para producción usa `npm.cmd run build` y después `npm.cmd start`.

En macOS y Linux usa npm en lugar de npm.cmd.

La demo activa es Bayou Motor, un taller ficticio de Houston. El icono de planta del encabezado y del aviso de suspensión se define en los componentes.

Personaliza `config/siteConfig.ts`. Sustituye los datos ficticios, el dominio, la ilustración y los textos. El idioma define el atributo HTML, las traducciones son manuales. Guarda las imágenes de la galería en public y agrega entradas con src y alt. Usa whatsapp, tel o sms en floating. Las reseñas son manuales. Cambia google.demo a false cuando tengas testimonios reales.

Copia .env.example a .env.local si necesitas cambiar las variables. NEXT_PUBLIC_SITE_STATUS admite active (predeterminado), suspended y maintenance. Reinicia desarrollo o vuelve a compilar y desplegar tras cambiarla en producción. Se requiere un servidor Next.js.

CONTACT_WEBHOOK_URL es privada. Recibe un POST JSON con name, phone y message. Sin esa variable el formulario abre el cliente de correo y el visitante debe enviar el borrador. Antes de publicar configura protección contra spam en el servidor o proveedor.
