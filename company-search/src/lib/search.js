import Fuse from 'fuse.js'

export const normalize = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\b(private|pvt|limited|ltd)\b/g, ' ').replace(/\s+/g, ' ').trim()

// Map<key, Set<id>>: add an id under a key
const put = (map, key, id) => map.has(key) ? map.get(key).add(id) : map.set(key, new Set([id]))

// Binary search: first position whose key is >= q
function lowerBound(list, q) {
  let lo = 0, hi = list.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (list[mid].key < q) lo = mid + 1
    else hi = mid
  }
  return lo
}

export function buildIndex(companies) {
  const byCin = new Map(), current = new Map(), previous = new Map()
  const words = new Map(), states = new Map(), statuses = new Map(), sorted = []
  for (const c of companies) {
    byCin.set(c.cin, c.id)
    put(states, c.state, c.id)
    put(statuses, c.status, c.id)
    for (const [i, raw] of [c.name, ...c.previousNames].entries()) {
      const key = normalize(raw)
      put(i ? previous : current, key, c.id)
      sorted.push({ key, raw, id: c.id, old: i > 0 })
      for (const w of key.split(' ')) put(words, w, c.id)
    }
  }
  sorted.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
  const fuzzy = threshold => new Fuse(sorted, { keys: ['key'], threshold, ignoreLocation: true })
  return { companies, byCin, current, previous, words, states, statuses, sorted, fuse: fuzzy(0.3), loose: fuzzy(0.6) }
}

// Ids matching one typed word as a word prefix
function idsForWord(index, part) {
  const ids = new Set()
  for (const [w, set] of index.words) if (w.startsWith(part)) set.forEach(id => ids.add(id))
  return ids
}

// Steps run from strongest to weakest, so the first match for an id is kept
export function search(index, query) {
  const found = new Map()
  const add = (id, why) => { if (!found.has(id)) found.set(id, why) }
  const cin = query.trim().toUpperCase(), q = normalize(query)
  if (index.byCin.has(cin)) add(index.byCin.get(cin), 'Exact CIN')
  if (q) {
    index.current.get(q)?.forEach(id => add(id, 'Exact current name'))
    index.previous.get(q)?.forEach(id => add(id, 'Exact previous name'))
    for (let i = lowerBound(index.sorted, q); index.sorted[i]?.key.startsWith(q); i++) {
      const e = index.sorted[i]
      add(e.id, e.old ? `Previous name: ${e.raw}` : 'Name starts with this')
    }
    const sets = q.split(' ').map(p => idsForWord(index, p))
    sets[0].forEach(id => { if (sets.every(s => s.has(id))) add(id, 'Matching words') })
    if (q.length > 2 && !/\d{3}/.test(q))
      for (const { item } of index.fuse.search(q))
        add(item.id, item.old ? `Similar to previous name: ${item.raw}` : 'Similar spelling')
  }
  return [...found].map(([id, why]) => ({ company: index.companies[id], why }))
}

export const filterResults = (index, results, state, status) => results.filter(({ company: { id } }) =>
  (!state || index.states.get(state)?.has(id)) && (!status || index.statuses.get(status)?.has(id)))

// First name that begins with exactly what was typed (for inline completion)
export function complete(index, typed) {
  if (typed.length < 2) return ''
  const t = typed.toLowerCase()
  const hit = index.sorted.find(e => e.raw.length > t.length && e.raw.toLowerCase().startsWith(t))
  return hit ? hit.raw.slice(typed.length) : ''
}

export const didYouMean = (index, query) =>
  [...new Set(index.loose.search(normalize(query)).map(r => r.item.id))].slice(0, 3).map(id => index.companies[id])
