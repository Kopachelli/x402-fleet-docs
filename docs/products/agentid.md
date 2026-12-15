---
name: agentid
category: agents
price_usdc: "0.01"
url: https://agentid.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# agentid — x402 paid API

Mint verifiable signed session tokens for AI agents. POST /v1/session ($0.001) issues an HMAC-signed bearer token; because minting is paid, the session is bound on-chain to the payer wallet + tx hash. GET /v1/session/{sid} and POST /v1/verify are free — anyone can verify a token's signature, expiry, and bound payment.

- **Base URL:** `https://agentid.kopachelli.workers.dev`
- **Price:** 0.01 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/session`
Example:

`POST https://agentid.kopachelli.workers.dev/v1/session`

```json
{label?, ttl_hours?, agent_url?}
```

### `GET /v1/session/{sid}`
Example:

`GET https://agentid.kopachelli.workers.dev/v1/session/{uuid}`

### `POST /v1/verify`
Example:

`POST https://agentid.kopachelli.workers.dev/v1/verify`

```json
{token}
```

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
