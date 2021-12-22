// app.js
// conecta el editor con el preview y usa el parser

var editor = document.getElementById("editor");
var preview = document.getElementById("preview");

function render() {
    preview.innerHTML = parseMarkdown(editor.value);
}

editor.addEventListener("keyup", render);
