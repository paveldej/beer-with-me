import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io'

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });

io.on("connection", (socket) => {
    console.log('User connected');
    socket.on('joinChat', async({barId,creatorId,userId}) => {
        const room = barId + creatorId;
        socket.join(room);
        console.log(`User ${userId} joined room ${room}`);
        socket.emit("joinedRoom", { roomId: room });
    }); 
      socket.on("sendMessage", ({ barId, userId, creatorId, message }) => {
        const room = barId + creatorId;
        io.to(room).emit("newMessage", {
            userId,
            message,
            timestamp: Date.now(),
    });
        io.to(room).emit("recieveMessage", { message: message});
  });
});

httpServer.listen(3000);