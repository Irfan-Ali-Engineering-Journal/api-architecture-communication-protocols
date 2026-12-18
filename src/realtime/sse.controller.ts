import { Controller, MessageEvent, Param, Sse } from '@nestjs/common';
import { Observable, from, concatMap, of, delay } from 'rxjs';

@Controller('v1/orders')
export class SseController {
  @Sse(':id/events')
  events(@Param('id') id: string): Observable<MessageEvent> {
    const statuses = ['confirmed', 'payment.completed', 'packed', 'shipped', 'delivered'];
    return from(statuses).pipe(concatMap((status, index) => of({ id: `${id}-${index + 1}`, type: 'order.status', data: { orderId: id, status, at: new Date().toISOString() } }).pipe(delay(index * 1000))));
  }
}
