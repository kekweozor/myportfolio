import { GitHubIcon } from '@/src/components/icons/github'
import { LinkedInIcon } from '@/src/components/icons/linkedin'
// import { XIcon } from '@/src/components/icons/x'
import { CSSIcon } from '@/src/components/icons/tags/css'
import { HTMLIcon } from '@/src/components/icons/tags/html'
import { JavaScriptIcon } from '@/src/components/icons/tags/javascript'
import { NextJSIcon } from '@/src/components/icons/tags/nextjs'
import { OpenAIIcon } from '@/src/components/icons/tags/openai'
import { ReactIcon } from '@/src/components/icons/tags/react'
// import { SWCIcon } from '@/src/components/icons/tags/swc'
import { TypeScriptIcon } from '@/src/components/icons/tags/typescript'
// import { ViteIcon } from '@/src/components/icons/tags/vite'
// import { ShadcnIcon } from '@/src/components/icons/tags/shadcn-ui'
import { TailwindCSSIcon } from '@/src/components/icons/tags/tailwind-css'
// import { AstroIcon } from '@/src/components/icons/tags/astro'
// import { SvelteIcon } from '@/src/components/icons/tags/svelte'
import { NodeJSIcon } from '@/src/components/icons/tags/nodejs'
// import { VitestIcon } from '@/src/components/icons/tags/vitest'
import { BootstrapIcon } from '@/src/components/icons/tags/bootstrap'
// import { SupabaseIcon } from '@/src/components/icons/tags/supabase'
// import { ReduxIcon } from '@/src/components/icons/tags/redux'
import { PNPMIcon } from '@/src/components/icons/tags/pnpm'
import { VercelIcon } from '@/src/components/icons/tags/vercel'
// import { BasehubIcon } from '@/src/components/icons/tags/basehub'
// import { GraphQLIcon } from '@/src/components/icons/tags/graphql'
import { FileTextIcon, LinkIcon, MailIcon } from 'lucide-react'
import type { IconComponent } from '@/src/types'

export const AVATAR = {
  name: 'Kamsi Ekweozor',
  initials: 'KE'
}

export const LINKS = [
  {
    title: 'GitHub',
    url: 'https://github.com/kekweozor',
    icon: GitHubIcon
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kamsi-ekweozor',
    icon: LinkedInIcon
  },
  {
    title: 'Email',
    url: 'mailto:kekweozor21@gmail.com',
    icon: MailIcon
  },
  {
    title: 'CV App',
    url: 'https://cv.emapeire.xyz',
    icon: FileTextIcon
  },
  {
    title: 'Link App',
    url: 'https://link.emapeire.xyz',
    icon: LinkIcon
  }
]

export const iconMap: Record<string, IconComponent> = {
  CSSIcon,
  HTMLIcon,
  JavaScriptIcon,
  NextJSIcon,
  OpenAIIcon,
  ReactIcon,
//   SWCIcon,
  TypeScriptIcon,
//   ViteIcon,
//   ShadcnIcon,
  TailwindCSSIcon,
//   AstroIcon,
//   SvelteIcon,
  NodeJSIcon,
//   VitestIcon,
  BootstrapIcon,
//   SupabaseIcon,
//   ReduxIcon,
  PNPMIcon,
  VercelIcon
//   BasehubIcon,
//   GraphQLIcon
}