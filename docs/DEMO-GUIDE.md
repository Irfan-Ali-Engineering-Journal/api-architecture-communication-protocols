# Recording Demo Guide

1. Run `npm install`, `npm run seed`, and `npm run start:all`. This starts REST, GraphQL, WebSockets, SSE, and gRPC together.
2. Open Swagger and show `GET /products`.
3. Demonstrate `limit`, `skip`, `category`, search, and the cursor returned in metadata.
4. Open GraphQL and compare a small field selection with a larger selection. Use `lookupCount` to make the data-store lookup instrumentation visible.
5. Open the gRPC browser console; call `PaymentService/ProcessPayment`; show the `.proto` contract and an invalid amount error.
6. Run `node demo/websocket-client.js` and show the emitted `chat.message` event.
7. Open the multi-user WebSocket page, enter a conversation room, add multiple participants, and connect everyone. Send messages from any panel to see all participants in that room update live.
8. Open `demo/sse.html` from a local static server, or run `curl -N` against the SSE endpoint.
8. POST an order and point out that payment is synchronous while the event-bus log represents asynchronous consumers.
9. Repeat the payment request with the same idempotency key and compare `paymentId` values.

The event bus and data store are teaching simulations. They do not provide broker durability, retries, or cross-process consistency.
