import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'
import type { Article } from '../content.config'
import { articleMarkdown } from '../lib/llms'

// Markdown-версия статьи для LLM: /claude-md.md
export const getStaticPaths = (async () =>
  (await getCollection('articles')).map((article) => ({
    params: { slug: article.id },
    props: { article },
  }))) satisfies GetStaticPaths

export const GET: APIRoute<{ article: Article }> = ({ props }) =>
  new Response(articleMarkdown(props.article), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
