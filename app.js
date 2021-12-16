// app.js
// convierte el markdown a html, de momento solo los titulos (#, ##, ###)

var editor = document.getElementById("editor");
var preview = document.getElementById("preview");

function parseMarkdown(text) {
    var html = text;

    // titulos
    html = html.replace(/^### (.*$)/gim, "<h3>$1</h3>");
    html = html.replace(/^## (.*$)/gim, "<h2>$1</h2>");
    html = html.replace(/^# (.*$)/gim, "<h1>$1</h1>");

    // negrita y cursiva
    html = html.replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>");
    html = html.replace(/\*(.*?)\*/gim, "<em>$1</em>");

    // imagenes (tiene que ir antes que los links)
    html = html.replace(/!\[(.*?)\]\((.*?)\)/gim, '<img alt="$1" src="$2" />');

    // links
    html = html.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>');

    // codigo en linea
    html = html.replace(/`(.*?)`/gim, "<code>$1</code>");

    // citas
    html = html.replace(/^\> (.*$)/gim, "<blockquote>$1</blockquote>");

    // listas (cada linea que empieza con - o * la paso a <li>)
    html = html.replace(/^\s*[\-\*] (.*$)/gim, "<li>$1</li>");
    // envuelvo los grupos de <li> seguidos en un <ul>
    html = html.replace(/(<li>.*<\/li>)/gims, "<ul>$1</ul>");

    // saltos de linea -> <br> (si no, todo el texto sale pegado)
    html = html.replace(/\n$/gim, "<br />");

    return html;
}

editor.addEventListener("keyup", function () {
    preview.innerHTML = parseMarkdown(editor.value);
});
