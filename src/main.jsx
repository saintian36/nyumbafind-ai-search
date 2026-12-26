import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider, AiSearch } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { listings, listingsAsText } from './listings.js';
import './app.css';

// The site key comes from `npx @tensorpass/aiconnect site-key <domain>`.
// Without one, the page logs a console warning and the free answers stay off.
const client = new AiConnect({ siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY ?? '' });

const system = [
  'You are the search assistant for NyumbaFind, a Kenyan property rental platform.',
  'Answer only from the listings below. Name the listing number and key facts (area, bedrooms, rent).',
  'If nothing matches, say so and suggest the closest option. Keep answers short.',
  '',
  'Listings:',
  listingsAsText,
].join('\n');

function App() {
  return (
    <AiConnectProvider client={client}>
      <main className="page">
        <header>
          <h1>Find a rental in Nairobi</h1>
          <p>Ask in plain language, for example “2 bedrooms under 60k near Westlands”.</p>
        </header>

        <AiSearch
          system={system}
          placeholder="Describe the home you want"
          credit
        />

        <section aria-label="Listings" className="listings">
          {listings.map((l) => (
            <article key={l.id} className="card">
              <h2>{l.title}</h2>
              <p>{l.bedrooms === 0 ? 'Studio' : `${l.bedrooms} bedroom${l.bedrooms > 1 ? 's' : ''}`} · {l.area}</p>
              <p className="rent">{l.currency} {l.rent.toLocaleString('en-KE')} / month</p>
              <ul>{l.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </article>
          ))}
        </section>
      </main>
    </AiConnectProvider>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
