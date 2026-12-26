// Sample listings for the demo. Replace with NyumbaFind's real data source.
export const listings = [
  { id: 1, title: '2-bed apartment, Westlands', area: 'Westlands', bedrooms: 2, rent: 55000, currency: 'KES', features: ['parking', 'borehole water', 'backup generator'] },
  { id: 2, title: 'Studio, Kilimani', area: 'Kilimani', bedrooms: 0, rent: 28000, currency: 'KES', features: ['furnished', 'fibre internet'] },
  { id: 3, title: '3-bed townhouse, Syokimau', area: 'Syokimau', bedrooms: 3, rent: 75000, currency: 'KES', features: ['garden', 'gated', 'parking'] },
  { id: 4, title: '1-bed apartment, Kasarani', area: 'Kasarani', bedrooms: 1, rent: 18000, currency: 'KES', features: ['water tank', 'security'] },
];

export const listingsAsText = listings
  .map((l) => `#${l.id} ${l.title}: ${l.bedrooms} bedroom(s), ${l.currency} ${l.rent.toLocaleString('en-KE')}/month, features: ${l.features.join(', ')}`)
  .join('\n');
