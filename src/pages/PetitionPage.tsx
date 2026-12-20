import PetitionHero from '@/components/petition/PetitionHero'
import PetitionSteps from '@/components/petition/PetitionSteps'
import PetitionInfo from '@/components/petition/PetitionInfo'
import PetitionForm from '@/components/petition/PetitionForm'
import { useSeo } from '@/hooks/useSeo'

export default function PetitionPage() {
  useSeo({
    title: 'تنظیم دادخواست و لوایح',
    description: 'ثبت درخواست تنظیم دادخواست، لایحه دفاعیه و شکواییه با آپلود امن مدارک.',
    url: 'https://mohammadi-law.ir/petition',
  })
  return (
    <>
      <PetitionHero />
      <PetitionSteps />
      <PetitionInfo />
      <PetitionForm />
    </>
  )
}