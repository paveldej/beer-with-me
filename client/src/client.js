import { io } from 'socket.io-client'

const socket = io('http://localhost:3000')

socket.on('connect', () => {
  console.log('Connected as:', socket.id)

  socket.emit('joinChat', {
    barId: '1234',
    creatorId: '1111',
    userId: '1111'
  })
  socket.emit('sendMessage', {
    barId: '1234',
    creatorId: '1111',
    userId: '1111',
    message: 'Hello everyone!'
  })
})

socket.on('recieveMessage', (data) => {
  console.log('Incoming:', data)
})
