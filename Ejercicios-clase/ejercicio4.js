import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese un numero de referencia de 6 digitos: ", (factura) => {
    let referenciaNum = parseInt(factura);
    let referenciaText = referenciaNum.toString();
    let primerosDigitos = referenciaText.slice(0,3);

    console.log(`Numero de referencia: ${factura} `);
    console.log(`Primeros tres digitos: ${primerosDigitos.slice(0,3)}`)
    rl.close();
})