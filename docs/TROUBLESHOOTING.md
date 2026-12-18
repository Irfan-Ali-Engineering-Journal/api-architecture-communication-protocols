# Troubleshooting

- If port 3000 is occupied, set `PORT` in `.env` or stop the existing process.
- If the gRPC port is occupied, set `GRPC_PORT` before `npm run start:grpc`.
- `npm run start:all` uses two labeled processes in one terminal. Press `Ctrl+C` once to stop both.
- Run `npm run seed` after cloning to verify the fixture directory exists.
- The GraphQL IDE is available at `/graphql` only while the HTTP app is running.
- WebSocket clients connect to the application root; the REST prefix does not apply to Socket.IO.
- For SSE, use `curl -N` so the terminal does not buffer events.
- DummyJSON is not required at runtime. The checked-in fixtures make the demonstrations deterministic and offline.
