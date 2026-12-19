---
name: pdbe
category: structural-biology
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/pdbe
endpoints: 9
networks: "eip155:8453+137+42161+480"
---
# pdbe — x402 paid API

Use when an agent needs structural biology facts about a protein - PDB entry summaries, assemblies, molecules, ligands, publications - from the Protein Data Bank in Europe, the authoritative macromolecular structure archive.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/pdbe`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 9
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Full-text search over all PDB entries (Solr).

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | query e.g. hemoglobin or *:* |
| `rows` | string | no | results per page |
| `start` | string | no | result offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/search?q=hemoglobin&rows=3`

### `GET /v1/pdb/entry/summary/{id}`

Summary metadata for a PDB entry (e.g. 4hhb).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4hhb |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/pdb/entry/summary/4hhb`

### `GET /v1/pdb/entry/molecules/{id}`

Molecule/entity composition of a PDB entry.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4hhb |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/pdb/entry/molecules/4hhb`

### `GET /v1/pdb/entry/assembly/{id}`

Biological assemblies for a PDB entry.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4hhb |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/pdb/entry/assembly/4hhb`

### `GET /v1/pdb/entry/ligand_monomers/{id}`

Ligand monomers bound in a PDB entry.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4hhb |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/pdb/entry/ligand_monomers/4hhb`

### `GET /v1/pdb/entry/publications/{id}`

Publications associated with a PDB entry.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4hhb |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/pdb/entry/publications/4hhb`

### `GET /v1/validation/summary_quality_scores/entry/{id}`

Validation quality scores for a PDB entry.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4hhb |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/validation/summary_quality_scores/entry/4hhb`

### `GET /v1/uniprot/best_structures/{acc}`

Best available PDB structures for a UniProt accession (e.g. P69905).

| param | type | required | description |
|---|---|---|---|
| `acc` | string | no | UniProt accession e.g. P69905 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/uniprot/best_structures/P69905`

### `GET /v1/pdb/compound/summary/{hetcode}`

Chemical compound summary by PDB het code (e.g. HEM).

| param | type | required | description |
|---|---|---|---|
| `hetcode` | string | no | PDB chemical component ID e.g. HEM |

Example:

`GET https://specfleet.kopachelli.workers.dev/pdbe/v1/pdb/compound/summary/HEM`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
