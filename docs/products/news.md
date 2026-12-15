---
name: news
category: media
price_usdc: "0.005"
url: https://news.kopachelli.workers.dev
endpoints: 12
networks: "eip155:8453+137+42161+480"
---
# news — x402 paid API

Real-time global news via APITube: 300k+ sources. Search articles, top headlines, local news, story clusters, topics, industries, entities, trends, autocomplete, counts. Sentiment + entity enrichment included. $0.005/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://news.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 12
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/news`
Example:

`GET https://news.kopachelli.workers.dev/v1/news?q=bitcoin&per_page=5`

### `GET /v1/top-headlines`
Example:

`GET https://news.kopachelli.workers.dev/v1/top-headlines?category=technology&country=us`

### `GET /v1/local`
Example:

`GET https://news.kopachelli.workers.dev/v1/local?location=Cape Town`

### `GET /v1/story/{id}`
Example:

`GET https://news.kopachelli.workers.dev/v1/story/{story_id}`

### `GET /v1/category/{category}`
Example:

`GET https://news.kopachelli.workers.dev/v1/category/technology`

### `GET /v1/topic/{topic}`
Example:

`GET https://news.kopachelli.workers.dev/v1/topic/artificial-intelligence`

### `GET /v1/industry/{industry}`
Example:

`GET https://news.kopachelli.workers.dev/v1/industry/finance`

### `GET /v1/entity/{entity}`
Example:

`GET https://news.kopachelli.workers.dev/v1/entity/openai`

### `GET /v1/trends`
Example:

`GET https://news.kopachelli.workers.dev/v1/trends`

### `GET /v1/count`
Example:

`GET https://news.kopachelli.workers.dev/v1/count?q=climate`

### `GET /v1/autocomplete`
Example:

`GET https://news.kopachelli.workers.dev/v1/autocomplete?q=artificial`

### `GET /v1/balance`
Example:

`GET https://news.kopachelli.workers.dev/v1/balance`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
