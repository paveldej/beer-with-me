import { io } from 'socket.io-client'

const socket = io('http://localhost:3000')

socket.on('connect', () => {
  console.log('Connected as:', socket.id)

  socket.emit('joinChat', {
    BeerWithMePostId: '692993805b0f3f28bc528936',
    userId: '69287d454d3b17770f7066b5'
  })
  socket.on('chatHistory', (data) => {
    console.log('history messages:', data)
  })
  socket.emit('sendMessage', {
    BeerWithMePostId: '692993805b0f3f28bc528936',
    userId: '69287d454d3b17770f7066b5',
    message: 'Hello everyone!'
  })
})

socket.on('newMessage', (data) => {
  console.log('Incoming:', data)
})
