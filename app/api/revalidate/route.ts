import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { revalidateSecret } from '@/lib/sanity/env'

interface WebhookPayload {
  _type: string
  slug?: { current?: string }
}

/**
 * Sanity webhook handler.
 * Configure in Sanity Manage → API → Webhooks:
 *  - URL: https://YOUR_DOMAIN/api/revalidate
 *  - Method: POST
 *  - HTTP headers: none extra
 *  - Secret: value of SANITY_REVALIDATE_SECRET (matches env var)
 *  - Projection:
 *      { "_type": _type, "slug": slug }
 */
export async function POST(req: NextRequest) {
  try {
    if (!revalidateSecret) {
      return NextResponse.json({ message: 'Missing revalidate secret' }, { status: 500 })
    }

    const { isValidSignature, body } = await parseBody<WebhookPayload>(req, revalidateSecret)
    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    }
    if (!body?._type) {
      return NextResponse.json({ message: 'Bad payload' }, { status: 400 })
    }

    const tags = new Set<string>()
    tags.add(body._type)
    if (body.slug?.current) tags.add(`${body._type}:${body.slug.current}`)
    if (body._type === 'siteSettings') tags.add('homepage')

    tags.forEach((tag) => revalidateTag(tag, 'max'))

    return NextResponse.json({ revalidated: Array.from(tags), now: Date.now() })
  } catch (err) {
    console.error('revalidate error', err)
    return NextResponse.json({ message: 'error' }, { status: 500 })
  }
}
