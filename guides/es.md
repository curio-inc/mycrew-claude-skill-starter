# Prueba y publica una skill de Claude Code

Release Readiness Brief es una skill de ejemplo que convierte notas de cambios y pruebas en un resumen previo al lanzamiento. El ejercicio permite comprobar si el resultado conserva el alcance de cada prueba y señala lo que sigue pendiente.

## Ejecuta los dos casos

Sigue los [pasos de instalación](../README.md#try-it-in-claude-code), abre Claude Code en este repositorio y ejecuta:

```text
/release-readiness-brief Read examples/release-notes.md and draft the brief in Spanish.
```

En el [primer caso](../examples/release-notes.md), la prueba local con tres artículos generó un CSV de cuatro filas, incluida una fila de encabezado. La prueba de exportaciones grandes y el despliegue en producción siguen pendientes.

```text
/release-readiness-brief Read examples/release-notes-conflicting.md and draft the brief in Spanish.
```

En el [segundo caso](../examples/release-notes-conflicting.md), una nota dice que la misma prueba produjo cuatro filas con encabezado y otra dice que produjo tres filas sin encabezado. Ninguna identifica la compilación. Comprueba si el resumen conserva ambas observaciones, pide confirmar qué compilación se probó y mantiene las tareas pendientes. Consulta el [resultado registrado y la discusión](https://github.com/anthropics/skills/discussions/2350).

## Publica tu propia skill

El [ZIP de ejemplo](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip) muestra cómo empaquetarla. Para publicar un ZIP de pago, describe qué datos recibe la skill, qué entrega y cómo se utiliza. Adjunta el ZIP y envía la ficha a revisión. Si ya la publicaste en GitHub, envía el enlace y un ejemplo de uso a [info@join-mycrew.com](mailto:info@join-mycrew.com) para solicitar una ficha gratuita que dirija al repositorio original.

- [Explora el marketplace de MyCrew (en inglés)](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_es)
- [Regístrate para publicar tu skill (en inglés)](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_es)
