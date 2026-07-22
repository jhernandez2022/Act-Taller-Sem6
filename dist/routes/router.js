import { ProductoService } from '../service/ProductoService.js';
import { ClienteService } from '../service/ClienteService.js';
const productoService = new ProductoService();
const clienteService = new ClienteService();
const parseRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => (body += chunk.toString()));
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            }
            catch (error) {
                reject(error);
            }
        });
    });
};
const sendResponse = (res, statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
};
export const handleRoutes = async (req, res) => {
    const urlParts = (req.url || '').split('/').filter(Boolean);
    const resource = urlParts[0];
    const id = urlParts[1];
    const method = req.method;
    try {
        // ================= CLIENTES =================
        if (resource === 'clientes') {
            if (method === 'GET') {
                if (!id) {
                    const clientes = await clienteService.listarClientes();
                    return sendResponse(res, 200, clientes);
                }
                const numId = Number(id);
                if (isNaN(numId))
                    return sendResponse(res, 400, { error: 'El ID debe ser un número válido' });
                const cli = await clienteService.buscarCliente(numId);
                if (!cli)
                    return sendResponse(res, 404, { error: 'Cliente no encontrado.' });
                return sendResponse(res, 200, cli);
            }
            if (method === 'POST') {
                const body = await parseRequestBody(req);
                await clienteService.crearCliente(body);
                return sendResponse(res, 201, { mensaje: 'Cliente creado correctamente', cliente: body });
            }
            if (method === 'PUT') {
                if (!id)
                    return sendResponse(res, 400, { error: 'ID requerido para actualizar' });
                const numId = Number(id);
                if (isNaN(numId))
                    return sendResponse(res, 400, { error: 'El ID debe ser un número válido' });
                const body = await parseRequestBody(req);
                await clienteService.actualizarCliente(numId, body);
                return sendResponse(res, 200, { mensaje: 'Cliente actualizado correctamente', cliente: body });
            }
            if (method === 'DELETE') {
                if (!id)
                    return sendResponse(res, 400, { error: 'ID requerido para eliminar' });
                const numId = Number(id);
                if (isNaN(numId))
                    return sendResponse(res, 400, { error: 'El ID debe ser un número válido' });
                await clienteService.eliminarCliente(numId);
                return sendResponse(res, 200, { mensaje: 'Cliente eliminado correctamente' });
            }
        }
        // ================= PRODUCTOS =================
        if (resource === 'productos') {
            if (method === 'GET') {
                if (!id) {
                    const productos = await productoService.listarProductos();
                    return sendResponse(res, 200, productos);
                }
                const numId = Number(id);
                if (isNaN(numId))
                    return sendResponse(res, 400, { error: 'El ID debe ser un número válido' });
                const prod = await productoService.buscarProducto(numId);
                if (!prod)
                    return sendResponse(res, 404, { error: 'Producto no encontrado.' });
                return sendResponse(res, 200, prod);
            }
            if (method === 'POST') {
                const body = await parseRequestBody(req);
                await productoService.crearProducto(body);
                return sendResponse(res, 201, { mensaje: 'Producto creado correctamente', producto: body });
            }
            if (method === 'PUT') {
                if (!id)
                    return sendResponse(res, 400, { error: 'ID requerido para actualizar' });
                const numId = Number(id);
                if (isNaN(numId))
                    return sendResponse(res, 400, { error: 'El ID debe ser un número válido' });
                const body = await parseRequestBody(req);
                await productoService.actualizarProducto(numId, body);
                return sendResponse(res, 200, { mensaje: 'Producto actualizado correctamente', producto: body });
            }
            if (method === 'DELETE') {
                if (!id)
                    return sendResponse(res, 400, { error: 'ID requerido para eliminar' });
                const numId = Number(id);
                if (isNaN(numId))
                    return sendResponse(res, 400, { error: 'El ID debe ser un número válido' });
                await productoService.eliminarProducto(numId);
                return sendResponse(res, 200, { mensaje: 'Producto eliminado correctamente' });
            }
        }
        return sendResponse(res, 404, { error: 'Ruta no encontrada' });
    }
    catch (error) {
        return sendResponse(res, 400, { error: error.message || 'Petición inválida' });
    }
};
