class Employee {
    nombre;
    salario;

    constructor(nombre, salario) {
        this.nombre = nombre;
        this.salario = salario;
    }

    calcularSalarioAnual() {
        return this.salario * 12;
    }
}

class Manager extends Employee {
    departamento;
    bono;

    constructor(nombre, salario, departamento, bono) {
        super(nombre, salario);
        this.departamento = departamento;
        this.bono = bono;
    }

    calcularSalarioAnual() {
        return (this.salario * 12) + this.bono;
    }
}

// Crear instancias
let gerente1 = new Manager("Carlos", 2000, "Ventas", 5000);
let gerente2 = new Manager("Ana", 3000, "Marketing", 8000);

// Mostrar resultados
console.log("Salario anual de " + gerente1.nombre + ": " + gerente1.calcularSalarioAnual());
console.log("Salario anual de " + gerente2.nombre + ": " + gerente2.calcularSalarioAnual());