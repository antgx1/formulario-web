// Función que calcula el promedio
function calcularPromedio(nota1, nota2, nota3, nota4, porcentaje1, porcentaje2, porcentaje3, porcentaje4) {
  return (nota1 * porcentaje1 + nota2 * porcentaje2 + nota3 * porcentaje3 + nota4 * porcentaje4) / 100;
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
  const n4 = parseFloat(document.getElementById("nota4").value);

  const p1 = parseFloat(document.getElementById("porcentaje1").value);
  const p2 = parseFloat(document.getElementById("porcentaje2").value);
  const p3 = parseFloat(document.getElementById("porcentaje3").value);
  const p4 = parseFloat(document.getElementById("porcentaje4").value);

  // Validamos que se hayan ingresado todas las notas y porcentajes
  if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4) || isNaN(p1) || isNaN(p2) || isNaN(p3) || isNaN(p4)) {
    resultado.textContent = "Debes ingresar todas las notas y porcentajes";
    return;
  }

  // Validar que las notas ingresadas estén entre 1 y 7
  if (n1 < 1 || n1 > 7 || n2 < 1 || n2 > 7 || n3 < 1 || n3 > 7 || n4 < 1 || n4 > 7) {
    resultado.textContent = "Las notas deben estar entre 1 y 7";
    return;
  }

    // Validar que los porcentajes sumen 100
    const sumaPorcentajes = p1 + p2 + p3 + p4;
    if (sumaPorcentajes !== 100) {
        resultado.textContent = "Los porcentajes deben sumar 100"; 
        return;
    }

  // Llamamos a la función
  const promedio = calcularPromedio(n1, n2, n3, n4, p1, p2, p3, p4);

  // Mostramos el resultado
  const estado = promedio >= 4.0 ? "Aprobado" : "Reprobado";
  resultado.textContent = `Promedio: ${promedio.toFixed(1)} — ${estado}`;
});