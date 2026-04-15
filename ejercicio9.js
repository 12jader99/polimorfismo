// Clase Bank
class Bank {
    nombreBanco;
    sucursales;

    constructor(nombreBanco) {
        this.nombreBanco = nombreBanco;
        this.sucursales = this.sucursales || [];
    }

    // Método para agregar sucursal
    agregarSucursal(nombreSucursal) {
        this.sucursales.push(nombreSucursal);
        console.log("Sucursal agregada:", nombreSucursal);
    }

    // Método para eliminar sucursal
    eliminarSucursal(nombreSucursal) {
        let posicion = this.sucursales.indexOf(nombreSucursal);

        if (posicion !== -1) {
            this.sucursales.splice(posicion, 1);
            console.log("Sucursal eliminada:", nombreSucursal);
        } else {
            console.log("Sucursal no encontrada");
        }
    }

    // Método para mostrar sucursales
    mostrarSucursales() {
        console.log("Banco:", this.nombreBanco);
        console.log("Sucursales:");

        this.sucursales.forEach((sucursal, i) => {
            console.log((i + 1) + ". " + sucursal);
        });
    }
}

// Crear instancia
let banco1 = new Bank("Banco Colombia");

// Agregar sucursales
banco1.agregarSucursal("Sucursal Norte");
banco1.agregarSucursal("Sucursal Sur");
banco1.agregarSucursal("Sucursal Centro");

// Mostrar sucursales
banco1.mostrarSucursales();

// Eliminar una sucursal
banco1.eliminarSucursal("Sucursal Sur");

// Mostrar nuevamente
banco1.mostrarSucursales();