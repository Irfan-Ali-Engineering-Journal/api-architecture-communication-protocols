import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class RealtimeGateway {
  @WebSocketServer() server!: Server;
  handleConnection(socket: Socket) { console.log(`[websocket] connected ${socket.id}`); }
  handleDisconnect(socket: Socket) { console.log(`[websocket] disconnected ${socket.id}`); }
  @SubscribeMessage('chat.join')
  join(@MessageBody() data: { conversationId: string }, @ConnectedSocket() socket: Socket) {
    socket.join(data.conversationId);
    return { ok: true, conversationId: data.conversationId, socketId: socket.id };
  }
  @SubscribeMessage('chat.message')
  chat(@MessageBody() data: { conversationId: string; sender: string; message: string }, @ConnectedSocket() socket: Socket) {
    const payload = { event: 'chat.message', data, receivedAt: new Date().toISOString() };
    this.server.to(data.conversationId).emit('chat.message', payload);
    return { ok: true, conversationId: data.conversationId, from: socket.id };
  }
}
