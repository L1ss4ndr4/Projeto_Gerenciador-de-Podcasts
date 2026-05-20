import http from 'http';
import { app } from './app';

const PORT = 3333;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
