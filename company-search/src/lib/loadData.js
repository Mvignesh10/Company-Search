import Papa from 'papaparse'

export function toCompanies(rows) {
  const seen = new Set(), companies = []
  let skipped = 0, duplicates = 0
  for (const r of rows) {
    const cin = (r.company_number || '').trim().toUpperCase()
    const name = (r.name || '').trim()
    if (!cin || !name) { skipped++; continue }
    if (seen.has(cin)) { duplicates++; continue }
    seen.add(cin)
    companies.push({
      id: companies.length, cin, name,
      previousNames: (r.old_name || '').split(/[;|]/).map(s => s.trim()).filter(Boolean),
      state: (r.state || '').trim(), status: (r.status || '').trim(),
      incorporated: (r.incorporated || '').trim(), capital: Number(r.paid_up_capital_inr) || 0,
    })
  }
  return { companies, skipped, duplicates }
}

export async function loadData() {
  const res = await fetch('/companies.csv')
  if (!res.ok) throw new Error('Could not load companies.csv')
  return toCompanies(Papa.parse(await res.text(), { header: true, skipEmptyLines: true }).data)
}
