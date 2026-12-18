import { ConflictException, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export interface PaymentRequest { orderId: string; amount: number; currency: string; }
interface Stored { fingerprint: string; response: PaymentResponse; }
export interface PaymentResponse { paymentId: string; orderId: string; amount: number; currency: string; status: string; processedAt: string; replayed?: boolean; }
@Injectable()
export class PaymentsService {
  private readonly idempotency = new Map<string, Stored>();
  process(input: PaymentRequest, key?: string): PaymentResponse {
    const fingerprint = JSON.stringify(input);
    if (key && this.idempotency.has(key)) { const found = this.idempotency.get(key)!; if (found.fingerprint !== fingerprint) throw new ConflictException('Idempotency-Key was reused with a different payload'); return { ...found.response, replayed: true }; }
    if (input.amount <= 0) throw new ConflictException('Payment amount must be positive');
    const response: PaymentResponse = { paymentId: `pay-${randomUUID()}`, orderId: input.orderId, amount: input.amount, currency: input.currency, status: 'completed', processedAt: new Date().toISOString() };
    if (key) this.idempotency.set(key, { fingerprint, response });
    return response;
  }
}
