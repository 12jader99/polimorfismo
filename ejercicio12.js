// Clase Universidad con encapsulamiento
class Universidad {
    #nombre;
    #departamentos;

    constructor(nombre, departamentos) {
        this.#nombre = nombre;
        this.#departamentos = departamentos;
    }

    // Agregar departamento
    agregarDepartamento(departamento) {
        this.#departamentos.push(departamento);
        console.log("Departamento agregado:", departamento);
    }

    // Eliminar departamento
    eliminarDepartamento(departamento) {
        let posicion = this.#departamentos.indexOf(departamento);

        if (posicion !== -1) {
            this.#departamentos.splice(posicion, 1);
            console.log("Departamento eliminado:", departamento);
        } else {
            console.log("Departamento no encontrado");
        }
    }

    // Mostrar departamentos
    mostrarDepartamentos() {
        console.log("Universidad:", this.#nombre);
        console.log("Departamentos:");

        this.#departamentos.forEach((dep, i) => {
            console.log((i + 1) + ". " + dep);
        });
    }

    // GET (opcional)
    getNombre() {
        return this.#nombre;
    }
}

// Crear instancia
let uni1 = new Universidad("Universidad Nacional", ["Ingeniería", "Medicina", "Derecho"]);

// Mostrar
uni1.mostrarDepartamentos();

// Eliminar uno
uni1.eliminarDepartamento("Medicina");

// Mostrar nuevamente
uni1.mostrarDepartamentos();