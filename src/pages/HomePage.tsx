import Hero from '@/components/home/Hero'
import Services from '@/components/home/Services'
import Stats from '@/components/home/Stats'
import WhyUs from '@/components/home/WhyUs'
import CTA from '@/components/home/CTA'
import { useSeo } from '@/hooks/useSeo'

export default function HomePage() {
  useSeo({
    title: 'خانه',
    url: 'https://mohammadi-law.ir/',
  })
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <WhyUs />
      <CTA />
    </>
  )
}