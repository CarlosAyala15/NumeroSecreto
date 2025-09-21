// CREAMOS FUNCIÓN PARA GENERAL UN NÚMERO AL AZAR DEL 1 AL 10
function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento(`p`,`Ya se sortearon todos los números posibles`);
    }   else {
        
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();  
        }else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }   
}

let numeroSecreto = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let intentos = 0;

// JAVASCRIP LEE EL CÓDIGO LINEA A LINEA, PERO PRIMERO DETECTA SI HAY FUNCIONES Y LAS DEJA GUARDADAS. POR ESO PUEDO COLOCAR UNA FUNCION AL PRIOIPIO O AL FINAL.

// CREAMOS UN CONTADOR COMO VARIABLE INICIANDOLA EN 1


// ESTA FUNCION NOS AYUDA A ENLAZAR LA INFORMACIÓN Y MODIFICAR ELEMENTOS DEL ARCHIVO HTML 
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//SOLO PUEDO LLAMAR UNA FUNCION EN HTML SI ESTÁ LIGADA A UN EVENTO (onclick .. ETC). 

// SE UTILIZA LA FUNCIÓN PARA ASIGNAR EL TEXTO DESEADO, ELEMENTO= H1, TEXTO= JUEGUITO.
asignarTextoElemento('h1',"Adivina el número secreto");
asignarTextoElemento('p',"Por favor ingrese un número del 1 al 10:");

// ES IMPORTANTE USAR CAMELCASE COMO BUENA PRACTICA Y TAMBIÉN TRATAR DE OPTIMIZAR EL CODIGO EN LA MENOR CANTIDAD DE LINEAS POSIBLES(RENDERIZAR)

// AQUÍ CREAMOS LA FUNCIÓN PARA VALIDAR SI EL NÚMERO QUE INGRESA EL USUARIO ES CORRECTO O NO. 
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
// AQUÍ VERIFICAMOS EL TIPO DE VALOR QUE RECOGE EL GET POR ID. CON AYUDA DEL TYPEOF     
    //typeof se usa para saber el tipo de valor (numero, texto etc)
    /*console.log(typeof(numeroDeUsuario)); 
    console.log(typeof(numeroSecreto));
    console.log(numeroSecreto);
    console.log(numeroDeUsuario);
    console.log(numeroSecreto === numeroDeUsuario);*/

    //USAMOS UN CONDICIONAL if/ELSE PARA MOSTRAR UN TEXTO DIFERENTE CUANDO EL USUARIO ACIERTE O NO EL NÚMERO
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p",`Felicidades !! Acertaste en ${intentos} ${(intentos===1) ? "intento" : "intentos"}`); //FUNCION PARA CONECTAR Y MODIF. PARRAFO EN HTML.
        document.getElementById("reiniciar").removeAttribute("disabled");   
    } else { 
        if (numeroDeUsuario>numeroSecreto){
            asignarTextoElemento("p", "Escribiste un número mayor al número secreto")
        } else {(numeroDeUsuario<numeroSecreto)
            asignarTextoElemento("p", "Escribiste un número menor al número secreto")
        }
        intentos++;
        limpiarCaja();
    }
    return;
}
//USANDO EL QUERY SELECTOR PARA MODIFICAR UN ARCHIVO DEL HTML PUEDO DEFINIR SI QUIERO
// USARLO POR EL "ID" DEL ELEMENTO USANDO EL SIMBOLO "#"

function limpiarCaja() {
    /* FORMA LARGA
    let valorCaja = document.querySelector(`#valorUsuario`);
    valorCaja.value = "";*/
    // FORMA CORTA
    document.querySelector(`#valorUsuario`).value = "";
}

function condicionesIniciales() {
    asignarTextoElemento('h1',"Adivina el número secreto");
    asignarTextoElemento('p',"Por favor ingrese un número del 1 al 10:");
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;  
}

condicionesIniciales();

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector(`#reiniciar`).setAttribute("disabled","true");
}


