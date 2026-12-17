# blake3_wasm

The BLAKE3 hasher of the upload worker, compiled to Wasm. It is fed slice by slice, so a file of any
size never sits in memory whole.

The built module is committed in `packages/frontend/uploader/src/hasher/wasm`, so the frontend builds
without Rust. After changing this crate (needs `wasm-pack`):

```powershell
pnpm nx run blake3-wasm:build-wasm
pnpm nx run blake3-wasm:check-wasm    # fails when the committed module is stale
```
