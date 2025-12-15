
// const argomenti = process.argv;
// const argomenti = argv;
// const nome = process.argv[2]
// const nome2 = process.argv[3]
// const nome3 = process.argv[4]
// console.log(`Ciao ${nome}`)
// console.log(`Ciao ${nome2}`)
// console.log(`Ciao ${nome3}`)


// prendere tutti i numeri passati nel comando e calcolare la media

const argomenti = process.argv

const numbers = argomenti.toSpliced(2)
const numbers2 = argomenti.slice(2).map((n) => parseInt(n))

console.log(numbers);
console.log(numbers2);

let sum = 0;
numbers2.forEach((n) => (sum += n))

const media = sum / numbers2.length


console.log(sum, media);
