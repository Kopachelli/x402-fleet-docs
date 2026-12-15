---
name: ripe
category: networking
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ripe
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# ripe — x402 paid API

RIPEstat routing data API: BGP prefixes, ASNs, geolocation, DNS lookups. Free, no key, no auth.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ripe`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/as-overview/{asn}`

Overview for an ASN: prefix count, holder name, announced v4/v6 prefixes.

| param | type | required | description |
|---|---|---|---|
| `asn` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/ripe/v1/as-overview/13335`

### `GET /v1/prefix-overview/{prefix}`

BGP prefix overview: origin ASN, visibility, first/last seen.

| param | type | required | description |
|---|---|---|---|
| `prefix` | string | no | CIDR e.g. 1.1.1.0/24 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ripe/v1/prefix-overview/1.1.1.0%2F24`

### `GET /v1/whois/{query}`

RIPE whois lookup for IP, ASN, or prefix.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/ripe/v1/whois/1.1.1.1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
