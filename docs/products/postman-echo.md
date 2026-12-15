---
name: postman-echo
category: http
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/postman-echo
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# postman-echo — x402 paid API

Postman Echo API: echo request headers/args, simulate status codes and response headers. Keyless debugging/testing.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/postman-echo`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/get`

Echo request args and headers as JSON

| param | type | required | description |
|---|---|---|---|
| `foo` | string | no | any query param to echo |

Example:

`GET https://specfleet.kopachelli.workers.dev/postman-echo/v1/get?foo=bar`

### `GET /v1/headers`

Echo request headers

Example:

`GET https://specfleet.kopachelli.workers.dev/postman-echo/v1/headers`

### `GET /v1/status/{code}`

Return the given HTTP status code

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | HTTP status code, e.g. 200, 404, 500 |

Example:

`GET https://specfleet.kopachelli.workers.dev/postman-echo/v1/status/404`

### `GET /v1/response-headers`

Echo back as response headers (e.g. Content-Type), Content-Type query param sets output type

| param | type | required | description |
|---|---|---|---|
| `Content-Type` | string | no | output content type, e.g. application/json |
| `foo` | string | no | any other header to echo |

Example:

`GET https://specfleet.kopachelli.workers.dev/postman-echo/v1/response-headers?Content-Type=application%2Fjson`

### `GET /v1/ip`

Return the caller/egress IP

Example:

`GET https://specfleet.kopachelli.workers.dev/postman-echo/v1/ip`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
