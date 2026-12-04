interface Env { PRONTARO_RELAY_URL: string }
export default {
  async fetch(_request: Request, env: Env): Promise<Response> {
    if (!env.PRONTARO_RELAY_URL) return new Response('PRONTARO_RELAY_URL is missing. Add it as a Worker secret.\n', { status: 500 });
    try {
      const result = await fetch(env.PRONTARO_RELAY_URL, { signal: AbortSignal.timeout(10000) });
      if (!result.ok) {
      const body = await result.text();
      try {
        const refusal = JSON.parse(body)?.error;
        if (typeof refusal?.code === 'string' && typeof refusal?.message === 'string')
          return new Response(`${refusal.code}: ${refusal.message}\n`, { status: result.status });
      } catch { /* partner returned a different format */ }
      return new Response('Relay request failed. Check the relay in Prontaro.\n', { status: 502 });
    }
      return new Response(await result.text(), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    } catch { return new Response('Relay request failed. Check the relay in Prontaro.\n', { status: 502 }); }
  }
};
