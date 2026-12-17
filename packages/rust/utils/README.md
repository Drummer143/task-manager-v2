# utils

Shared by the Rust services. Its Nx project is `backend-utils`.

- `auth_middleware`: checks users' access tokens against authentik's keys
- `service_auth`: the guard of `/internal/*`, a shared secret separate from user tokens
- `types`: JWKS and the contract of `POST /internal/assets/access`
- `shutdown_signal`, `swagger`
