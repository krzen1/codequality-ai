# CodeQuality AI — versión 2

Prototipo académico de auditoría híbrida. Publicación estática mediante GitHub Pages.

## Publicación
Subir index.html, auditor.html, styles.css, app.js, rules.js, ai.js y README.md a la raíz del repositorio. Settings → Pages → Deploy from a branch → main → /(root). Si Pages ya está activo no hace falta reconfigurarlo.

## Uso
Pegar código o cargar un archivo, seleccionar lenguaje y objetivo, ejecutar análisis local. Para revisión avanzada, crear una clave propia en https://aistudio.google.com/apikey, introducirla en el campo temporal, cargar modelos, seleccionar uno compatible y autorizar el envío. El prompt manual no requiere clave. El informe TXT incluye la respuesta IA si está disponible; imprimir permite guardar PDF. El comparador no modifica el original. El historial guarda resúmenes locales.

## Seguridad y límites
No publicar ni compartir claves. El modo Gemini directo desde navegador es una demostración, no una arquitectura de producción: la clave está accesible en el navegador mientras se utiliza y Google recibe el código. No usar código confidencial. Pueden existir cuotas o cargos. Para producción se recomienda un backend seguro. El motor local es heurístico, no compila ni ejecuta código, y la puntuación solo refleja penalizaciones por patrones. Autoría indeterminada sin trazabilidad. La respuesta IA se presenta por separado; no se deduplica automáticamente ni altera el indicador local. Las reglas cubren principalmente Java, JavaScript y Python, con cobertura parcial de C/C++ y C#. Pueden existir falsos positivos y negativos.

## Pruebas
`node test-rules.cjs` (opcional, requiere Node.js) ejecuta seis casos independientes de reglas locales. No necesita dependencias. La llamada real a Gemini debe validarse con una clave autorizada. No se han ejecutado pruebas completas de interfaz.
