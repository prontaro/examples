# Cloudflare Worker: Relay URL

1. Open [your IP, Workers example](https://my.prontaro.com/ips?example=workers). Create a Relay to your partner host and copy its URL.
2. Run `npx wrangler secret put PRONTARO_RELAY_URL` in this folder, paste the URL, then run `npx wrangler deploy`.
3. Call the Worker and compare the Relay journal with your IP card. If the partner is unavailable, test first with a temporary Relay to `ip.prontaro.net`.

The Relay URL itself is a secret; do not put it in `wrangler.toml`, code or committed `.dev.vars`. See [Cloudflare Workers docs](https://prontaro.com/docs/integrations/cloudflare-workers/).
