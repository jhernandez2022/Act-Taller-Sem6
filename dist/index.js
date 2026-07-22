// Helper centralizado para responder JSON
export const sendJSON = (res, statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
};
// Helper para validar si un string viene vacío
export const esStringVacio = (texto) => {
    return !texto || texto.trim() === '';
};
