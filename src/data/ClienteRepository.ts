import { readFile, writeFile } from "fs/promises";
import { Cliente } from "../models/Cliente.js";

export class ClienteRepository {

    private ruta = "./src/data/clientes.json";

    async obtenerClientes(): Promise<Cliente[]> {
        const data = await readFile(this.ruta, "utf-8");
        return JSON.parse(data);
    }

    async guardarClientes(clientes: Cliente[]): Promise<void> {
        await writeFile(
            this.ruta,
            JSON.stringify(clientes, null, 2),
            "utf-8"
        );
    }

}