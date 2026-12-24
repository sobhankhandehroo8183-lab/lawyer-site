import { Link } from 'react-router-dom'
import { ArrowRight, Clock, User, Calendar } from 'lucide-react'
import Container from '@/components/ui/Container'
import type { Article } from '@/data/articles'

interface Props {
  article: Article
}

export default function ArticleDetail({ article }: Props) {
  return (
    <section className="py-10 sm:py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 sm:text-sm"
          >
            <ArrowRight className="h-4 w-4" />
            بازگشت به مقالات
          </Link>

          <div className={`mt-4 h-40 rounded-2xl bg-gradient-to-br sm:mt-6 sm:h-56 sm:rounded-3xl ${article.cover}`}>
            <div className="flex h-full items-end p-4 sm:p-6">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">
                {article.category}
              </span>
            </div>
          </div>

          <h1 className="mt-6 text-2xl font-black leading-tight text-slate-900 sm:mt-8 sm:text-3xl lg:text-4xl">
            {article.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-5 text-xs text-slate-500 sm:gap-5 sm:pb-6 sm:text-sm">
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

          <div className="mt-6 space-y-4 text-sm leading-8 text-slate-700 sm:mt-8 sm:space-y-5 sm:text-base sm:leading-9">
            {article.content.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center sm:mt-12 sm:p-6">
            <p className="text-sm font-semibold text-slate-800 sm:text-base">
              نیاز به مشاوره حقوقی دارید؟
            </p>
            <Link
              to="/consultation"
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-900 transition-colors hover:bg-amber-400 sm:text-sm"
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