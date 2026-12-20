import { Search } from 'lucide-react'

interface Props {
  search: string
  onSearch: (v: string) => void
  category: string
  onCategory: (v: string) => void
  categories: string[]
}

export default function ArticlesFilter({
  search,
  onSearch,
  category,
  onCategory,
  categories,
}: Props) {
  return (
    <div className="mb-10 space-y-6">
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="جستجو در مقالات..."
          className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pr-12 pl-4 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
        />
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onCategory(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === c
                ? 'bg-slate-900 text-amber-400'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-amber-400 hover:text-amber-600'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}