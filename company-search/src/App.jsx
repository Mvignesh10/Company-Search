import { useEffect, useMemo, useState } from 'react'
import { loadData } from './lib/loadData.js'
import { buildIndex, search, filterResults, complete, didYouMean } from './lib/search.js'
import SearchBox from './components/SearchBox.jsx'
import Filters from './components/Filters.jsx'
import ResultCard from './components/ResultCard.jsx'
import NoResults from './components/NoResults.jsx'

export default function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [status, setStatus] = useState('')
  const [limit, setLimit] = useState(20)

  useEffect(() => {
    loadData().then(d => setData({ ...d, index: buildIndex(d.companies) })).catch(e => setError(e.message))
  }, [])
  useEffect(() => setLimit(20), [query, state, status])

  const all = useMemo(() => {
    if (!data) return []
    if (query.trim()) return search(data.index, query)
    return [...data.companies].sort((a, b) => a.name.localeCompare(b.name)).map(company => ({ company }))
  }, [data, query])

  if (error) return <p className="p-8">{error}. Refresh to try again.</p>
  if (!data) return <p className="p-8">Loading companies…</p>
  const { index, skipped, duplicates } = data
  const results = filterResults(index, all, state, status)

  return (
    <main className="mx-auto max-w-[720px] px-4 py-8">
      <header className="mb-6">
        <h1 className="font-serif text-4xl sm:text-5xl">Company Search</h1>
        <p className="mt-2 text-[#5b6478]">Find a registered company by name, former name or CIN.</p>
      </header>
      <SearchBox value={query} onChange={setQuery} rest={complete(index, query)} />
      <Filters {...{ index, state, status, setState, setStatus }} />
      <p className="text-sm text-slate-600">{results.length} of {data.companies.length} companies
        {(skipped > 0 || duplicates > 0) && `. Skipped ${skipped} incomplete and ${duplicates} duplicate rows`}</p>
      {results.slice(0, limit).map(r => <ResultCard key={r.company.id} {...r} />)}
      {results.length > limit && <button className="rounded-lg bg-[#14213d] px-4 py-2 text-white" onClick={() => setLimit(limit + 20)}>Show more</button>}
      {results.length === 0 && <NoResults query={query} hidden={all.length} matches={all.length ? [] : didYouMean(index, query)}
        onReset={() => { setState(''); setStatus('') }} />}
    </main>)
}
