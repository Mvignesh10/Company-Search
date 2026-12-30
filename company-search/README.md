# Company Search
Run: `npm install`, then `npm run dev`. Deploy: import the folder into Vercel (preset: Vite).

Complexity: CIN and exact-name lookup O(1) average. Prefix O(log n + matches). Word prefix scans the distinct words. Autocomplete and fuzzy scan all names.
