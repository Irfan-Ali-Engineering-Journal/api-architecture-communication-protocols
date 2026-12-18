import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { DataStoreService } from '../database/data-store.service';
import { EventBusService } from '../events/events.module';
import { PaymentsService } from '../payments/payments.service';

@Injectable()
export class OrdersService {
  constructor(private readonly store: DataStoreService, private readonly payments: PaymentsService, private readonly bus: EventBusService) {}
  place(input: { productId: number; amount: number; currency: string }, correlationId: string = randomUUID()) {
    const id = `order-${randomUUID().slice(0, 8)}`;
    const payment = this.payments.process({ orderId: id, amount: input.amount, currency: input.currency });
    const order = this.store.saveOrder({ id, productId: input.productId, amount: input.amount, status: payment.status, createdAt: new Date().toISOString() });
    this.bus.publish({ type: 'OrderPlaced', orderId: id, correlationId, at: new Date().toISOString() });
    return { order, payment, correlationId };
  }
  get(id: string) { return this.store.findOrder(id); }
}
