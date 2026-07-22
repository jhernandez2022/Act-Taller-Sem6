export class Cliente {
    id;
    nombre;
    apellido;
    correo;
    telefono;
    direccion;
    estado;
    constructor(id, nombre, apellido, correo, telefono, direccion, estado) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.correo = correo;
        this.telefono = telefono;
        this.direccion = direccion;
        this.estado = estado;
    }
}
