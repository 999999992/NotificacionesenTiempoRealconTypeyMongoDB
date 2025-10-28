let onlineUsers = [];

function initSocket(io) {
  io.on('connection', (socket) => {
    console.log(`Usuario conectado: ${socket.id}`);

    socket.on('register', (userId) => {
      onlineUsers.push({ userId, socketId: socket.id });
      console.log(`Usuario ${userId} registrado con ID ${socket.id}`);
    });

    socket.on('send_notification', ({ receiverId, message }) => {
      const user = onlineUsers.find((u) => u.userId === receiverId);
      if (user) {
        io.to(user.socketId).emit('receive_notification', message);
        console.log(`Notificación enviada a ${receiverId}`);
      }
    });

    socket.on('disconnect', () => {
      onlineUsers = onlineUsers.filter((user) => user.socketId !== socket.id);
      console.log(`Usuario desconectado: ${socket.id}`);
    });
  });
}

module.exports = { initSocket };