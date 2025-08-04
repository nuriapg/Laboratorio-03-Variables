import "./style.css";

console.log("Laboratorio - 03 Variables");


// Géneros musicales
const popRock = "🎵 Pop Rock";
const rock = "🎸 Rock";
const hardRock = "🤘 Hard Rock";
const clasica = "🎼 Clásica";

interface GrupoMusical {
  nombre: string;
  año: number;
  activo: boolean;
  genero: string;
}

const grupos: GrupoMusical[] = [
  { nombre: "The Beatles", año: 1960, activo: true, genero: popRock },
  { nombre: "Queen", año: 1970, activo: false, genero: rock },
  { nombre: "AC DC", año: 1973, activo: true, genero: hardRock },
  { nombre: "Ludwig van Beethoven", año: 1770, activo: false, genero: clasica },
  { nombre: "The Rolling Stones", año: 1962, activo: true, genero: rock },
];

grupos.forEach((grupo) => {
  const estilo = "font-weight: bold; font-size: 16px; background-color: green; color: white;";
  console.log(`%c${grupo.nombre}`, estilo);
  console.log(`Año de fundación: ${grupo.año}`);
  console.log(`Activo: ${grupo.activo}`);
  console.log(`Género: ${grupo.genero}`);
  console.log("-------------------------");
});
