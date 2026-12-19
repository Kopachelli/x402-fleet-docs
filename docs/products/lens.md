---
name: lens
category: vision
price_usdc: "0.01"
url: https://lens.kopachelli.workers.dev
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# lens — x402 paid API

Pay-per-call image understanding endpoints (inclusionAI LingSante 3.1 Air VL): food photo → nutrition/allergens/macros, product/medicine label OCR → structured JSON, medical photo description (not diagnosis), document extraction (receipts, lab reports, prescriptions), generic visual Q&A. Image via https URL or base64 data URI. $0.01/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://lens.kopachelli.workers.dev`
- **Price:** 0.01 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/food-photo`
Example:

`POST https://lens.kopachelli.workers.dev/v1/food-photo`

```json
{image: 'https://…/meal.jpg'}
```

### `POST /v1/label`
Example:

`POST https://lens.kopachelli.workers.dev/v1/label`

```json
{image: 'https://…/label.jpg'}
```

### `POST /v1/medical-photo`
Example:

`POST https://lens.kopachelli.workers.dev/v1/medical-photo`

```json
{image: 'https://…/skin.jpg', question?}
```

### `POST /v1/document`
Example:

`POST https://lens.kopachelli.workers.dev/v1/document`

```json
{image: 'https://…/receipt.jpg', question?}
```

### `POST /v1/describe`
Example:

`POST https://lens.kopachelli.workers.dev/v1/describe`

```json
{image: 'https://…/photo.jpg', question: 'what is this?'}
```

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
