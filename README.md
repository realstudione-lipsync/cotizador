# RealStudio Publicidad Medellín — Cotizador web

Este paquete contiene el cotizador listo para publicarse como sitio web estático y como PWA instalable (aplicación web progresiva).

## Contenido

- `index.html`: interfaz completa en español.
- `assets/css/styles.css`: estilos, diseño adaptable y efectos visuales.
- `assets/js/app.js`: combos, catálogo, cantidades, suma automática, validación y envío a WhatsApp.
- `manifest.webmanifest`: identidad y configuración de instalación PWA.
- `sw.js`: almacenamiento local del sitio para poder volver a abrirlo sin conexión después de la primera visita.
- `assets/icons/`: iconos de la aplicación para Android, escritorio y Apple.
- `docs/`: guías de publicación e instalación.
- `_headers`, `netlify.toml`, `.nojekyll`: archivos auxiliares para varios alojamientos estáticos.

## Lo que hace el cotizador

- Incluye los planes Básico, Intermedio y Pro.
- Incluye los 18 servicios con las tarifas especificadas.
- Permite seleccionar cantidades, buscar servicios y filtrar por categoría.
- Calcula subtotales y total estimado en COP.
- Recoge nombre del cliente, empresa y WhatsApp.
- Prepara el mensaje completo para enviar a `+57 302 220 52 42` por WhatsApp.
- Incluye efectos visuales, sonido 8-bit, confirmación de selección y estela dorada en dispositivos con ratón.
- Se adapta a teléfonos, tabletas y computadores.
- Puede instalarse en dispositivos compatibles y volver a abrirse sin conexión después de la primera carga.

## Importante: cómo hacerlo accesible fuera de tu local

El ZIP es el paquete de la aplicación, no un alojamiento público por sí mismo. Para que clientes desde cualquier ciudad puedan abrirlo, debes publicarlo una sola vez en un servicio de hosting estático que entregue una dirección HTTPS pública. No requiere comprar dominio ni contratar servidor para funcionar con un subdominio gratuito.

Consulta `docs/PUBLICAR_GRATIS.md` para los pasos.

## Cómo probarlo en tu computador

Puedes abrir `index.html` con doble clic para revisar el cotizador. El envío de WhatsApp puede abrirse, pero las funciones PWA (instalación y caché sin conexión) requieren publicarlo mediante HTTPS o usar un servidor local de desarrollo.

## WhatsApp

El destino está configurado en el código como `573022205242`. El cliente revisa la cotización y confirma el envío desde WhatsApp; el navegador no envía mensajes silenciosamente.

## Precios

Los importes se muestran en pesos colombianos (COP). Los combos se interpretan como tarifas mensuales, según la referencia entregada. Los servicios individuales se calculan por cantidad.
