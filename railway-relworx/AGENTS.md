# Relworx service
- Keep the Railway service dependency-free and isolated from the website runtime; Node HTTP and filesystem APIs belong only here.
- Verify Firebase token signatures and explicitly configured administrator UIDs before wallet access, payouts, products or Visa; browser origins are not authorization.
- Persist initiation claims on a Railway volume before provider calls, never automatically retry money-moving requests, and poll Relworx for authoritative status.
- Verify callback signatures using the exact configured URL, timestamp and sorted documented fields; never trust unsigned amount fields.
- function.ts is the standalone Railway Bun-editor delivery; keep its service logic synchronized with server.mjs and launch unconditionally because editor execution has no reliable argv file path.
