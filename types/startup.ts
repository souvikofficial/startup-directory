export interface Startup {
  id: string; // Unique slug-friendly ID
  name: string;
  logoUrl: string;
  sector: string; // e.g., 'Fintech', 'SaaS', 'E-commerce'
  funding: number; // Stored as a numerical value (in millions or billions for sorting)
  fundingDisplay: string; // e.g., '$1.2B'
  hq: string; // Headquarters, e.g., 'Bangalore', 'San Francisco'
  website: string;
}
