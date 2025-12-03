import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io'

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });

io.on("connection", (socket) => {
  try{
    console.log('User connected');
    socket.on('joinChat', async({BeerWithMePostId,userId}) => {
        
        socket.join(BeerWithMePostId);
        console.log(`User ${userId} joined room ${BeerWithMePostId}`);
        socket.emit("joinedBeerWithMePostId", { BeerWithMePostIdId: BeerWithMePostId });
    }); 
      socket.on("sendMessage", ({ BeerWithMePostId, userId, message }) => {
        
        io.to(BeerWithMePostId).emit("newMessage", {
            userId,
            message,
            timestamp: Date.now(),

    });
  });
}
catch{
  console.log("something went wrong");
}
});

httpServer.listen(3000);