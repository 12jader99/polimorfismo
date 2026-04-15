class Product {
    id;
    nombre;
    precio;

    constructor(id, nombre, precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }

    // Método para calcular total
    calcularTotal(cantidad) {
        return this.precio * cantidad;
    }
}

// Subclase
class PersonalCareProduct extends Product {
    garantia; // en meses o años

    constructor(id, nombre, precio, garantia) {
        super(id, nombre, precio);
        this.garantia = garantia;
    }

    // Polimorfismo (sobrescribir método)
    calcularTotal(cantidad) {
        let total = super.calcularTotal(cantidad);

        // ejemplo: costo adicional por garantía
        let costoGarantia = this.garantia * 5; 

        return total + costoGarantia;
    }
}

// Crear instancia
let producto1 = new PersonalCareProduct(1, "Shampoo", 10000, 12);

// Calcular total
let total = producto1.calcularTotal(2);

console.log("Producto:", producto1.nombre);
console.log("Precio total:", total);