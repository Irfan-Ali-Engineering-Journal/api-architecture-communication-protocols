import { Server, ServerCredentials, status, loadPackageDefinition } from '@grpc/grpc-js';
import { loadSync } from '@grpc/proto-loader';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';

const definition = loadSync(join(process.cwd(), 'src/grpc/payment.proto'), { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true });
const proto = loadPackageDefinition(definition) as any;
const service = proto.payment.PaymentService.service;
const server = new Server();
server.addService(service, { ProcessPayment(call: any, callback: any) { const { orderId, amount, currency } = call.request; if (!orderId || amount <= 0) return callback({ code: status.INVALID_ARGUMENT, message: 'orderId and positive amount are required' }); callback(null, { paymentId: `pay-${randomUUID().slice(0, 8)}`, status: 'completed', message: `Payment processed in ${currency}` }); } });
const port = process.env.GRPC_PORT || '50051';
server.bindAsync(`0.0.0.0:${port}`, ServerCredentials.createInsecure(), (error) => { if (error) throw error; console.log(`gRPC PaymentService listening on ${port}`); });
