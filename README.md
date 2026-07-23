# Landing page tecnológica BrandName

## Qué incluye
- Header fijo con logo, menú, CTA, dark mode y menú móvil.
- Hero full screen con gradiente animado y SVG abstracto.
- Secciones de servicios, demo, características, pricing, contacto y footer.
- Animaciones suaves con GSAP, microinteracciones con CSS y validación de formulario.
- Nuevo subproyecto multipágina en `project/` para presentaciones de sistemas, reservas y Google Workspace.

## Subproyecto multipágina
El directorio `project/` contiene una versión independiente con navegación multi-página, modo oscuro radical, formularios de reserva y contacto, y gráficos SVG estáticos.

## Cómo editar textos y contenidos
- Cambia los textos principales desde [index.html](index.html).
- Ajusta colores, sombras y tipografías desde [css/style.css](css/style.css).
- Modifica animaciones, theme toggle, modal, pricing y formulario desde [js/main.js](js/main.js).

## Cómo cambiar colores y tipografías
- Colores principales: variables en `:root` en [css/style.css](css/style.css).
- Tipografías: se cargan desde Google Fonts en [index.html](index.html).

## Cómo ejecutar en VS Code con Live Server
1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión Live Server si aún no está instalada.
3. Haz clic derecho en [index.html](index.html) y selecciona "Open with Live Server".
4. El navegador abrirá la landing page en una vista previa local.

## Recomendaciones de despliegue
- GitHub Pages: sube la carpeta a un repositorio y habilita Pages.
- Netlify: arrastra la carpeta o vincula el repositorio.
- Optimización: minifica CSS/JS en producción, usa caché y comprime imágenes si agregas contenido visual en el futuro.

## Pruebas recomendadas
- Verifica la experiencia en Chrome, Firefox y Safari.
- Revisa accesibilidad con Lighthouse o axe.
- Prueba el modo oscuro, el menú móvil y el formulario con datos válidos e inválidos.
