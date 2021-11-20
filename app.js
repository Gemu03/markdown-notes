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

    return html;
}

editor.addEventListener("keyup", function () {
    console.log("texto cambiado");
    preview.innerHTML = parseMarkdown(editor.value);
});
