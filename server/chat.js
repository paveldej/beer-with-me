import mongoose from "mongoose";
import { Server } from 'socket.io'
import { beerWithMeSchema } from "./models/DatabaseSchema.js";



const BeerWithMe = mongoose.model("Post", beerWithMeSchema);

export function initChat(httpServer) { // export to app
  const io = new Server(httpServer, {
    cors: { origin: "http://localhost:5173" }
  });

io.on("connection", (socket) => {
  try{
    console.log('User connected');
    socket.on('joinChat', async({BeerWithMePostId,userId}) => {
    const beerWithMePostVar = await BeerWithMe.findById(BeerWithMePostId);

    if((!beerWithMePostVar || !beerWithMePostVar.subscribers.includes(new mongoose.Types.ObjectId(userId))))
      return
      // make sure user is in the chat

        socket.join(BeerWithMePostId);
        console.log(`User ${userId} joined room ${BeerWithMePostId}`);
        socket.emit("joinedBeerWithMePostId", { BeerWithMePostId: BeerWithMePostId });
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
  console.error("something went wrong");
}
});}