export default function SearchBar({ query, setQuery, filters, setFilters, genres }) {
  return (
    <div className="toolbar">
      <input className="input" placeholder="Пошук за назвою…" value={query} onChange={e=>setQuery(e.target.value)} />
      <select value={filters.genre} onChange={e=>setFilters(v=>({...v, genre:e.target.value}))}>
        <option value="">Усі жанри</option>
        {genres.map(g => <option key={g} value={g}>{g}</option>)}
      </select>
      <select value={filters.year} onChange={e=>setFilters(v=>({...v, year:e.target.value}))}>
        <option value="">Будь-який рік</option>
        {Array.from({length: 11}).map((_,i)=>{
          const y = 2025 - i
          return <option key={y} value={y}>{y}</option>
        })}
      </select>
      <select value={filters.minRating} onChange={e=>setFilters(v=>({...v, minRating:Number(e.target.value)}))}>
        <option value={0}>Рейтинг від 0</option>
        <option value={5}>Рейтинг від 5</option>
        <option value={6}>Рейтинг від 6</option>
        <option value={7}>Рейтинг від 7</option>
        <option value={8}>Рейтинг від 8</option>
      </select>
    </div>
  )
}
