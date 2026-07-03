import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { sanityFetch } from '@/lib/sanity/fetch'
import { postBySlugQuery, postSlugsQuery } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import { Container } from '@/components/ui/container'
import { PortableTextRenderer } from '@/components/seo/PortableTextRenderer'
import type { Post } from '@/lib/sanity/types'

export const revalidate = 600

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: postSlugsQuery,
    revalidate: false,
  })
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await sanityFetch<Post | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: [`post:${slug}`],
  })
  if (!post) return {}
  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    openGraph: {
      title: post.seo?.title || post.title,
      description: post.seo?.description || post.excerpt,
      images:
        post.seo?.ogImage?.asset || post.coverImage?.asset
          ? [urlFor(post.seo?.ogImage || post.coverImage!).width(1200).height(630).url()]
          : undefined,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await sanityFetch<Post | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: [`post:${slug}`],
  })
  if (!post) notFound()

  return (
    <article className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        {post.publishedAt && (
          <time className="text-xs uppercase tracking-widest text-charcoal-500">
            {new Date(post.publishedAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </time>
        )}
        <h1 className="mt-3 text-display-2 font-bold text-charcoal-950">{post.title}</h1>
        {post.author && (
          <p className="mt-4 text-sm text-charcoal-600">By {post.author}</p>
        )}
      </Container>

      {post.coverImage?.asset && (
        <Container className="max-w-5xl mt-8">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
            <Image
              src={urlFor(post.coverImage).width(1600).height(900).url()}
              alt={post.coverImage.alt || post.title}
              fill
              priority
              sizes="(min-width:1024px) 900px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      )}

      <Container className="max-w-3xl mt-10 sm:mt-12">
        <PortableTextRenderer value={post.body} />
      </Container>
    </article>
  )
}
