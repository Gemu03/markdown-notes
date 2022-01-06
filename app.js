// app.js
// conecta el editor con el preview, usa el parser y guarda en localStorage

var editor = document.getElementById("editor");
var preview = document.getElementById("preview");

var STORAGE_KEY = "markdown-note";

function render() {
    preview.innerHTML = parseMarkdown(editor.value);
}

function save() {
    localStorage.setItem(STORAGE_KEY, editor.value);
}

function load() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        editor.value = saved;
    }
}

editor.addEventListener("keyup", function () {
    render();
    save();
});

// al abrir la pagina cargo lo que tenia guardado
load();
render();
