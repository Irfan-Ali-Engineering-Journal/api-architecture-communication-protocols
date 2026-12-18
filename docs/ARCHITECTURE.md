# Connectly Architecture

Connectly is a deliberately small teaching system. The application shares one in-memory data store so the REST and GraphQL examples operate on the same products.

```text
Mobile / Web Client
        |
        v
 REST / GraphQL / WebSocket / SSE entry points
        |
        +--> ProductsService --> DataStoreService --> JSON fixtures
        |
        +--> OrdersService --> PaymentsService (synchronous)
                              |
                              +--> EventBusService (asynchronous demo)
                                    |--> notification consumer
                                    |--> analytics consumer

Order Service --gRPC/Protobuf--> Payment Service (standalone demo process)
```

## Communication choices

- REST is used for resource-oriented products, orders, and payments.
- GraphQL is used when a client needs to select a precise product shape.
- gRPC demonstrates typed internal service communication over HTTP/2.
- WebSockets support bidirectional support-chat messages.
- SSE supports one-way order-status streaming over HTTP.
- The event bus demonstrates work that can happen after an order response; it is not a durable broker.

## Request flow

HTTP requests pass through NestJS routing, validation, a thin controller, a service, and the shared data store. An order first completes the payment call synchronously. Once the order is stored, an `OrderPlaced` event is published to the in-memory subject.

## Production limitations

The store, idempotency records, and event bus are process-local. A production deployment would need a durable database, shared idempotency storage, broker delivery semantics, authentication, authorization, observability, retries, and a real service-discovery strategy.
