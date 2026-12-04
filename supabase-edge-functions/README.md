# Supabase Edge Function: Relay URL

1. Open [your IP, Supabase example](https://my.prontaro.com/ips?example=supabase). Create a Relay to your partner host and copy its URL.
2. Save `PRONTARO_RELAY_URL` in Supabase Edge Function Secrets. Deploy `supabase/functions/egress-check` with `supabase functions deploy egress-check` or the Supabase dashboard.
3. Invoke `egress-check` and compare the Relay journal with your IP card. If the partner is unavailable, test first with a temporary Relay to `ip.prontaro.net`.

See [Supabase docs](https://prontaro.com/docs/integrations/supabase/).
