# Bright Blue Sportsbook UI

Responsive React + Vite frontend based on the user's supplied sportsbook dashboard references.

## Run locally
1. Install Node.js (18 or newer).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build for Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Vite
- Production branch: `main`

## Important integration status
This project is the responsive frontend foundation only. It deliberately does not invent fixtures, live scores, odds, account balances, deposits, withdrawals, or bet settlements.

Before real-money operation, connect and test:
- A licensed sports-data / odds provider through a secure backend.
- Authentication and KYC.
- Wallet and payment provider integrations.
- Bet placement, risk controls, settlement and audit records.
- Applicable operator permissions and country-specific compliance.

Do not put provider API secrets in frontend code or expose them in browser requests.
