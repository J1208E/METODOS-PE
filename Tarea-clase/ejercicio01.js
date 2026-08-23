import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    ouput: process.stdout
})

rl.question("Ingrese su nombre completo: ", (nombre) => {

    const nombreMayusculas = nombre.toUpperCase();
    const nombreMinusculas = nombre.toLowerCase();

    console.log(`Nombre en mayusculas: ${nombreMayusculas}`);
    console.log(`Nombre en minusculas: ${nombreMinusculas}`)
    rl.close();
})