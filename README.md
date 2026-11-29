# CodeQuality AI
Prototipo académico de auditoría de código fuente.

## Uso
Abre index.html o publica los cinco archivos en la raíz de un repositorio público con GitHub Pages (Settings → Pages → Deploy from a branch → main → /(root)).

## Funciones
- Reglas textuales de posibles errores y malas prácticas, con evidencia por línea.
- Indicador heurístico: 100 menos 12/6/3 por hallazgo alto/medio/bajo, mínimo 0.
- Autoría indeterminada: no se infiere la procedencia del código por estilo.
- Prompt para análisis externo manual, sin claves API ni llamadas automáticas.
- Comparación posicional, informe TXT y resumen local opcional.

## Limitaciones
No compila ni ejecuta código. Las reglas son aproximadas, no cubren todos los lenguajes ni todos los casos. No se realiza un análisis semántico de valor funcional. Las recomendaciones deben confirmarse con requisitos, compilación, pruebas y revisión humana. No introducir información confidencial en asistentes externos. Los informes incluyen fragmentos del código.
