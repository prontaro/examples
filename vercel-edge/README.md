# Vercel Edge Runtime: Relay URL

[Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fprontaro%2Fexamples&root-directory=vercel-edge&env=PRONTARO_RELAY_URL)

1. Open [your IP, Vercel Edge example](https://my.prontaro.com/ips?example=vercel-edge). Create a Relay to your partner host and save its URL as the Deploy Button’s `PRONTARO_RELAY_URL` secret.
2. Deploy and call `/api/egress-check` with your partner path. Compare the Relay journal with your IP card.
3. If the partner is unavailable, test first with a temporary Relay to `ip.prontaro.net`.

The Relay URL itself is a secret. See [Vercel docs](https://prontaro.com/docs/integrations/vercel/).
