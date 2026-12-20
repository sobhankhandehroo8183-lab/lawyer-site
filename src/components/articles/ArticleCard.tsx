import { Link } from 'react-router-dom'
import { Clock, ArrowLeft, User } from 'lucide-react'
import type { Article } from '@/data/articles'

interface Props {
  article: Article
}

export default function ArticleCard({ article }: Props) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10"
    >
      <div className={`relative h-40 bg-gradient-to-br ${article.cover}`}>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-7 text-slate-900 transition-colors group-hover:text-amber-600">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" />
            {article.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-600">
          مطالعه مقاله
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  )
}