# Markdown Notes

Pequeña aplicación web para tomar notas en Markdown con vista previa en tiempo real.
Todo funciona en el navegador, sin backend ni base de datos.

## Funcionalidades

- Editor en un panel y vista previa renderizada en el otro
- Soporta títulos, negrita, cursiva, listas, enlaces, imágenes, código y citas
- Las notas se guardan automáticamente en `localStorage`, así que no se pierden al recargar

## Tecnologías

- HTML5
- CSS3
- JavaScript (vanilla, sin frameworks)
- Expresiones regulares para convertir Markdown a HTML
- LocalStorage para la persistencia

## Cómo usarlo

Solo abre `index.html` en el navegador. No hace falta instalar nada.

## Estructura

```
index.html   -> estructura de la página
style.css    -> estilos
parser.js    -> convierte el markdown a html (regex)
app.js       -> conecta editor, preview y localStorage
```

## Posibles mejoras

- Soportar listas ordenadas
- Botón para exportar la nota a .md
- Modo oscuro
