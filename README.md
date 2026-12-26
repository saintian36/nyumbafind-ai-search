# NyumbaFind AI search (demo)

A standalone React + Vite demo that puts a TensorPass AI Connect search bar on a
Kenyan rental listings page. Visitors ask in plain language; the answer cites
listing numbers from the sample data in `src/listings.js`.

## Run it

    npm install
    npm run dev

Open the URL Vite prints. Answers need the visitor's own AI account (AI Wallet
extension, the TensorPass app, or OpenRouter sign-in).

## Site key (optional)

    npx @tensorpass/aiconnect site-key <your-domain>
    echo "VITE_TENSORPASS_SITE_KEY=tpk_..." > .env.local

The key turns on free answers and the Explore listing. Without it, the page
logs a console warning and the search still works with the visitor's own account.

## Next steps

- Replace `src/listings.js` with NyumbaFind's real listings API.
- Add an MCP tool server so the search can filter listings instead of reading them from the prompt.
