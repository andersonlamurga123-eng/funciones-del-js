 
/*Investigacion:El area de un circulo es = PI * R^2
*/ 

function calculo(RADIO){
    return areCirculo = Math.PI * RADIO ** 2;


}


/*let pruebaFuncionCalculo = calculo(3)
console.log(pruebaFuncionCalculo)*/


function calcularArea() {
    /*Prueba unataria
    console.log("Hola desde estilo.js");*/

    let  radio = document.getElementById("radio").value 
    let resultado   = document.getElementById("resultado")
    if (radio <= 0) { 
    resultado.innerHTML = `el radio no puede ser menor o igual a cero` ;

    }else{
    let area = calculo(radio);

    /* prueba unitaria 
    console.log(area);*/
    resultado.innerHTML = `el area del circulo es : ${area}`;
}

}

