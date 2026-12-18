import { ConflictException } from '@nestjs/common';
import { PaymentsService } from './payments.service';
describe('PaymentsService idempotency', () => {
  it('replays the stored result for the same key', () => { const service = new PaymentsService(); const input = { orderId: 'order-1', amount: 10, currency: 'PKR' }; const first = service.process(input, 'same-key'); const second = service.process(input, 'same-key'); expect(second.paymentId).toBe(first.paymentId); expect(second.replayed).toBe(true); });
  it('rejects a key reused with another payload', () => { const service = new PaymentsService(); service.process({ orderId: 'a', amount: 10, currency: 'PKR' }, 'same-key'); expect(() => service.process({ orderId: 'b', amount: 20, currency: 'PKR' }, 'same-key')).toThrow(ConflictException); });
});
