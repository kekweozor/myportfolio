import { Section } from '@/src/components/ui/section'
import { Career } from '@/src/components/career'

export default function CareerPage() {
  return (
    <div className='flex flex-col flex-1'>
      <Section id='career' className='pb-24'>
        <Career />
      </Section>
    </div>
  )
}