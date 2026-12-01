import type { APIRoute } from 'astro'
import { HOME } from '../site'
import { ogImage } from '../lib/og'

export const GET: APIRoute = () => ogImage(HOME.ogTitle, 'AI SDLC-КОНСАЛТИНГ')
