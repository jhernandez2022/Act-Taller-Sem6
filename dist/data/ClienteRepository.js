import { readFile, writeFile } from "fs/promises";
export class ClienteRepository {
    ruta = "./src/data/clientes.json";
    async obtenerClientes() {
        const data = await readFile(this.ruta, "utf-8");
        return JSON.parse(data);
    }
    async guardarClientes(clientes) {
        await writeFile(this.ruta, JSON.stringify(clientes, null, 2), "utf-8");
    }
}
