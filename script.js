// Función que calcula el promedio
function calcularPromedio(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

// Capturamos los elementos del HTML
const btn = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

// Cuando el usuario hace click en el botón
btn.addEventListener("click", function() {
  // Leemos los valores y los convertimos a número
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);

  // Validamos que se hayan ingresado
  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    resultado.textContent = "Debes ingresar las tres notas";
    return;
  }

  // Validar que las notas ingresadas estén entre 1 y 7
  if (n1 < 1 || n1 > 7 || n2 < 1 || n2 > 7 || n3 < 1 || n3 > 7) {
    resultado.textContent = "Las notas deben estar entre 1 y 7";
    return;
  }

  // Llamamos a la función
  const promedio = calcularPromedio(n1, n2, n3);

  // Mostramos el resultado
  const estado = promedio >= 4.0 ? "Aprobado" : "Reprobado";
  resultado.textContent = `Promedio: ${promedio.toFixed(1)} — ${estado}`;
});