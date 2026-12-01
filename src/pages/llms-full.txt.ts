import type { APIRoute } from 'astro'
import { llmsFullTxt } from '../lib/llms'

export const GET: APIRoute = async () => new Response(await llmsFullTxt())
