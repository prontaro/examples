# Vercel Next.js Node: one outbound IP

[Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fprontaro%2Fexamples&root-directory=vercel-nextjs-node&env=PRONTARO_PROXY_URL)

1. Open [your IP, Vercel Functions example](https://my.prontaro.com/ips?example=vercel-fn). Copy the **HTTPS proxy URL** into the Deploy Button's required `PRONTARO_PROXY_URL` secret before the first deployment. Do not use `NEXT_PUBLIC_`.
2. Open `/api/egress-check` on the deployed site. The response is the observed IPv4; compare it with your IP card in the dashboard.
3. Replace the echo URL in `app/api/egress-check/route.ts` with your partner endpoint. Keep the proxy URL in Vercel Environment Variables.

The route does not expose the proxy URL to the browser. If the proxy refuses a request, undici cannot show its refusal code; check your Prontaro connection log. See [Vercel docs](https://prontaro.com/docs/integrations/vercel/).
