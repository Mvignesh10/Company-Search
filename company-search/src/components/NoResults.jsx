import ResultCard from './ResultCard.jsx'
export default function NoResults({ query, hidden, onReset, matches }) {
  if (hidden) return <p className="my-4">No match with these filters, but {hidden} without them.{' '}
    <button className="underline text-[#14213d]" onClick={onReset}>Remove filters</button></p>
  const isCin = /^[LU]\d/i.test(query.trim())
  return (<div className="my-4">
    <p>No company found. {isCin ? 'Check all 21 characters of the CIN, or search by name.' : 'Try fewer words.'}</p>
    {!isCin && matches.length > 0 && <><p className="mt-3 font-medium">Did you mean?</p>
      {matches.map(c => <ResultCard key={c.id} company={c} />)}</>}
  </div>)
}
