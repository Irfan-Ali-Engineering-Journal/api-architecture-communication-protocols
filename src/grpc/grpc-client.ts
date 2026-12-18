import { credentials, loadPackageDefinition } from '@grpc/grpc-js';
import { loadSync } from '@grpc/proto-loader';
import { join } from 'node:path';
const definition = loadSync(join(process.cwd(), 'src/grpc/payment.proto'), { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true });
const proto = loadPackageDefinition(definition) as any;
export function processPaymentViaGrpc(request: { orderId: string; amount: number; currency: string }) {
  const client = new proto.payment.PaymentService('localhost:50051', credentials.createInsecure());
  return new Promise((resolve, reject) => client.ProcessPayment(request, (error: Error, response: unknown) => error ? reject(error) : resolve(response)));
}
