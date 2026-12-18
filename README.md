# API Architecture & Communication Protocols — NestJS

A hands-on **API Architecture and Communication Protocols** lab built with NestJS and TypeScript.

This repository demonstrates how modern applications use different API styles and communication protocols to solve different engineering problems.

It is the practical code repository for **Episode 06 of the System Design HLD Masterclass** on my YouTube channel, **Irfan Ali - Engineering Journal**.

🎥 **Watch the Episode:** https://www.youtube.com/watch?v=VIDEO_ID_HERE  
📚 **Complete HLD Masterclass Playlist:** https://www.youtube.com/playlist?list=PLAYLIST_ID_HERE

---

## 🚀 What You'll Learn

This project uses a sample e-commerce application called **Connectly** to demonstrate real-world API architecture concepts.

Instead of treating every protocol as an isolated concept, we explore how different communication approaches can coexist within one application.

### 1. REST API

- RESTful API design with NestJS
- HTTP methods and status codes
- Request/response lifecycle
- Pagination and filtering
- Centralized error handling
- Swagger / OpenAPI documentation

### 2. GraphQL

- GraphQL queries and resolvers
- Flexible client-side data selection
- Over-fetching and under-fetching
- N+1 query problem
- DataLoader and batching

### 3. gRPC & Protocol Buffers

- Service-to-service communication
- Protocol Buffer contracts (`.proto`)
- gRPC client and server
- HTTP/2 communication
- Typed RPC requests and responses

### 4. WebSockets

- Persistent connections
- Bidirectional communication
- Real-time messaging
- WebSocket connection lifecycle

### 5. Server-Sent Events (SSE)

- Server-to-client streaming
- Real-time order updates
- EventSource API
- SSE vs WebSockets

### 6. Synchronous vs Asynchronous Communication

- Synchronous service calls
- Asynchronous event-driven workflows
- Event publishers and consumers
- Notification and analytics processing

### 7. Production API Design

- API versioning
- Backward compatibility
- Offset and cursor pagination
- Consistent error responses
- Idempotency keys
- Duplicate payment prevention

### 8. Complete API Architecture

Understand how REST, GraphQL, gRPC, WebSockets, SSE, and asynchronous messaging can work together in a real-world application architecture.

---

## 🏗️ Architecture Overview

The project uses a Connectly e-commerce scenario.

```text
                    Mobile / Web Client
                            |
                            v
                       API Layer
                            |
          +-----------------+-----------------+
          |                 |                 |
          v                 v                 v
       REST API         GraphQL API      Real-time APIs
          |                 |             /         \
          v                 v        WebSockets      SSE
      Products          Flexible       Chat       Tracking
       & Orders           Data
          |
          v
      Order Service
          |
          v
     Payment Service
          |
         gRPC
          |
          v
    Payment Processing

      Order Confirmed
            |
            v
      Event Publisher
            |
            v
     Event Bus (Demo)
        /        \
       v          v
 Notifications  Analytics
```

> **Note:** The event bus and data store are simplified educational implementations. They demonstrate architectural concepts and are not intended to provide the durability and distributed guarantees of production message brokers or databases.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Backend Framework:** NestJS
- **API Architecture:** REST and GraphQL
- **RPC:** gRPC
- **Serialization:** JSON and Protocol Buffers
- **Real-Time Communication:** WebSockets and SSE
- **API Documentation:** Swagger / OpenAPI
- **Testing:** Jest
- **Sample Data:** DummyJSON

---

## 📦 Getting Started

### Prerequisites

- Node.js (use the version specified in the project configuration)
- npm
- Basic understanding of JavaScript/TypeScript and HTTP APIs

### Installation

```bash
git clone https://github.com/MohammadIrfanAli/api-architecture-communication-protocols.git
cd api-architecture-communication-protocols
npm install
```

### Prepare sample data

```bash
npm run seed
```

### Start the application

```bash
npm run start:dev
```

### Start all API protocols together

REST, GraphQL, WebSockets, SSE, and gRPC can all be started from one terminal:

```bash
npm run start:all
```

This starts the HTTP application on port `3000` and the gRPC Payment Service on port `50051`.

### Start only the gRPC service

```bash
npm run start:grpc
```

Check the project documentation for the exact startup requirements and available scripts.

---

## 🔍 Explore the APIs

Once the application is running:

| Resource | URL |
|---|---|
| REST API | http://localhost:3000/api/v1 |
| Swagger Documentation | http://localhost:3000/api/docs |
| GraphQL API | http://localhost:3000/graphql |
| WebSocket | See [`docs/API-ENDPOINTS.md`](docs/API-ENDPOINTS.md) |
| SSE Order Tracking | http://localhost:3000/api/v1/orders/order-101/events |
| Interactive Demo Hub | http://localhost:3000/demo/ |
| Protocol Guide | http://localhost:3000/demo/docs.html |

See [`docs/API-ENDPOINTS.md`](docs/API-ENDPOINTS.md) for all endpoints and example requests.

For browser-based demonstrations, open the [Interactive Demo Hub](http://localhost:3000/demo/). It includes consoles for GraphQL, WebSockets, SSE, and gRPC, plus a plain-language [Protocol Guide](http://localhost:3000/demo/docs.html).

---

## 📚 Project Documentation

| Document | Description |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | System architecture and communication flows |
| [API Endpoints](docs/API-ENDPOINTS.md) | API reference and example requests |
| [Demo Guide](docs/DEMO-GUIDE.md) | Practical demonstrations and commands |
| [Scene Mapping](docs/SCENE-MAPPING.md) | Connects implementation modules to video scenes |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Common setup and runtime issues |

---

## 🎯 Who Is This Repository For?

This repository is useful for:

- Backend Engineers
- Full Stack Engineers
- Software Engineers
- System Design Interview Preparation
- NestJS Developers
- Developers learning API architecture
- Engineers exploring microservices communication
- Developers preparing for senior and principal engineering roles

Whether you're learning API design or preparing for system design interviews, this project provides practical examples to help you understand when and why different communication approaches are used.

---

## 🎓 Part of the System Design HLD Masterclass

This repository is part of my ongoing **System Design HLD Masterclass**, where I explain system design concepts through practical examples, architecture diagrams, and real-world engineering scenarios.

📺 **Watch Episode 06 — API Architecture & Communication Protocols:**

https://www.youtube.com/watch?v=VIDEO_ID_HERE

📚 **Explore the Complete HLD Masterclass Playlist:**

https://www.youtube.com/playlist?list=PLAYLIST_ID_HERE

---

## 👨‍💻 About Me

I'm **Muhammad Irfan Ali**, a Senior Full Stack Software Engineer passionate about software architecture, system design, backend engineering, cloud technologies, and AI-powered applications.

I share practical engineering knowledge, architecture breakdowns, technical tutorials, and lessons from real-world software development.

- YouTube: [Irfan Ali - Engineering Journal](https://www.youtube.com/@irfanaliengineer)
- GitHub: [MohammadIrfanAli](https://github.com/MohammadIrfanAli)
- LinkedIn: [Muhammad Irfan Ali](https://linkedin.com/in/muhammad-irfan-ali-engineer/)
- Portfolio: [irfanaliengineer.com](https://www.irfanaliengineer.com)

If you find this repository helpful, please consider giving it a ⭐ Star!

**Keep learning, keep building, and think like an engineer.**

---

## 📄 License

This project is licensed under the MIT License.
