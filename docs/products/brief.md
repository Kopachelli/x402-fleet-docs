---
name: brief
category: analysis
price_usdc: "0.005-0.25"
url: https://brief.kopachelli.workers.dev
endpoints: 15
networks: "eip155:8453+137+42161+480"
---
# brief — x402 paid API

Fused intelligence briefs and premium multi-source bundles. One call combines complementary upstreams — DexScreener, APITube news, Finnhub, FRED, NY Fed, Frankfurter, Polymarket, EVM RPC, DefiLlama and WeatherAPI — then synthesizes machine-readable agent intelligence. Includes token/company/topic/macro and daily briefs plus eight $0.05-$0.25 bundles: chain-state, rates-fx, token-liquidity, local-conditions, prediction-markets, news-compare, watchlist-scan and second-opinion.

- **Base URL:** `https://brief.kopachelli.workers.dev`
- **Price:** 0.005-0.25 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 15
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/token`

- **Price:** 0.02 USDC


Fused token brief: DexScreener pairs plus news and LLM signal analysis.

| param | type | required | description |
|---|---|---|---|
| `q` | string | yes | token symbol, name or contract address |

Example:

`POST https://brief.kopachelli.workers.dev/v1/token`

```json
{"q":"PEPE"}
```

### `POST /v1/company`

- **Price:** 0.02 USDC


Fused public-company brief: quote, company news, wire mentions and LLM signal analysis.

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | yes | US stock ticker |

Example:

`POST https://brief.kopachelli.workers.dev/v1/company`

```json
{"symbol":"AAPL"}
```

### `POST /v1/topic`

- **Price:** 0.02 USDC


Fused topic brief: news count, headlines and LLM synthesis.

| param | type | required | description |
|---|---|---|---|
| `q` | string | yes | topic keywords |

Example:

`POST https://brief.kopachelli.workers.dev/v1/topic`

```json
{"q":"artificial intelligence"}
```

### `GET /v1/macro`

- **Price:** 0.005 USDC


Macro snapshot: oil, Fed funds, CPI, unemployment and 10Y yield in one call.

Example:

`GET https://brief.kopachelli.workers.dev/v1/macro`

### `GET /v1/daily/crypto`

- **Price:** 0.25 USDC


Daily crypto intelligence brief with majors, trending tokens, news and deep synthesis.

Example:

`GET https://brief.kopachelli.workers.dev/v1/daily/crypto`

### `GET /v1/daily/ai`

- **Price:** 0.25 USDC


Daily AI-industry brief across model releases, labs, funding and regulation.

Example:

`GET https://brief.kopachelli.workers.dev/v1/daily/ai`

### `GET /v1/daily/prediction`

- **Price:** 0.25 USDC


Prediction-market intelligence across high-volume Polymarket markets and news context.

Example:

`GET https://brief.kopachelli.workers.dev/v1/daily/prediction`

### `POST /v1/bundles/chain-state`

- **Price:** 0.05 USDC


Premium bundle: EVM block production, gas, chain id, optional account state and DefiLlama TVL across up to five chains.

| param | type | required | description |
|---|---|---|---|
| `chains` | array | no | EVM chains to inspect; defaults to [base] |
| `address` | string | no | optional EVM account address for balance and nonce |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/chain-state`

```json
{"chains":["base","ethereum"]}
```

### `POST /v1/bundles/rates-fx`

- **Price:** 0.05 USDC


Premium bundle: NY Fed SOFR/EFFR, FX rates, optional FRED macro context and synthesis.

| param | type | required | description |
|---|---|---|---|
| `base` | string | no | ISO currency base, default USD |
| `symbols` | array | no | ISO currency symbols, default EUR and GBP |
| `include_macro` | boolean | no | include selected FRED rates/inflation observations when configured |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/rates-fx`

```json
{"base":"USD","symbols":["EUR","GBP","JPY"],"include_macro":true}
```

### `POST /v1/bundles/token-liquidity`

- **Price:** 0.08 USDC


Premium bundle: token pool discovery, aggregate liquidity/volume, concentration and execution-risk synthesis.

| param | type | required | description |
|---|---|---|---|
| `q` | string | yes | token symbol, name, or contract address |
| `chain` | string | no | optional DexScreener chain id such as ethereum, base, solana |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/token-liquidity`

```json
{"q":"0x2260fac5e5542a773aa44fbcfedf7c193bc2c599","chain":"ethereum"}
```

### `POST /v1/bundles/local-conditions`

- **Price:** 0.10 USDC


Premium bundle: current weather, air quality, hourly and three-day forecast, astronomy and severe alerts for one location.

| param | type | required | description |
|---|---|---|---|
| `location` | string | no | city, place name, postcode, or coordinates; alternatively provide lat and lon |
| `lat` | number | no | latitude; must be paired with lon |
| `lon` | number | no | longitude; must be paired with lat |
| `hours` | integer | no | future hourly forecast entries, default 12 |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/local-conditions`

```json
{"location":"Berlin","hours":12}
```

### `POST /v1/bundles/prediction-markets`

- **Price:** 0.10 USDC


Premium bundle: active Polymarket events for a query, parsed outcome odds, liquidity/volume, news context and divergence synthesis.

| param | type | required | description |
|---|---|---|---|
| `q` | string | yes | prediction-market search query |
| `limit` | integer | no | maximum active markets returned, default 5 |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/prediction-markets`

```json
{"q":"Fed rate","limit":5}
```

### `POST /v1/bundles/news-compare`

- **Price:** 0.08 USDC


Premium bundle: one news query across two to four languages with per-language evidence and cross-language synthesis.

| param | type | required | description |
|---|---|---|---|
| `q` | string | yes | news topic query |
| `languages` | array | yes | ISO 639-1 language codes |
| `per_language` | integer | no | articles per language, default 3 |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/news-compare`

```json
{"q":"bitcoin","languages":["en","tr","it"]}
```

### `POST /v1/bundles/watchlist-scan`

- **Price:** 0.25 USDC


Premium bundle: multiple prediction-market searches plus localized news searches in one request, then cross-topic synthesis.

| param | type | required | description |
|---|---|---|---|
| `prediction_queries` | array | yes | prediction-market search queries |
| `news_queries` | array | yes | news searches with q plus optional languages/per_language |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/watchlist-scan`

```json
{"prediction_queries":["Ethereum","Fed rate","Bitcoin price"],"news_queries":[{"q":"bitcoin","languages":["en","tr"]}]}
```

### `POST /v1/bundles/second-opinion`

- **Price:** 0.15 USDC


Premium bundle: independent DeepSeek and Qwen answers plus structured adjudication of consensus and disagreement.

| param | type | required | description |
|---|---|---|---|
| `question` | string | yes | question to answer independently |
| `context` | string | no | optional supporting context |
| `max_output_tokens` | integer | no | per-model output cap, default 900 |

Example:

`POST https://brief.kopachelli.workers.dev/v1/bundles/second-opinion`

```json
{"question":"Should an agent prefer one deep API or several narrow APIs?"}
```

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
