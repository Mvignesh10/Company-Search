export default function Filters({ index, state, status, setState, setStatus }) {
  const select = (label, value, set, map) => (
    <select aria-label={label} value={value} onChange={e => set(e.target.value)}
      className="max-w-full rounded-lg border border-slate-300 bg-white p-2">
      <option value="">All {label}</option>
      {[...map.keys()].sort().map(v => <option key={v}>{v}</option>)}
    </select>)
  return <div className="my-3 flex flex-wrap gap-2">
    {select('states', state, setState, index.states)}{select('statuses', status, setStatus, index.statuses)}
  </div>
}
