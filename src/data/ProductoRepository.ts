import { readFile, writeFile } from "fs/promises";
import { Producto } from "../models/Producto.js";

export class ProductoRepository {

    private ruta = "./src/data/productos.json";

    async obtenerProductos(): Promise<Producto[]> {
        const data = await readFile(this.ruta, "utf-8");
        return JSON.parse(data);
    }

    async guardarProductos(productos: Producto[]): Promise<void> {
        await writeFile(
            this.ruta,
            JSON.stringify(productos, null, 2),
            "utf-8"
        );
    }

}