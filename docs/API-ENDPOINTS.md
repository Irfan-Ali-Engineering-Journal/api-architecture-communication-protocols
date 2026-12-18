# API Endpoints

Start every protocol from one terminal with:

```bash
npm run start:all
```

This starts REST, GraphQL, WebSockets, SSE, and the gRPC service together. Use `npm run start:dev` only when you want the HTTP application without gRPC.

Interactive browser hub: `http://localhost:3000/demo/`  
Protocol guide: `http://localhost:3000/demo/docs.html`

## REST

Base URL: `http://localhost:3000/api/v1`

Compatibility example: `GET http://localhost:3000/api/v2/products/1` adds `discountPercentage` and `availabilityStatus` without changing the v1 response shape.

| Method | Path | Example |
|---|---|---|
| GET | `/products` | `curl "http://localhost:3000/api/v1/products?limit=2&skip=0"` |
| GET | `/products/:id` | `curl http://localhost:3000/api/v1/products/1` |
| GET | `/products/search?q=phone` | `curl "http://localhost:3000/api/v1/products/search?q=phone"` |
| GET | `/products/categories` | `curl http://localhost:3000/api/v1/products/categories` |
| GET | `/products?category=smartphones` | `curl "http://localhost:3000/api/v1/products?category=smartphones"` |
| POST | `/orders` | `curl -X POST http://localhost:3000/api/v1/orders -H "Content-Type: application/json" -d "{\"productId\":1,\"amount\":799,\"currency\":\"PKR\"}"` |
| GET | `/orders/:id` | `curl http://localhost:3000/api/v1/orders/order-101` |
| POST | `/payments` | see idempotency example below |
| GET | `/orders/:id/events` | `curl -N http://localhost:3000/api/v1/orders/order-101/events` |
| POST | `/grpc/payments` | Browser bridge for the gRPC demo page |

Pagination supports offset parameters (`limit`, `skip`) and a stable ID cursor (`limit`, `cursor`). Responses include `meta.nextCursor` when another page exists.

## Idempotent payment

```bash
curl -X POST http://localhost:3000/api/v1/payments \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: payment-order-101" \
  -d '{"orderId":"order-101","amount":1500,"currency":"PKR"}'
```

Repeat the same command. The second response contains the same `paymentId` and `replayed: true`. Reusing the key with a different body returns a conflict.

## GraphQL

Open `http://localhost:3000/graphql` and run:

```graphql
query {
  productsList(limit: 2) { total lookupCount data { id title price category } }
  searchProducts(q: "phone") { id title price }
  nPlusOneDemo(count: 5) { naiveLookups batchedLookups explanation }
}
```

## WebSocket

Install the package dependencies, then run `node demo/websocket-client.js`. The client joins `conv-101` and emits `chat.message`.
For multiple live participants, use `http://localhost:3000/demo/websocket.html`. Enter one conversation room, add as many participants as needed, and click **Connect everyone to this room**. Every participant uses an independent Socket.IO connection while sharing the same room. The gateway supports `chat.join` and room-scoped `chat.message` events.

## Swagger

Open `http://localhost:3000/api/docs` for the generated REST contract. Payment and order operations include request examples in Swagger; use the optional `Idempotency-Key` header when testing payments.

Swagger intentionally contains HTTP endpoints only. Use the interactive protocol hub for GraphQL, WebSockets, SSE, and gRPC.

## gRPC

Terminal 1: `npm run start:grpc`  
Terminal 2: keep the HTTP app running with `npm run start:dev`, then use the browser console or `grpcurl`:

```bash
grpcurl -plaintext -d '{"orderId":"order-101","amount":799,"currency":"PKR"}' \
  localhost:50051 payment.PaymentService/ProcessPayment
```
