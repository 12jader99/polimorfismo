class Rectangulo {
    ancho;
    altura;
    constructor(ancho, altura) {
        this.ancho = ancho;
        this.altura = altura;
    }
    area() {
        return this.ancho * this.altura;
    }
    perimetro() {
        return 2 * (this.ancho + this.altura);
    }
}

// instancia de la clase
let rectangulo1 = new Rectangulo(5, 10);
console.log("Area: " + rectangulo1.area());
console.log("Perimetro: " + rectangulo1.perimetro());

