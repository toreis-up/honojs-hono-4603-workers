1. start wrangler deployment server with `pnpm dev`
2. access to `ws://localhost:8787/ws
3. No error
4. start wrangler deployment server with `pnpm dev:remote`
5. access to `ws://localhost:8787/ws`
6. Disconnect the connection, then the following error occurs.

```
The Workers runtime canceled this request because it detected that your Worker's code had hung and would never generate a response. Refer to: https://developers.cloudflare.com/workers/observability/errors/
```

Related issue: [honojs/hono#4603](https://github.com/honojs/hono/issues/4603)
