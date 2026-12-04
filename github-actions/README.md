# GitHub Actions: check and forward

Copy [check.yml](.github/workflows/check.yml) or [forward.yml](.github/workflows/forward.yml) into `.github/workflows/` of **your own repository**. GitHub does not run workflows from this folder. [Raw check workflow](https://raw.githubusercontent.com/prontaro/examples/main/github-actions/.github/workflows/check.yml) · [Raw forward workflow](https://raw.githubusercontent.com/prontaro/examples/main/github-actions/.github/workflows/forward.yml).

For check, copy the HTTPS proxy URL from [your IP's GitHub Actions example](https://my.prontaro.com/ips?example=gha) into a GitHub Secret named `PRONTARO_PROXY_URL`; set `PRONTARO_IP` to your IP in GitHub Variables. Run the workflow manually. The Action shows `ip`, then the next step routes only its `curl` request through the proxy. Keep `ip.prontaro.net:443` in **To** for a permanent check.

For forward, save a CLI token as `PRONTARO_KEY` and set `PRONTARO_IP` as above. The included workflow forwards to the public echo TCP endpoint as a safe first test. Replace `target` with your private database or SSH `host:port` and run your migration against the returned `local-address`. For MongoDB Atlas replica sets use the [SOCKS5 guide](https://prontaro.com/docs/integrations/mongodb-atlas/).

The workflows run on manual dispatch. Secrets are not available to fork PRs or Dependabot; do not expose production secrets to untrusted PR code. See [Action README](https://github.com/prontaro/setup-static-ip) and [GitHub Actions docs](https://prontaro.com/docs/integrations/github-actions/).
