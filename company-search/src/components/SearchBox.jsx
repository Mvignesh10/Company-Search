import { useRef, useState } from 'react'

// The grey text is a layer behind the input, using the same font and padding
export default function SearchBox({ value, onChange, rest }) {
  const input = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const ghost = scrolled ? '' : rest
  const accept = () => { onChange(value + ghost); input.current.focus() }
  const onKeyDown = e => {
    const atEnd = e.target.selectionStart === value.length
    if (ghost && atEnd && !e.shiftKey && (e.key === 'Tab' || e.key === 'ArrowRight')) { e.preventDefault(); accept() }
  }
  const text = 'w-full px-5 py-4 text-base sm:text-lg leading-7'
  return (<div>
    <div className="relative rounded-2xl border border-[#d9d8d2] bg-white shadow-lg shadow-[#14213d]/5 focus-within:border-[#14213d]">
      <div aria-hidden="true" className={`${text} pointer-events-none absolute inset-0 overflow-hidden whitespace-pre`}>
        <span className="invisible">{value}</span><span className="text-slate-400">{ghost}</span>
      </div>
      <input ref={input} value={value} onKeyDown={onKeyDown} autoComplete="off" spellCheck="false"
        onChange={e => { onChange(e.target.value); setScrolled(false) }}
        onSelect={e => setScrolled(e.target.scrollWidth > e.target.clientWidth)}
        aria-label="Search companies" placeholder="Company name or CIN"
        className={`${text} relative bg-transparent outline-none`} />
    </div>
    <p className="mt-2 min-h-5 text-sm text-[#5b6478]">
      {ghost && <button onClick={accept} className="text-left underline">Press Tab or tap to complete: {value + ghost}</button>}
    </p>
  </div>)
}
