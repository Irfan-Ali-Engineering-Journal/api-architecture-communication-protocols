import { Global, Injectable, Module } from '@nestjs/common';
import { Subject } from 'rxjs';

export interface OrderPlacedEvent { type: 'OrderPlaced'; orderId: string; correlationId: string; at: string; }
@Injectable()
export class EventBusService {
  readonly events$ = new Subject<OrderPlacedEvent>();
  publish(event: OrderPlacedEvent) { console.log(`[event-bus] published ${event.type} ${event.orderId} correlation=${event.correlationId}`); this.events$.next(event); }
}
@Global() @Module({ providers: [EventBusService], exports: [EventBusService] }) export class EventsModule {}
