import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'
import { ogImage } from '../../lib/og'

export const getStaticPaths = (async () =>
  (await getCollection('articles')).map(({ id, data }) => ({
    params: { slug: id },
    props: { title: data.h1 },
  }))) satisfies GetStaticPaths

export const GET: APIRoute<{ title: string }> = ({ props }) => ogImage(props.title, 'МАТЕРИАЛЫ')
