// let validar = false
// if(validar) {
//     console.log("Variable verdadera")
// }

// let fruta = "mandarina"
// let mes = "junio"

// if(fruta == "mandarina") {
//     console.log("Fruta del otoño")
// } else if(fruta == "frutilla") {
//     console.log("Fruta de la primavera")
// } else {
//     console.log("Banana o manzana son frutas de toda estacion")
// }


// OR ||
// if(fruta == "mandarina" || mes == "junio") {
//     console.log("Puede ser que sea otoño")
// }

// AND &&
// if(fruta == "mandarina" && (mes == "marzo" || mes == "abril" || mes == "mayo" || mes == "junio")) {
//     console.log("Puede ser que sea otoño")
// }

// let edad = 18

// if(edad >= 18) {
//     console.log("Podes comprar en la vinoteca")
// } else {
//     console.log("No podes comprar")
// }



// FOR
// for("desde"; "hasta"; "actualizacion") {
//     // bloque de codigo a ejecutar
// }

// for(let i=1; i<=10; i++) {
//     console.log(i)
// }

// let numero = parseInt(prompt("Bienvenido! Ingresa la tabla de multiplicar que desees"))
// console.log("Tabla de multiplicar del: " + numero)
// for(let i=1; i<=15; i++) {
//     let resultado = numero*i
//     console.log(numero + "x" + i + ": " + resultado)
// }


// console.log("Cuenta regresiva!")
// for(let i=10; i>=1; i--) {
//     console.log(i)
//     // if(i==2) {
//     //     console.log("Abortamos el despegue")
//     //     break
//     // }
//     if(i==1) {
//         console.log("Despegue!")
//     }
// }


// WHILE
// let continuar = true
// while(continuar) {
//     let numero = parseInt(prompt("Bienvenido! Ingresa la tabla de multiplicar que desees"))
//     console.log("Tabla de multiplicar del: " + numero)
//     for(let i=1; i<=5; i++) {
//         let resultado = numero*i
//         console.log(numero + "x" + i + ": " + resultado)
//     }
//     let confirmacion = prompt("Desea hacer otro calculo?(si/no)").toLowerCase()
//     if(confirmacion == "no") {
//         continuar = false
//         console.log("Gracias!!")
//     }
// }


// SWITCH-CASE

let continuar = true
while(continuar) {
    let menu = parseInt(prompt("Ingrese 1 para ver su cuenta, 2 para extraccion, 3 para deposito, otro numero para salir"))
    switch(menu) {
        case 1:
            console.log("Total de la cuenta: $300.000")
            break
        case 2:
            console.log("Limite de extraccion: $50.000")
            break
        case 3:
            console.log("Limite de deposito: $70.000")
            break
        default:
            console.log("Opcion incorrecta")
    }
    let confirmacion = prompt("Desea hacer otra operacion?(si/no)").toLowerCase()
    if(confirmacion == "no") {
        continuar = false
        console.log("Retire su tarjeta")
    }
}