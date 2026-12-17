# frontend-e2e

Playwright tests of the app in Chromium. authentik, main_service and socket_service are fakes that
answer inside the browser (`src/support`), so nothing else has to run. A request to anything but the
app and the fakes fails the test.

```powershell
pnpm exec playwright install chromium    # once
pnpm nx run frontend-e2e:e2e
```

Import `test` from `src/support/fixtures`, not from Playwright. `signedIn: true` starts with a session.
The suite starts its own dev server on port 4310.
