---
name: sdss
category: astronomy
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/sdss
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# sdss — x402 paid API

SDSS SkyServer DR18: radial sky search for astronomical objects and SDSS field lookup. JSON results.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/sdss`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/radialsearch`

Objects within a circular sky region (SDSS DR18). radius in arcminutes.

| param | type | required | description |
|---|---|---|---|
| `ra` | string | no | right ascension in degrees |
| `dec` | string | no | declination in degrees |
| `radius` | string | no | radius in arcminutes |
| `limit` | string | no | max rows (0 = all) |
| `uband` | string | no | optional u-band mag range e.g. 0,20 |
| `gband` | string | no | optional g-band mag range |
| `rband` | string | no | optional r-band mag range |
| `iband` | string | no | optional i-band mag range |
| `zband` | string | no | optional z-band mag range |
| `check_u` | string | no | set to u to enable uband filter |
| `check_g` | string | no | set to g to enable gband filter |
| `check_r` | string | no | set to r to enable rband filter |
| `check_i` | string | no | set to i to enable iband filter |
| `check_z` | string | no | set to z to enable zband filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/sdss/v1/radialsearch?ra=258.2&dec=64&radius=4.1&limit=10`

### `GET /v1/fields`

SDSS imaging fields within a circular region on the sky.

| param | type | required | description |
|---|---|---|---|
| `ra` | string | no | right ascension in degrees |
| `dec` | string | no | declination in degrees |
| `radius` | string | no | radius in arcminutes |

Example:

`GET https://specfleet.kopachelli.workers.dev/sdss/v1/fields?ra=132&dec=12&radius=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
