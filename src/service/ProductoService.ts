import { ProductoRepository } from "../data/ProductoRepository.js";
import { Producto } from "../models/Producto.js";

export class ProductoService {

    private productoRepository = new ProductoRepository();

    // Listar todos los productos
    async listarProductos(): Promise<Producto[]> {
        return await this.productoRepository.obtenerProductos();
    }

    // Buscar un producto por ID
    async buscarProducto(id: number): Promise<Producto | undefined> {
        const productos = await this.productoRepository.obtenerProductos();
        return productos.find(producto => producto.id === id);
    }

    // Crear un producto
    async crearProducto(producto: Producto): Promise<void> {

        const productos = await this.productoRepository.obtenerProductos();

        if (productos.find(p => p.id === producto.id)) {
            throw new Error("El ID ya existe.");
        }

        if (producto.nombre.trim() === "") {
            throw new Error("El nombre no puede estar vacío.");
        }

        if (producto.categoria.trim() === "") {
            throw new Error("La categoría no puede estar vacía.");
        }

        if (producto.precio < 0) {
            throw new Error("El precio no puede ser negativo.");
        }

        if (producto.stock < 0) {
            throw new Error("El stock no puede ser negativo.");
        }

        productos.push(producto);

        await this.productoRepository.guardarProductos(productos);

    }

    // Actualizar un producto
    async actualizarProducto(id: number, productoActualizado: Producto): Promise<void> {

        const productos = await this.productoRepository.obtenerProductos();

        const indice = productos.findIndex(producto => producto.id === id);

        if (indice === -1) {
            throw new Error("Producto no encontrado.");
        }

        if (productoActualizado.nombre.trim() === "") {
            throw new Error("El nombre no puede estar vacío.");
        }

        if (productoActualizado.categoria.trim() === "") {
            throw new Error("La categoría no puede estar vacía.");
        }

        if (productoActualizado.precio < 0) {
            throw new Error("El precio no puede ser negativo.");
        }

        if (productoActualizado.stock < 0) {
            throw new Error("El stock no puede ser negativo.");
        }

        productos[indice] = productoActualizado;

        await this.productoRepository.guardarProductos(productos);

    }

    // Eliminar un producto
    async eliminarProducto(id: number): Promise<void> {

        const productos = await this.productoRepository.obtenerProductos();

        const indice = productos.findIndex(producto => producto.id === id);

        if (indice === -1) {
            throw new Error("Producto no encontrado.");
        }

        productos.splice(indice, 1);

        await this.productoRepository.guardarProductos(productos);

    }

}