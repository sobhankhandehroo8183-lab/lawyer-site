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
    <div className="mb-8 space-y-4 sm:mb-10 sm:space-y-6">
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:right-4 sm:h-5 sm:w-5" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="جستجو در مقالات..."
          className="w-full rounded-2xl border border-slate-300 bg-white py-3 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40 sm:py-3.5 sm:pr-12 sm:text-base"
        />
      </div>

      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onCategory(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
              category === c
                ? 'bg-slate-900 text-amber-400'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-amber-400 hover:text-amber-600'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}