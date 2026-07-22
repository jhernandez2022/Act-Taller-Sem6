import { readFile, writeFile } from "fs/promises";
export class ProductoRepository {
    ruta = "./src/data/productos.json";
    async obtenerProductos() {
        const data = await readFile(this.ruta, "utf-8");
        return JSON.parse(data);
    }
    async guardarProductos(productos) {
        await writeFile(this.ruta, JSON.stringify(productos, null, 2), "utf-8");
    }
}
