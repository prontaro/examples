# Prontaro examples

Runnable projects for sending one request from [your dedicated Prontaro IP](https://my.prontaro.com/ips). Choose your runtime, copy your personal HTTPS proxy URL or Relay URL from the dashboard, and save it as a platform secret. The examples contain no credentials.

| Runtime | Project | Connection |
|---|---|---|
| Vercel Next.js App Router | [vercel-nextjs-node](vercel-nextjs-node/) | HTTPS proxy |
| Vercel Edge Runtime | [vercel-edge](vercel-edge/) | Relay URL |
| Supabase Edge Functions | [supabase-edge-functions](supabase-edge-functions/) | Relay URL |
| Cloudflare Workers | [cloudflare-workers](cloudflare-workers/) | Relay URL |
| GitHub Actions | [github-actions](github-actions/) | Action check or forward |

Each project has its own instructions. For a permanent check, leave `ip.prontaro.net:443` in the proxy credential's **To** list. For a Relay example, create a Relay to your partner host and check its journal against your IP card. If the partner is unavailable, you can first test with a temporary Relay to `ip.prontaro.net`.

See the [integration docs](https://prontaro.com/docs/integrations/) and [Prontaro Static IP Action](https://github.com/prontaro/setup-static-ip).
