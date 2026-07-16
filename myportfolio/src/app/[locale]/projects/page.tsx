import { Suspense } from 'react'
import { Section } from '@/src/components/ui/section'
import { Loader } from '@/src/components/ui/loader'
import { Projects } from '@/src/components/projects'

export default function ProjectsPage() {
  return (
    <div className='flex flex-col flex-1'>
      <Section id='projects' className='pb-24'>
        <Suspense fallback={<Loader />}>
          <Projects />
        </Suspense>
      </Section>
    </div>
  )
}