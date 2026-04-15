class bankaccount {
    numero_de_cuenta;
    saldo;
    constructor(numero_de_cuenta, saldo) {
        this.numero_de_cuenta = numero_de_cuenta;
        this.saldo = saldo;
    }   
    depositar(cantidad) {
        this.saldo = this.saldo + cantidad;
        console.log("Depósito exitoso: " + this.saldo);
    }
    retirar(monto) {
        if (monto > this.saldo) {
            console.log("Fondos insuficientes");    
        } else {
            this.saldo = this.saldo - monto;
            console.log("Retiro exitoso: " + this.saldo);
        }   
    }
    getSaldo() {
        return this.saldo;
    }
}

// instancia de la clase
let cuenta1 = new bankaccount("Jader", 1000);
console.log("Saldo inicial: " + cuenta1.getSaldo());


let cuenta2 = new bankaccount("María", 2000);
console.log("Saldo inicial: " + cuenta2.getSaldo());

//operaciones
cuenta1.depositar(500);
cuenta1.retirar(200);

cuenta2.depositar(1000);
cuenta2.retirar(3000);


