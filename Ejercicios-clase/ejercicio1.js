import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    outout: process.stdout
})

rl.question("Ingrese el nombre del evento: ", (evento) => {

    let eventoMayuscula = evento.toUpperCase();

    console.log(`Dato ingresado por el usuario: ${evento}`);
    console.log(`Dato convertido: ${eventoMayuscula}`);
    rl.close();
})