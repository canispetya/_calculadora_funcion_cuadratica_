window.alert("Para una función cuadrática, ingrese valor para a, b y c");

var coefa=parseFloat(prompt("Coeficiente a:"));
var coefb=parseFloat(prompt("Coeficiente b:"));
var coefc=parseFloat(prompt("Coeficiente c:"));

let resultado = disc(coefa, coefb, coefc);

function disc(a, b, c){
    discriminante=Math.pow(b, 2)-(4*a*c);
    if (discriminante<0){
        document.write("No hay soluciones en el conjunto de los números reales para la función cuadrática con los factores que acabas de ingresar.");
    } else if (discriminante==0){
        solucion=-b/(2*a);
        document.write("La función cuadrática tiene una única solución real: x = " + solucion);
    } else {
        solucion1=(-b+Math.sqrt(discriminante))/(2*a);
        solucion2=(-b-Math.sqrt(discriminante))/(2*a);
        document.write("La función cuadrática tiene dos soluciones reales: x1 = " + solucion1 + " y x2 = " + solucion2);
    }
}

