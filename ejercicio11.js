class BankAccount {
    #numeroCuenta;
    #titular;
    #saldo;

    constructor(numeroCuenta, titular, saldoInicial) {
        this.#numeroCuenta = numeroCuenta;
        this.#titular = titular;
        this.#saldo = saldoInicial;
    }

    // Método para depositar
    depositar(monto) {
        this.#saldo = this.#saldo + monto;
        console.log(this.#titular + " depositó: " + monto);
    }

    // Método para retirar
    retirar(monto) {
        if (monto > this.#saldo) {
            console.log("Fondos insuficientes en la cuenta de " + this.#titular);
        } else {
            this.#saldo = this.#saldo - monto;
            console.log(this.#titular + " retiró: " + monto);
        }
    }

    // Método para transferir
    transferir(monto, cuentaDestino) {
        if (monto > this.#saldo) {
            console.log("Transferencia fallida: saldo insuficiente");
        } else {
            this.#saldo = this.#saldo - monto;
            cuentaDestino.depositar(monto); 

            console.log(this.#titular + " transfirió " + monto + " a " + cuentaDestino.getTitular());
        }
    }

    // GET (obtener datos)
    getSaldo() {
        return this.#saldo;
    }

    getTitular() {
        return this.#titular;
    }

    getNumeroCuenta() {
        return this.#numeroCuenta;
    }

    // Mostrar información
    informacion() {
        return "Cuenta: " + this.#numeroCuenta +
               " Titular: " + this.#titular +
               " Saldo: " + this.#saldo;
    }
}

// Crear cuentas
let cuenta1 = new BankAccount(101, "Juan", 50000);
let cuenta2 = new BankAccount(102, "Maria", 30000);

// Operaciones
cuenta1.depositar(10000);
cuenta1.retirar(20000);
cuenta1.transferir(15000, cuenta2);

// Mostrar resultados
console.log(cuenta1.informacion());
console.log(cuenta2.informacion());