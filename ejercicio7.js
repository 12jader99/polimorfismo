class book {
    titulo;
    autor;
    añoPublicacion;

    constructor(titulo, autor, añoPublicacion) {
        this.titulo = titulo;
        this.autor = autor;
        this.añoPublicacion = añoPublicacion;
    }   
    mostrarInfo() {
        return "Título: " + this.titulo + ", Autor: " + this.autor + ", Año de Publicación: " + this.añoPublicacion;
    }
}
class ebook extends book {
    precio;
    constructor(titulo, autor, añoPublicacion, precio) {
        super(titulo, autor, añoPublicacion);
        this.precio = precio;
    }
    mostrarInfo() {
        return super.mostrarInfo() + ", Precio: $" + this.precio;
    }
}

// Crear instancias
let cuento = new ebook("El Principito", "Antoine de Saint-Exupéry", 1943, 9.99);
console.log(cuento.mostrarInfo());

let novela = new ebook("Cien Años de Soledad", "Gabriel García Márquez", 1967, 14.99);
console.log(novela.mostrarInfo());