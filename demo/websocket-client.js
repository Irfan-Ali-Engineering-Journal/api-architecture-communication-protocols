const { io } = require('socket.io-client');
const socket = io(process.env.CONNECTLY_URL || 'http://localhost:3000');
socket.on('connect', () => { console.log('connected', socket.id); socket.emit('chat.join', { conversationId: 'conv-101' }); socket.emit('chat.message', { conversationId: 'conv-101', sender: 'customer', message: 'Where is my order?' }); });
socket.on('chat.message', console.log);
