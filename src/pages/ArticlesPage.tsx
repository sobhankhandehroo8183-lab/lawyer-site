import { useMemo, useState } from 'react'
import ArticlesHero from '@/components/articles/ArticlesHero'
import ArticlesFilter from '@/components/articles/ArticlesFilter'
import ArticleCard from '@/components/articles/ArticleCard'
import Container from '@/components/ui/Container'
import { articles, articleCategories } from '@/data/articles'
import { useSeo } from '@/hooks/useSeo'

export default function ArticlesPage() {
  useSeo({
    title: 'کتب و مقالات',
    description:
      'مجموعه مقالات و کتب تخصصی حقوقی شامل حقوق مدنی، کیفری، خانواده و دعاوی ملکی.',
    url: 'https://mohammadi-law.ir/articles',
  })

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('همه')

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = category === 'همه' || a.category === category
      const q = search.trim()
      const matchSearch =
        !q ||
        a.title.includes(q) ||
        a.excerpt.includes(q) ||
        a.content.includes(q)
      return matchCat && matchSearch
    })
  }, [search, category])

  return (
    <>
      <ArticlesHero />
      <section className="py-10 sm:py-16">
        <Container>
          <ArticlesFilter
            search={search}
            onSearch={setSearch}
            category={category}
            onCategory={setCategory}
            categories={articleCategories}
          />

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-sm text-slate-500 sm:py-20 sm:text-base">
              مقاله‌ای با این مشخصات پیدا نشد.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filtered.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}