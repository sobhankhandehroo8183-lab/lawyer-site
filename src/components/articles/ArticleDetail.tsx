import { Link } from 'react-router-dom'
import { ArrowRight, Clock, User, Calendar } from 'lucide-react'
import Container from '@/components/ui/Container'
import type { Article } from '@/data/articles'

interface Props {
  article: Article
}

export default function ArticleDetail({ article }: Props) {
  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700"
          >
            <ArrowRight className="h-4 w-4" />
            بازگشت به مقالات
          </Link>

          <div className={`mt-6 h-56 rounded-3xl bg-gradient-to-br ${article.cover}`}>
            <div className="flex h-full items-end p-6">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">
                {article.category}
              </span>
            </div>
          </div>

          <h1 className="mt-8 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
            {article.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-slate-200 pb-6 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readTime}
            </span>
          </div>

          <div className="mt-8 space-y-5 leading-9 text-slate-700">
            {article.content.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
            <p className="font-semibold text-slate-800">
              نیاز به مشاوره حقوقی دارید؟
            </p>
            <Link
              to="/consultation"
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400"
            >
              درخواست مشاوره
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}