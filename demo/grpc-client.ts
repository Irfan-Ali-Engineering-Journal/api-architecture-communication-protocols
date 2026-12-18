import { processPaymentViaGrpc } from '../src/grpc/grpc-client';

processPaymentViaGrpc({ orderId: 'order-101', amount: 799, currency: 'PKR' })
  .then((response) => { console.log(JSON.stringify(response)); process.exit(0); })
  .catch((error) => { console.error(error); process.exit(1); });
