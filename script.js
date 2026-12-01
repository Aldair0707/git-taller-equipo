// Lista de integrantes. Cada persona del equipo agrega SU archivo en /equipo
// y lo registra aquí (esta línea es la que suele causar conflictos).
const integrantes = [
  "Daniela (ejemplo)"
];

const contenedor = document.getElementById("equipo");
integrantes.forEach(function (nombre) {
  const t = document.createElement("span");
  t.className = "tarjeta";
  t.textContent = nombre;
  contenedor.appendChild(t);
});
