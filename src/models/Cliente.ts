export class Cliente {

    constructor(
        public id: number,
        public nombre: string,
        public apellido: string,
        public correo: string,
        public telefono: string,
        public direccion: string,
        public estado: string
    ) {}

}