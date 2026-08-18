# Ficha Técnica de Vespa

App web instalable (PWA) con fichas técnicas completas de la familia mecánica Vespa P200E / PX200E. Pensada para publicarse con **GitHub Pages**.

## Contenido del repositorio

| Archivo | Función |
|---|---|
| `index.html` | Página de inicio (portal) con enlaces a las fichas, splash de arranque y registro del service worker |
| `p200e-dn-ficha-1.html` | Ficha técnica Vespa P200E DN |
| `px200e-iris-ficha-5.html` | Ficha técnica Vespa PX 200 E «Iris» |
| `manifest.json` | Manifiesto de la PWA (nombre, colores, iconos) |
| `sw.js` | Service worker — cachea la app para que funcione offline tras la primera visita |
| `icon-192.png` | Icono de la app, 192×192 |
| `icon-512.png` | Icono de la app, 512×512 (logo Club Vespa Almoradí D'3) |
| `splash.jpg` | Imagen de la pantalla de bienvenida (splash) |
| `README.md` | Este archivo |

Todos los HTML son autocontenidos (CSS y JS incluidos en el propio archivo).

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube estos ocho archivos a la raíz del repositorio.
3. En el repositorio: **Settings → Pages**.
4. En "Source" elige la rama `main` (o `master`) y la carpeta `/ (root)`.
5. Guarda. GitHub te dará una URL del tipo `https://tu-usuario.github.io/nombre-repo/` en uno o dos minutos.

## Instalar la app en el móvil

Con la web abierta en Chrome (Android) o Safari (iOS):
- **Android/Chrome**: menú ⋮ → "Añadir a pantalla de inicio" o "Instalar app".
- **iOS/Safari**: botón compartir → "Añadir a pantalla de inicio".

Se instalará con el icono del logo del club, mostrará la pantalla de bienvenida al abrir y funcionará sin conexión tras la primera carga.

## Empaquetado como APK/MSIX (opcional)

Una vez publicada la URL de GitHub Pages, se puede generar un instalable nativo con PWABuilder (pwabuilder.com) pegando la URL — genera tanto APK (Android) como MSIX (Windows) a partir del `manifest.json` y el `sw.js` ya incluidos.

## Añadir más fichas en el futuro

1. Copia el HTML de una ficha existente como base.
2. Cambia `<title>`, la cabecera (`<h1>` y badges), y la clave de `localStorage` de la paleta de colores (para que no choque con las demás fichas).
3. Añade el mismo bloque de `<link rel="manifest">` / iconos que llevan las otras fichas.
4. Añade una tarjeta nueva en `index.html` enlazando al archivo.
5. Añade la ruta del nuevo archivo a `APP_SHELL` en `sw.js` y sube la versión de `CACHE_NAME` (por ejemplo `ficha-vespa-v2`) para que el service worker la cachee.
6. Sube los cambios — GitHub Pages se actualiza solo.
