---
name: evmrpc
category: web3
price_usdc: "0.005"
url: https://evmrpc.kopachelli.workers.dev
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# evmrpc — x402 paid API

Paid read-only EVM JSON-RPC across ethereum, base, polygon, arbitrum, optimism, bsc — no API key needed. 13 routes: block/tx/receipt/balance/nonce/gas/chain-id/code, eth_call, eth_getLogs, estimate-gas, and raw JSON-RPC passthrough (read methods only). $0.003/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://evmrpc.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{chain}/block-number`
Example:

`GET https://evmrpc.kopachelli.workers.dev/v1/base/block-number`

### `GET /v1/{chain}/balance/{address}`
Example:

`GET https://evmrpc.kopachelli.workers.dev/v1/ethereum/balance/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045`

### `POST /v1/{chain}/call`
Example:

`POST https://evmrpc.kopachelli.workers.dev/v1/base/call`

```json
{to, data}
```

### `POST /v1/{chain}/rpc`
Example:

`POST https://evmrpc.kopachelli.workers.dev/v1/base/rpc`

```json
{method, params[]}
```

### `GET /v1/chains`
Example:

`GET https://evmrpc.kopachelli.workers.dev/v1/chains`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
