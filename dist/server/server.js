import http from 'http';
import { handleRoutes } from '../routes/router.js';
const PORT = 3000;
const server = http.createServer(async (req, res) => {
    await handleRoutes(req, res);
});
server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
