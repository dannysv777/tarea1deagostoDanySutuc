function calcular_cifras(){
    let numero=document.getElementById("dato").value;
    if (numero.length > 3){
        alert("El numero ingresado es mayor a 3 cifras, ingrese un numero de 3 cifras o menos.");
        return;
    }else{
        let cifra = numero.length;
        switch (cifra){
            case 1:
                document.getElementById("respuesta").innerHTML = "El numero es de 1 cifra";
                break;
            case 2:
                document.getElementById("respuesta").innerHTML = "El numero es de 2 cifras";
                break;     
            case 3:
                document.getElementById("respuesta").innerHTML = "El numero es de 3 cifras";
                break;
        }
        }
}