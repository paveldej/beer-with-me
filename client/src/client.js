import { io } from 'socket.io-client'

const socket = io('http://localhost:3000')

socket.on('connect', () => {
  console.log('Connected as:', socket.id)

  socket.emit('joinChat', {
    BeerWithMePostId: '1234',
    userId: '1111'
  })
  socket.emit('sendMessage', {
    BeerWithMePostId: '1234',
    userId: '1111',
    message: 'Hello everyone!'
  })
})

socket.on('newMessage', (data) => {
  console.log('Incoming:', data)
})
