import AboutHero from '@/components/about/AboutHero'
import Bio from '@/components/about/Bio'
import Expertise from '@/components/about/Expertise'
import Timeline from '@/components/about/Timeline'
import AboutCTA from '@/components/about/AboutCTA'
import { useSeo } from '@/hooks/useSeo'

export default function AboutPage() {
  useSeo({
    title: 'درباره من',
    description: 'آشنایی با وکیل پایه یک دادگستری و سال‌ها تجربه حقوقی.',
    url: 'https://mohammadi-law.ir/about',
  })
  return (
    <>
      <AboutHero />
      <Bio />
      <Expertise />
      <Timeline />
      <AboutCTA />
    </>
  )
}