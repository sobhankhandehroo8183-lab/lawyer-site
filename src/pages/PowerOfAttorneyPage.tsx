import PoAHero from '@/components/powerofattorney/PoAHero'
import PoAInfo from '@/components/powerofattorney/PoAInfo'
import PoAForm from '@/components/powerofattorney/PoAForm'
import { useSeo } from '@/hooks/useSeo'

export default function PowerOfAttorneyPage() {
  useSeo({
    title: 'وکالت‌نامه',
    description: 'ثبت آنلاین درخواست وکالت‌نامه و تم وکالت با آپلود مدارک.',
    url: 'https://mohammadi-law.ir/power-of-attorney',
  })
  return (
    <>
      <PoAHero />
      <PoAInfo />
      <PoAForm />
    </>
  )
}