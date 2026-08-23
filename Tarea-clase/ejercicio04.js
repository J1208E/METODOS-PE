import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    ouput: process.stdout
})

rl.question("Nombre de estudiante: ", (estudiante) => {
    rl.question("Apellido: ", (apellido) =>{
        rl.question("Año de ingreso: ", (año) => {
            rl.question("Cuota mensual: ", (cuota) => {

                const añoNumero = parseInt(año);
                const cuotaMensual = parseFloat(cuota)

                const nombreMayus = estudiante.toUpperCase();
                const apellidoMayus = apellido.toLowerCase();

                const apellidoTres = apellido.slice(0,3);
                const añoTexto = año.toString();
                const ultimosDigitos = añoTexto.slice(-2);

                console.log(`Nombre: ${nombreMayus}`);
                console.log(`Apellido: ${apellidoMayus}`);
                console.log(`Primeras tres letras del apellido: ${apellidoTres}`);
                console.log(`Ultimos dos digitos del año: ${ultimosDigitos}`);
                console.log(`Cuota mensual: $${cuotaMensual.toFixed(2)}`);
                rl.close();
            })
        })
    })
})