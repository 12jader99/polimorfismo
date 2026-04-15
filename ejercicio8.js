class Animal {
    especie;
    sonido;

    constructor(especie, sonido) {
        this.especie = especie;
        this.sonido = sonido;
    }

    reproducirSonido() {
        return "El " + this.especie + " hace: " + this.sonido;
    }
}

class Perro extends Animal {
    color;

    constructor(especie, sonido, color) {
        super(especie, sonido);
        this.color = color;
    }

    reproducirSonido() {
        return super.reproducirSonido() + " y es de color " + this.color;
    }
}

// Crear instancia
let shimuelo = new Perro("shimuelo", "guau", "negro");
console.log(shimuelo.reproducirSonido());

let roki = new Perro("roki", "woof", "blanco");
console.log(roki.reproducirSonido());