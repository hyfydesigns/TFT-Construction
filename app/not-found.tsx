import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-sm">404</p>
      <h1 className="mt-3 text-display-2 font-bold text-charcoal-950">Page not found</h1>
      <p className="mt-4 max-w-md text-charcoal-600">
        The page you&apos;re looking for doesn&apos;t exist — or has been moved.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Button asChild variant="brand" size="lg">
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/services">Browse services</Link>
        </Button>
      </div>
    </main>
  )
}
