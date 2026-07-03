import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { sanityFetch } from '@/lib/sanity/fetch'
import { allPostsQuery } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import { Container } from '@/components/ui/container'
import type { Post } from '@/lib/sanity/types'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Home renovation and remodeling advice from The Finishing Touch Contracting Services.',
}

export default async function BlogIndex() {
  const posts = await sanityFetch<Post[]>({ query: allPostsQuery, tags: ['post'] })

  return (
    <Container className="py-14 sm:py-20">
      <header className="max-w-3xl mb-10">
        <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
          Blog
        </p>
        <h1 className="text-display-2 font-bold text-charcoal-950">
          Renovation tips & jobsite notes
        </h1>
      </header>

      {posts?.length ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug.current}`}
              className="group flex flex-col rounded-2xl overflow-hidden ring-1 ring-charcoal-100 bg-white hover:ring-brand-red transition-all"
            >
              {post.coverImage?.asset && (
                <div className="relative aspect-[16/10] bg-charcoal-100 overflow-hidden">
                  <Image
                    src={urlFor(post.coverImage).width(800).height(500).url()}
                    alt={post.coverImage.alt || post.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                {post.publishedAt && (
                  <time className="text-xs uppercase tracking-widest text-charcoal-500">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                )}
                <h2 className="mt-2 text-xl font-bold text-charcoal-950 group-hover:text-brand-red transition-colors">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 text-sm text-charcoal-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-charcoal-500">No posts yet — check back soon.</p>
      )}
    </Container>
  )
}
