class vehiculo {
    marca;
    modelo;
    año; 
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }
    informacion() {
        return "marca:" + this.marca + " modelo:" + this.modelo + " año:" + this.año;
    }   
}
class automovil extends vehiculo {
    puertas;
    constructor(marca, modelo, año, puertas) {
        super(marca, modelo, año);
        this.puertas = puertas;
    }
    informacion() {
        return super.informacion() + " puertas:" + this.puertas;
    }
}

// instancia de la clase
let carro = new automovil("Toyota", 1999, 2020, 4);
console.log(carro.informacion());
