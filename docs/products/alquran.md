---
name: alquran
category: quran
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/alquran
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# alquran — x402 paid API

Quran.com Cloud API: available editions, surah, ayah and juz text. Keyless. Example edition: en.asad (Saheeh International).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/alquran`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/editions`

Available Quran editions/translations. Filter by language e.g. en

| param | type | required | description |
|---|---|---|---|
| `language` | string | no | ISO language code e.g. en, ar |

Example:

`GET https://specfleet.kopachelli.workers.dev/alquran/v1/editions?language=en`

### `GET /v1/surah/{number}`

Full surah text. edition e.g. en.asad

| param | type | required | description |
|---|---|---|---|
| `edition` | string | no | edition identifier e.g. en.asad |

Example:

`GET https://specfleet.kopachelli.workers.dev/alquran/v1/surah/2?edition=en.asad`

### `GET /v1/ayah/{reference}`

Single ayah. reference format surah:ayah e.g. 2:255

| param | type | required | description |
|---|---|---|---|
| `edition` | string | no | edition identifier e.g. en.asad |

Example:

`GET https://specfleet.kopachelli.workers.dev/alquran/v1/ayah/2%3A255?edition=en.asad`

### `GET /v1/juz/{number}`

All ayahs in a juz (1-30). edition e.g. en.asad

| param | type | required | description |
|---|---|---|---|
| `edition` | string | no | edition identifier e.g. en.asad |

Example:

`GET https://specfleet.kopachelli.workers.dev/alquran/v1/juz/1?edition=en.asad`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
