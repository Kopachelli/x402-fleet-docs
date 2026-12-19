---
name: bioimages
category: bioimaging
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/bioimages
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# bioimages — x402 paid API

BioImage Archive (EMBL-EBI): search biological imaging datasets (S-BIAD accessions) and retrieve study metadata and file listings via the BioStudies API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/bioimages`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search BioImage Archive studies by keyword.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | search query e.g. microscopy, cell |
| `page` | string | no | page number |
| `pageSize` | string | no | results per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/bioimages/v1/search?query=microscopy&pageSize=3`

### `GET /v1/studies/{acc}/info`

File count, FTP/Globus mirrors and basic info for a BioImage Archive study (e.g. S-BIAD570).

| param | type | required | description |
|---|---|---|---|
| `acc` | string | no | study accession e.g. S-BIAD570 |

Example:

`GET https://specfleet.kopachelli.workers.dev/bioimages/v1/studies/S-BIAD570/info`

### `GET /v1/studies/{acc}/files`

Flat file listing with sizes and metadata for a BioImage Archive study.

| param | type | required | description |
|---|---|---|---|
| `acc` | string | no | study accession e.g. S-BIAD570 |

Example:

`GET https://specfleet.kopachelli.workers.dev/bioimages/v1/studies/S-BIAD570/files`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
