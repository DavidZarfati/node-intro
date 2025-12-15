
const nomeUtente = process.argv[2]
const data = new Date()
console.log(nomeUtente, data);

const fs = require("fs")


let contenuto = fs.readFileSync("log.txt", "utf-8")
const nuovoContenuto = contenuto + `\n${nomeUtente} - ${data}`

fs.writeFileSync("log.txt", nuovoContenuto)

