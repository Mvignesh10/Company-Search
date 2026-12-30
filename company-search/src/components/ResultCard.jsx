const tones = { Active: 'bg-emerald-50 text-emerald-800', 'Strike Off': 'bg-rose-50 text-rose-800',
  'Under Liquidation': 'bg-amber-50 text-amber-900' }

export default function ResultCard({ company: c, why }) {
  return (
    <article className="my-3 rounded-2xl border border-[#e4e3dd] bg-white p-5 break-words">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="font-serif text-xl">{c.name}</h2>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[c.status] || 'bg-slate-100 text-slate-700'}`}>{c.status}</span>
      </div>
      {c.previousNames.length > 0 && <p className="text-sm text-[#5b6478]">Formerly {c.previousNames.join(', ')}</p>}
      <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-[#eeede8] pt-3 text-sm">
        {[['CIN', c.cin], ['State', c.state], ['Incorporated', c.incorporated], ['Paid-up capital', '₹' + c.capital.toLocaleString('en-IN')]]
          .map(([k, v]) => <div key={k}><dt className="text-[#5b6478]">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
      </dl>
      {why && <p className="mt-3 text-sm font-semibold text-[#8a6320]">{why}</p>}
    </article>)
}
