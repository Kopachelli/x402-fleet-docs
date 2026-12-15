---
name: ilo-sdmx
category: ilo
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ilo-sdmx
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# ilo-sdmx — x402 paid API

ILOSTAT SDMX API: labour statistics dataflows, codelists and SDMX-JSON observations.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ilo-sdmx`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/dataflows`

List ILOSTAT dataflows (labour indicators).

Example:

`GET https://specfleet.kopachelli.workers.dev/ilo-sdmx/v1/dataflows`

### `GET /v1/codelists/{code}`

ILO codelist by code, e.g. CL_AREA.

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | Codelist id, e.g. CL_AREA |

Example:

`GET https://specfleet.kopachelli.workers.dev/ilo-sdmx/v1/codelists/CL_AREA`

### `GET /v1/data/{dataflow}/{version}/{key}`

ILOSTAT observations for a dataflow/version/key as SDMX-JSON.

| param | type | required | description |
|---|---|---|---|
| `dataflow` | string | no | Dataflow id, e.g. DF_UNE_2UNE_SEX_AGE_NB |
| `version` | string | no | Dataflow version, e.g. 1.0 |
| `key` | string | no | SDMX key or 'all' |
| `lastNObservations` | string | no | Return last N observations |
| `firstNObservations` | string | no | Return first N observations |
| `startPeriod` | string | no | Start period |
| `endPeriod` | string | no | End period |

Example:

`GET https://specfleet.kopachelli.workers.dev/ilo-sdmx/v1/data/DF_UNE_2UNE_SEX_AGE_NB/1.0/all?lastNObservations=1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
