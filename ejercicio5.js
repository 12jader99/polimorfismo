class Shape {
    calcularArea() {
        return "No definido";
    }
}

class Circle extends Shape {
    radio;

    constructor(radio) {
        super();
        this.radio = radio;
    }

    calcularArea() {
        return Math.PI * this.radio * this.radio;
    }
}

class Triangle extends Shape {
    base;
    altura;

    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea() {
        return (this.base * this.altura) / 2;
    }
}

// Crear instancias
let circulo = new Circle(5);
let triangulo = new Triangle(4, 6);

// Mostrar resultados
console.log("Área del círculo:", circulo.calcularArea());
console.log("Área del triángulo:", triangulo.calcularArea());