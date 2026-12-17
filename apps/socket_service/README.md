# socket_service

Phoenix channels that push main's signals to open tabs. It has no API of its own and writes nothing.

- `notifications`: the signed-in user's signals, from the topic `user:{id}`
- `workspace:{id}`: a workspace's signals, for its active members

`SocketService.Notifications.Consumer` reads the RabbitMQ exchange `notifications`. Each message is
`{topic, event, payload}`, written by `signals.rs` in main_service. Signals of one topic keep their
order. They wait in the queue for at most 60 seconds, so an outage drops old ones.

The client connects to `/socket` with its access token. Membership is read from main's tables.

```powershell
pnpm nx run socket_service:deps
pnpm nx run socket_service:test
pnpm nx run socket_service:lint
```

Tests need no RabbitMQ, database or authentik (`config/test.exs`). The Mix umbrella is at the repo
root, so `config/` and `mix.lock` are there too.
