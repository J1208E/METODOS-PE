import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    ouput: process.stdout
})

rl.question("Codigo: ", (codigo) => {
    const primerasTres = codigo.slice(0,3)

    console.log(`Codigo: ${codigo}`);
    console.log(`Primeras tres letras: ${primerasTres}`);
    rl.close();
})