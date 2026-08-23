import readline from "node:readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}) 

rl.question("Ingrese codigo de 8 digitos: ", (codigo) => {

    const codigoNumero = parseInt(codigo);
    const codigoTexto = codigoNumero.toString();
    
    const primerosCuatro = codigoTexto.slice(0,4);

    console.log(`Codigo: ${codigoNumero}`);
    console.log(`Codigo como texto: ${codigoTexto}`);
    console.log(`Primeros cuatro digitos: ${primerosCuatro}`);
    rl.close();
})