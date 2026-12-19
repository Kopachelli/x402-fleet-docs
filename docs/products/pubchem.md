---
name: pubchem
category: chemistry
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/pubchem
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# pubchem — x402 paid API

Use when an agent encounters a chemical or drug name and needs its canonical identity, properties, synonyms, or structure before reasoning about it. Resolves names to CIDs and returns properties from PubChem, the authoritative open chemistry database.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/pubchem`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/name/{name}/properties`

Molecular properties for a compound by name (formula, weight, IUPAC name).

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | compound name e.g. aspirin |
| `properties` | string | no | comma-separated property list, default MolecularFormula,MolecularWeight,IUPACName |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubchem/v1/name/aspirin/properties`

### `GET /v1/name/{name}/cids`

Resolve a compound name to PubChem CIDs.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | compound name e.g. caffeine |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubchem/v1/name/aspirin/cids`

### `GET /v1/cid/{cid}/synonyms`

Synonyms for a compound by CID.

| param | type | required | description |
|---|---|---|---|
| `cid` | string | no | PubChem CID e.g. 2244 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubchem/v1/cid/2244/synonyms`

### `GET /v1/cid/{cid}/description`

Compound description by CID.

| param | type | required | description |
|---|---|---|---|
| `cid` | string | no | PubChem CID e.g. 2244 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubchem/v1/cid/2244/description`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
