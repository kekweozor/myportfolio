import { Section } from '@/src/components/ui/section'
import { Contact } from '@/src/components/contact'

export default function ContactPage() {
  return (
    <div className='flex flex-col flex-1'>
      <Section id='contact' className='pb-24'>
        <Contact />
      </Section>
    </div>
  )
}