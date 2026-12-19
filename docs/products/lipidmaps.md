---
name: lipidmaps
category: lipidomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/lipidmaps
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# lipidmaps — x402 paid API

LIPID MAPS REST service: lipid compound lookup by LM_ID, PubChem CID, formula or abbreviation with JSON output.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/lipidmaps`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/compound/lm_id/{value}`

Full lipid record by LIPID MAPS ID (e.g. LMFA01020001).

| param | type | required | description |
|---|---|---|---|
| `value` | string | no | LM_ID e.g. LMFA01020001 |
| `output` | string | no | output item e.g. all, name, smiles, inchi_key |

Example:

`GET https://specfleet.kopachelli.workers.dev/lipidmaps/v1/compound/lm_id/LMFA01020001?output=all`

### `GET /v1/compound/pubchem_cid/{value}`

Lipid record by PubChem CID.

| param | type | required | description |
|---|---|---|---|
| `value` | string | no | PubChem CID e.g. 985 |
| `output` | string | no | output item e.g. all, smiles, name |

Example:

`GET https://specfleet.kopachelli.workers.dev/lipidmaps/v1/compound/pubchem_cid/985?output=smiles`

### `GET /v1/compound/formula/{value}`

Lipid names matching a molecular formula (e.g. C20H34O).

| param | type | required | description |
|---|---|---|---|
| `value` | string | no | molecular formula e.g. C20H34O |
| `output` | string | no | output item e.g. name, all |

Example:

`GET https://specfleet.kopachelli.workers.dev/lipidmaps/v1/compound/formula/C20H34O?output=name`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
