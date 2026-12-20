# PasswordGenerator

Un generador de contraseñas y suite de seguridad y auditoría interactivo basado en la web. Permite crear claves robustas, auditar métricas de seguridad en tiempo real, evaluar patrones, probar contraseñas manualmente y gestionar un historial persistente con notas usando únicamente **HTML5, CSS3 y JavaScript nativo** (sin servidores ni dependencias externas).

## Características

* **Generador de Contraseñas:** Personalización completa de longitud (de 8 a 30 caracteres) y conjuntos permitidos (mayúsculas, minúsculas, números y símbolos especiales) con barra de fortaleza en degradado continuo.
* **Historial Persistente (`localStorage`):** Todas las contraseñas generadas se guardan automáticamente en el navegador, manteniéndose incluso al cerrar o recargar la página. Incluye indicadores visuales de seguridad por color y eliminación individual o total mediante ventana modal de confirmación.
* **Notas por Contraseña:** Cada registro del historial cuenta con un botón desplegable (`📝`) para añadir y editar notas (por ejemplo, a qué cuenta o servicio pertenece esa clave). Las notas se guardan al instante junto al historial y muestran un indicador visual cuando una entrada tiene texto.
* **Persistencia de Preferencias:** La longitud elegida, el estado de las casillas de verificación (mayúsculas, minúsculas, números, símbolos) y el idioma seleccionado se conservan entre sesiones.
* **Cambio de Idioma (ES / EN):** Selector integrado en la barra superior con bandera del idioma activo (`🇪🇸 ES` / `🇬🇧 EN`) que traduce toda la interfaz, métricas, recomendaciones, historial y ventanas modales en tiempo real.
* **Auditoría de Métricas:** Panel analítico que desglosa en tiempo real la puntuación de la última clave generada según su **Longitud (L)**, **Diversidad de tipos** y **Mezcla Homogénea**, además de penalizar secuencias o repeticiones comunes.
* **Probador Manual (Sandbox):** Entorno independiente para escribir y evaluar contraseñas propias en tiempo real mediante una barra dinámica de color y recomendaciones contextuales.
* **Modo Claro / Oscuro:** Interfaz adaptable con temas optimizados mediante variables CSS nativas.
* **Renderizado Seguro:** El historial se construye de forma segura frente a caracteres especiales (`<`, `>`, `"`, `'`) y cuenta con espaciado tipográfico optimizado para la correcta visualización de todos los símbolos, incluyendo guiones bajos (`_`).

## Instalación y Uso

No requiere dependencias, compilación ni servidores locales. Solo clona el repositorio y abre `index.html` en cualquier navegador web moderno:

```bash
git clone https://github.com/StefiBad/PasswordGenerator
cd PasswordGenerator
# Abre index.html en tu navegador preferido (Chrome, Firefox, Edge...)
```

## Estructura del Proyecto

* `index.html` — Estructura del dashboard de tres columnas, controles de configuración, barra superior (idioma y tema) y modal de confirmación.
* `styles.css` — Estilos responsivos, variables de tema claro/oscuro, barras de fortaleza y diseño del historial con notas desplegables.
* `script.js` — Lógica de generación, motor de auditoría de seguridad, traducciones ES/EN y persistencia en `localStorage`.

## Privacidad y Almacenamiento

* **100 % Local:** Todo el procesamiento ocurre en tu navegador; ninguna contraseña ni nota se envía a servidores externos.
* **Nota sobre seguridad:** Al utilizar `localStorage` para mantener el historial y las notas sin un servidor, los datos se almacenan localmente en ese navegador y perfil. En equipos compartidos se recomienda usar el botón **Vaciar todo** al terminar.