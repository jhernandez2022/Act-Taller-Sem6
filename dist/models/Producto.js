export class Producto {
    id;
    nombre;
    descripcion;
    precio;
    stock;
    categoria;
    estado;
    constructor(id, nombre, descripcion, precio, stock, categoria, estado) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.stock = stock;
        this.categoria = categoria;
        this.estado = estado;
    }
}
