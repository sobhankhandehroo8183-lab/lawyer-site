import { useParams, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ArticleDetail from '@/components/articles/ArticleDetail'
import Container from '@/components/ui/Container'
import { articles } from '@/data/articles'
import { useSeo } from '@/hooks/useSeo'

export default function ArticleDetailPage() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  useSeo(
    article
      ? {
          title: article.title,
          description: article.excerpt,
          url: `https://mohammadi-law.ir/articles/${article.slug}`,
        }
      : { title: 'مقاله پیدا نشد' },
  )

  if (!article) {
    return (
      <Container>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-black text-slate-900">مقاله پیدا نشد</h1>
          <Link
            to="/articles"
            className="mt-4 inline-flex items-center gap-1.5 text-amber-600 hover:text-amber-700"
          >
            <ArrowRight className="h-4 w-4" />
            بازگشت به مقالات
          </Link>
        </div>
      </Container>
    )
  }

  return <ArticleDetail article={article} />
}