import ConsultationHero from '@/components/consultation/ConsultationHero'
import ConsultationInfo from '@/components/consultation/ConsultationInfo'
import ConsultationForm from '@/components/consultation/ConsultationForm'
import { useSeo } from '@/hooks/useSeo'

export default function ConsultationPage() {
  useSeo({
    title: 'مشاوره حضوری',
    description: 'رزرو آنلاین زمان مشاوره حضوری حقوقی با وکیل پایه یک دادگستری.',
    url: 'https://mohammadi-law.ir/consultation',
  })
  return (
    <>
      <ConsultationHero />
      <ConsultationInfo />
      <ConsultationForm />
    </>
  )
}