---
name: ibge
category: statistics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ibge
endpoints: 8
networks: "eip155:8453+137+42161+480"
---
# ibge — x402 paid API

IBGE Brazil APIs: SIDRA statistical aggregates (metadata and periods) and geographic locations (states, regions, municipalities). Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ibge`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 8
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/agregados`

List IBGE statistical aggregates (tables) grouped by theme.

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/agregados`

### `GET /v1/agregados/{id}/metadados`

Metadata for a SIDRA aggregate (variables, classifications, levels).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | aggregate id, e.g. 5938 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/agregados/5938/metadados`

### `GET /v1/agregados/{id}/periodos`

Available periods for a SIDRA aggregate.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | aggregate id, e.g. 5938 |
| `order` | string | no | asc or desc |

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/agregados/5938/periodos?order=desc`

### `GET /v1/localidades/estados`

Brazilian states (UFs) with region info.

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/localidades/estados`

### `GET /v1/localidades/regioes`

Brazilian geographic regions (Norte, Nordeste, etc.).

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/localidades/regioes`

### `GET /v1/localidades/regioes/{id}/municipios`

Municipalities in a region (id 1-5).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | region id 1-5 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/localidades/regioes/1/municipios`

### `GET /v1/localidades/estados/{uf}/municipios`

Municipalities in a state (UF code, e.g. 35=SP, 33=RJ).

| param | type | required | description |
|---|---|---|---|
| `uf` | string | no | state UF code, e.g. 35 |
| `orderBy` | string | no | sort field, e.g. nome |

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/localidades/estados/35/municipios?orderBy=nome`

### `GET /v1/localidades/municipios/{id}`

Municipality details by 7-digit IBGE code, e.g. 3550308 = São Paulo.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | municipality IBGE code, e.g. 3550308 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ibge/v1/localidades/municipios/3550308`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
