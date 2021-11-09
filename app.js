// app.js
// primer intento, solo para ver que el texto del textarea aparece en el preview

var editor = document.getElementById("editor");
var preview = document.getElementById("preview");

editor.addEventListener("keyup", function () {
    preview.innerHTML = editor.value;
});
