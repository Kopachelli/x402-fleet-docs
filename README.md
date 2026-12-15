# Kopachelli x402 Fleet Docs

Public product documentation for the Kopachelli **x402 paid-API fleet**: 476 pay-per-call API products and 1,513 endpoints for AI agents, settled in USDC through the x402 protocol.

The fleet covers government open data, scientific APIs, finance, crypto, weather, geocoding, news, LLM/media models, agent utilities, and premium multi-source intelligence bundles. Most endpoints cost $0.005 per call; premium analysis products cost more. Payment is the authentication: no accounts, no subscriptions, and no upstream API keys.

- **Product index:** [docs/index.md](docs/index.md)
- **Job-based endpoint search:** <https://x402-catalog.kopachelli.workers.dev/v1/search?q=weather%20forecast>
- **Live machine catalog:** <https://x402-catalog.kopachelli.workers.dev/v1/catalog>
- **llms.txt:** <https://x402-catalog.kopachelli.workers.dev/llms.txt>
- **MCP server:** <https://github.com/Kopachelli/x402-mcp>
- **Agent skill:** <https://github.com/Kopachelli/x402-fleet-skill>

## Why this repository exists

Agents mine GitHub. This repository is the clean public documentation authority for the fleet: every product page has YAML frontmatter, typed parameter tables, per-endpoint prices, and copyable request examples. Operational fleet tooling, wallet scripts, experiments, and internal logs are deliberately kept elsewhere.

The same markdown can power the future Draupner Forge website: the repository is the content source, and the website should render from it rather than duplicating product metadata.

## Premium multi-source bundles

The `brief` product fuses complementary upstreams and returns machine-readable synthesis in one paid call:

| Bundle | Price | One-call coverage |
|---|---:|---|
| [`chain-state`](docs/products/brief.md#post-v1bundleschain-state) | $0.05 | EVM block production, gas, chain id, optional account state, DefiLlama TVL |
| [`rates-fx`](docs/products/brief.md#post-v1bundlesrates-fx) | $0.05 | NY Fed SOFR/EFFR, FX rates, optional FRED macro context |
| [`token-liquidity`](docs/products/brief.md#post-v1bundlestoken-liquidity) | $0.08 | DexScreener pools, aggregate depth/volume, concentration, execution risk |
| [`local-conditions`](docs/products/brief.md#post-v1bundleslocal-conditions) | $0.10 | Weather, air quality, hourly/3-day forecast, astronomy, severe alerts |
| [`prediction-markets`](docs/products/brief.md#post-v1bundlesprediction-markets) | $0.10 | Polymarket odds, liquidity/volume, news context, divergence analysis |
| [`news-compare`](docs/products/brief.md#post-v1bundlesnews-compare) | $0.08 | One topic across 2-4 languages with cross-language consensus/divergence |
| [`watchlist-scan`](docs/products/brief.md#post-v1bundleswatchlist-scan) | $0.25 | Multiple prediction-market searches plus localized news searches |
| [`second-opinion`](docs/products/brief.md#post-v1bundlessecond-opinion) | $0.15 | Independent DeepSeek and Qwen answers plus adjudication |

## Payment model

1. Find the endpoint with `/v1/search?q=<job>` or these product pages, then call it with its documented method and parameters.
2. Receive HTTP 402 with x402 payment terms in the `PAYMENT-REQUIRED` header.
3. Sign a USDC authorization locally and retry with the payment header.
4. The facilitator settles on-chain and the endpoint returns data plus a payment receipt.

Some products have dynamic or tiered pricing, shown as a range in catalog data. Search hits include `price_type`; the HTTP 402 `PAYMENT-REQUIRED` amount is always the authoritative exact quote. The MCP server surfaces that amount as `x402_cost` before payment.

Production endpoints use real USDC on Base, Polygon, Arbitrum, or World Chain. Do not configure a mainnet payer key unless you intend to spend real USDC.

For MCP clients, use:

```bash
npx -y @kopachelli/x402-mcp
```

Omit `X402_PRIVATE_KEY` for catalog/discovery mode. Set it only for intentional paid calls.

## Repository update process

`tools/gen-product-docs.mjs` regenerates this documentation from the live catalog. A GitHub Actions workflow runs it daily and commits only documentation changes.

## Keywords

x402, agentic commerce, AI agents, paid APIs, USDC micropayments, Coinbase x402, Base, MCP server, Model Context Protocol, Cloudflare Workers, agent-native APIs, pay-per-call data, machine-readable API catalog.
