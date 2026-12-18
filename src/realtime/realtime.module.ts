import { Module } from '@nestjs/common';
import { RealtimeGateway } from './websocket.gateway';
import { SseController } from './sse.controller';
@Module({ providers: [RealtimeGateway], controllers: [SseController] }) export class RealtimeModule {}
