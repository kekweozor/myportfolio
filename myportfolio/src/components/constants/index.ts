import { GitHubIcon } from '@/src/components/icons/github'
import { LinkedInIcon } from '@/src/components/icons/linkedin'
// import { XIcon } from '@/components/icons/x'
import { CSSIcon } from '@/src/components/icons/tags/css'
import { HTMLIcon } from '@/src/components/icons/tags/html'
import { JavaScriptIcon } from '@/src/components/icons/tags/javascript'
import { NextJSIcon } from '@/src/components/icons/tags/nextjs'
import { OpenAIIcon } from '@/src/components/icons/tags/openai'
import { ReactIcon } from '@/src/components/icons/tags/react'
// import { SWCIcon } from '@/components/icons/tags/swc'
import { TypeScriptIcon } from '@/src/components/icons/tags/typescript'
// import { ViteIcon } from '@/components/icons/tags/vite'
// import { ShadcnIcon } from '@/components/icons/tags/shadcn-ui'
import { TailwindCSSIcon } from '@/src/components/icons/tags/tailwind-css'
// import { AstroIcon } from '@/components/icons/tags/astro'
// import { SvelteIcon } from '@/components/icons/tags/svelte'
import { NodeJSIcon } from '@/src/components/icons/tags/nodejs'
// import { VitestIcon } from '@/components/icons/tags/vitest'
import { BootstrapIcon } from '@/src/components/icons/tags/bootstrap'
// import { SupabaseIcon } from '@/components/icons/tags/supabase'
// import { ReduxIcon } from '@/components/icons/tags/redux'
import { PNPMIcon } from '@/src/components/icons/tags/pnpm'
import { VercelIcon } from '@/src/components/icons/tags/vercel'
// import { BasehubIcon } from '@/components/icons/tags/basehub'
// import { GraphQLIcon } from '@/components/icons/tags/graphql'
import { FileTextIcon, LinkIcon, MailIcon } from 'lucide-react'
import type { IconComponent } from '@/src/types'

export const AVATAR = {
  name: 'Emanuel Peire',
  initials: 'EP'
}

export const LINKS = [
  {
    title: 'GitHub',
    url: 'https://github.com/emapeire',
    icon: GitHubIcon
  },
  {
    title: 'LinkedIn',
    url: 'https://linkedin.com/in/emanuelpeire',
    icon: LinkedInIcon
  },
  {
    title: 'Email',
    url: 'mailto:hi@emapeire.xyz',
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
  TypeScriptIcon,
  TailwindCSSIcon,
  NodeJSIcon,
  BootstrapIcon,
  PNPMIcon,
  VercelIcon
}