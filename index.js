const fs = require("fs");
const contenido = fs.readFileSync(
  "./Untitled spreadsheet - fictional_characters_db_v2.csv",
  "utf-8",
);
const filas = contenido.split("\r\n");
const cabeceras = filas[0].split(",");
const lista = [];

for (let i = 1; i < filas.length; i++) {
  const valores = filas[i].split(",");
  const personaje = {};
  for (let j = 0; j < cabeceras.length; j++) {
    personaje[cabeceras[j]] = valores[j];
    const textoJSON = JSON.stringify(lista);
    fs.writeFileSync("./Untitled spreadsheet - fictional_characters_db_v2.json", textoJSON);
  }

  lista.push(personaje);
  
}
console.log(lista.length);
console.log(lista[0]);
