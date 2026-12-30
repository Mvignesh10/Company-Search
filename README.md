# Company-Search
Company Search - To Search and know more about Company
Company Search

Find a registered company by current name, previous name or CIN.

Live demo: https://company-search-mu.vercel.app
GitHub: https://github.com/Mvignesh10/Company-Search

Features
Search by CIN, current name or previous name
Typo-tolerant (fuzzy) matching
Inline autocomplete (Tab, right arrow or tap)
Filters by state and status
Each result shows why it matched
"Did you mean?" suggestions when nothing matches
Skips incomplete and duplicate rows in the data
Tech stack

React, Vite, Tailwind CSS, Fuse.js, PapaParse, Vercel

How search works

The CSV is loaded in the browser and indexed once. Results are ranked from strongest to weakest match: exact CIN, exact current name, exact previous name, name prefix, matching words, then similar spelling.

Operation	Method	Cost
CIN and exact name	Hash map	O(1) average
Name prefix	Binary search on sorted array	O(log n + matches)
Word prefix	Scan of distinct words	Linear in words
Autocomplete and fuzzy	Scan of all names	Linear in names

State and status filters use sets for fast membership checks.

Run locally
bash
npm install
npm run dev
Project structure
public/companies.csv   data
src/lib/loadData.js    loading and cleaning
src/lib/search.js      index and search
src/components/        search box, filters, result cards
src/App.jsx            main page
