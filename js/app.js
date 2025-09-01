// Manejo de secciones
function showSection(id) {
  document.querySelectorAll('#content section').forEach(sec => sec.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// Placeholder para futuras funciones (flashcards, quiz, juego, progreso)
console.log("App Euskera cargada correctamente.");
