'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { ConsultationForm } from '@/components/forms/ConsultationForm'
import { cn } from '@/lib/utils'

type Tab = 'quote' | 'consultation'

export function ContactTabs({
  services,
}: {
  services?: Array<{ title: string; slug: { current: string } }>
}) {
  const searchParams = useSearchParams()
  const [tab, setTab] = useState<Tab>('quote')
  const defaultService = searchParams.get('service') ?? undefined

  useEffect(() => {
    const t = searchParams.get('type')
    if (t === 'consultation') setTab('consultation')
    else if (t === 'quote') setTab('quote')
  }, [searchParams])

  return (
    <div className="rounded-2xl bg-white p-5 sm:p-8 shadow-card ring-1 ring-charcoal-100">
      <div
        role="tablist"
        aria-label="Contact form type"
        className="grid grid-cols-2 gap-2 rounded-lg bg-charcoal-100 p-1 mb-6"
      >
        <TabButton active={tab === 'quote'} onClick={() => setTab('quote')}>
          Free Quote
        </TabButton>
        <TabButton active={tab === 'consultation'} onClick={() => setTab('consultation')}>
          Consultation
        </TabButton>
      </div>

      {tab === 'quote' ? (
        <QuoteForm services={services} defaultService={defaultService} />
      ) : (
        <ConsultationForm />
      )}
    </div>
  )
}

function TabButton({
  active,
  children,
  onClick,
}: {
  active: boolean
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'min-h-[44px] rounded-md px-4 text-sm font-semibold transition-colors',
        active
          ? 'bg-white text-charcoal-950 shadow'
          : 'text-charcoal-600 hover:text-charcoal-950'
      )}
    >
      {children}
    </button>
  )
}
