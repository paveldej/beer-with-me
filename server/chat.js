import mongoose from "mongoose";
import { Server } from 'socket.io'
import { beerWithMeSchema } from "./models/DatabaseSchema.js";
import { chatroomSchema } from "./models/DatabaseSchema.js";
import { messageSchema } from "./models/DatabaseSchema.js";



const BeerWithMe = mongoose.model("Post", beerWithMeSchema);
const chatroomInstance = mongoose.model('Chatroom', chatroomSchema)
const messageInstance = mongoose.model('Message', messageSchema)
async function sendHistoryChats(post_id,socket) {
  try {
    let chatroom = await chatroomInstance.findOne({
      post_id: post_id
    }) || await chatroomInstance.findOne({
      post_id: new mongoose.Types.ObjectId(post_id)
    });

    if (chatroom === null) {
      socket.emit("chatHistory", { messages: [] });
      return;
    }
    const messages = await messageInstance.find({
      _id: { $in: chatroom.messages }
    });

socket.emit("chatHistory", { messages });
    socket.emit("chatHistory", { messages });

  } catch (err) {
    console.error("Error fetching chat history:", err);
  }
}

export function initChat(httpServer) { // export to app
  const io = new Server(httpServer, {
    cors: { origin: "http://localhost:5173" }
  });

io.on("connection", (socket) => {
  try{
    console.log('User connected');
    socket.on('joinChat', async({BeerWithMePostId,userId}) => {
    const beerWithMePostVar = await BeerWithMe.findById(BeerWithMePostId);
    sendHistoryChats(BeerWithMePostId, socket);
    if(!beerWithMePostVar || (!beerWithMePostVar.subscribers.includes(new mongoose.Types.ObjectId(userId)) && beerWithMePostVar.creator_id !=new mongoose.Types.ObjectId(userId) ))
      return
      // make sure user is in the chat

        socket.join(BeerWithMePostId);
        console.log(`User ${userId} joined room ${BeerWithMePostId}`);
        socket.emit("joinedBeerWithMePostId", { BeerWithMePostId: BeerWithMePostId });
    }); 
      socket.on("sendMessage", async ({ BeerWithMePostId, userId, message }) => {
        const data = await messageInstance.create(
        {
            timestamp: Date.now(),
            sender_id: userId,
            text: message
        }
      )
      let chatroom = await chatroomInstance.findOne({post_id:  new mongoose.Types.ObjectId(BeerWithMePostId)});
      if (chatroom === null){
           chatroom = await chatroomInstance.create(
            {
                post_id: new mongoose.Types.ObjectId(BeerWithMePostId),
                messages: [] 
            }
        )
      }
      chatroom.messages.push(data);
      await data.save();
      await chatroom.save();
        io.to(BeerWithMePostId).emit("newMessage", {
            userId,
            message,
            timestamp: Date.now(),

    });
  });
}
catch{
  console.error("something went wrong",error);
}
});}