import { ClienteRepository } from "../data/ClienteRepository.js";
import { Cliente } from "../models/Cliente.js";

export class ClienteService {

    private clienteRepository = new ClienteRepository();

    async listarClientes(): Promise<Cliente[]> {
        return await this.clienteRepository.obtenerClientes();
    }

    async buscarCliente(id: number): Promise<Cliente | undefined> {
        const clientes = await this.clienteRepository.obtenerClientes();
        return clientes.find(cliente => cliente.id === id);
    }

    async crearCliente(cliente: Cliente): Promise<void> {
        const clientes = await this.clienteRepository.obtenerClientes();

        if (clientes.find(c => c.id === cliente.id)) {
            throw new Error("El ID ya existe.");
        }

        if (clientes.find(c => c.correo === cliente.correo)) {
            throw new Error("El correo ya existe.");
        }

        if (!cliente.nombre || cliente.nombre.trim() === "") {
            throw new Error("El nombre no puede estar vacío.");
        }

        if (!cliente.apellido || cliente.apellido.trim() === "") {
            throw new Error("El apellido no puede estar vacío.");
        }

        if (!cliente.correo || cliente.correo.trim() === "") {
            throw new Error("El correo no puede estar vacío.");
        }

        if (!cliente.telefono || cliente.telefono.trim() === "") {
            throw new Error("El teléfono no puede estar vacío.");
        }

        clientes.push(cliente);
        await this.clienteRepository.guardarClientes(clientes);
    }

    async actualizarCliente(id: number, clienteActualizado: Cliente): Promise<void> {
        const clientes = await this.clienteRepository.obtenerClientes();
        const indice = clientes.findIndex(cliente => cliente.id === id);

        if (indice === -1) {
            throw new Error("Cliente no encontrado.");
        }

        if (!clienteActualizado.nombre || clienteActualizado.nombre.trim() === "") {
            throw new Error("El nombre no puede estar vacío.");
        }

        if (!clienteActualizado.apellido || clienteActualizado.apellido.trim() === "") {
            throw new Error("El apellido no puede estar vacío.");
        }

        if (!clienteActualizado.correo || clienteActualizado.correo.trim() === "") {
            throw new Error("El correo no puede estar vacío.");
        }

        if (!clienteActualizado.telefono || clienteActualizado.telefono.trim() === "") {
            throw new Error("El teléfono no puede estar vacío.");
        }

        clientes[indice] = clienteActualizado;
        await this.clienteRepository.guardarClientes(clientes);
    }

    async eliminarCliente(id: number): Promise<void> {
        const clientes = await this.clienteRepository.obtenerClientes();
        const indice = clientes.findIndex(cliente => cliente.id === id);

        if (indice === -1) {
            throw new Error("Cliente no encontrado.");
        }

        clientes.splice(indice, 1);
        await this.clienteRepository.guardarClientes(clientes);
    }
}