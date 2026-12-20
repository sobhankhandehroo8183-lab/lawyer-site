import Container from '@/components/ui/Container'

const stats = [
  { value: '+۱۵', label: 'سال تجربه حقوقی' },
  { value: '+۱۲۰۰', label: 'پرونده موفق' },
  { value: '+۳۰۰', label: 'لایحه تخصصی' },
  { value: '۹۸٪', label: 'رضایت مراجعین' },
]

export default function Stats() {
  return (
    <section className="border-y border-slate-200 bg-white py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="bg-gradient-to-l from-amber-600 to-amber-400 bg-clip-text text-4xl font-black text-transparent sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}