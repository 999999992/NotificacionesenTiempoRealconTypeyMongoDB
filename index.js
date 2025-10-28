const http = require('http');
const app = require('./app');
const { Server } = require('socket.io');
const { initSocket } = require('./websocket/socket.gateway');
const { connectDatabase } = require('./src/providers/typeorm.provider');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST'],
  },
});

initSocket(io);

const { setSocketIO } = require('./src/module/user/schema/user.controller');
setSocketIO(io);

connectDatabase().then(() => {
  server.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
  });
});