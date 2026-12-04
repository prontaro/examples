import { fetch, ProxyAgent } from 'undici';

export const runtime = 'nodejs';
export async function GET(): Promise<Response> {
  const proxyUrl = process.env.PRONTARO_PROXY_URL;
  if (!proxyUrl) return new Response('PRONTARO_PROXY_URL is missing. Add it in Vercel Environment Variables.\n', { status: 500 });
  let agent: ProxyAgent | undefined;
  try {
    agent = new ProxyAgent(proxyUrl);
    const result = await fetch('https://ip.prontaro.net', { dispatcher: agent, signal: AbortSignal.timeout(10000) });
    const body = await result.text();
    if (!result.ok) return new Response(`The IP check returned HTTP ${result.status}. Check the connection log in Prontaro.\n`, { status: 502 });
    return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  } catch {
    return new Response('The IP check failed. See the reason in your connection log in Prontaro.\n', { status: 502 });
  } finally { await agent?.close(); }
}
