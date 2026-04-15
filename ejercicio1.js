class person {
    nombre;
    edad;
    pais;
    constructor(nombre, edad, pais) {
        this.nombre = nombre;
        this.edad = edad;
        this.pais = pais;
    }

    informacion() {
        return "nombre:" + this.nombre + " edad:" + this.edad + " pais:" + this.pais;
    }

}
// instancia de la clase
let jader = new person("jader", 26, "colombia");
console.log(jader.informacion());

let yuyeimi = new person("yuyeimi", 18, "colombia");
console.log(yuyeimi.informacion());