#!/usr/bin/env node
/**
 * Sanity seed script.
 *
 * Populates Site Settings, ~8 Services, ~4 Portfolio Projects, and ~4 Testimonials.
 * Uses fixed _id values so re-running the script updates existing docs instead of
 * creating duplicates (createOrReplace).
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed.mjs
 *   node --env-file=.env.local scripts/seed.mjs --no-images   # skip image uploads
 *
 * Requires Node 20.6+ (for --env-file). If on older Node, export the env vars
 * manually first.
 *
 * The token in SANITY_API_READ_TOKEN must have Editor role (or higher).
 */

import { createClient } from '@sanity/client'
import { randomUUID } from 'node:crypto'

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_READ_TOKEN
const skipImages = process.argv.includes('--no-images')

if (!projectId) fail('Missing NEXT_PUBLIC_SANITY_PROJECT_ID in env.')
if (!token) fail('Missing SANITY_API_READ_TOKEN (Editor role) in env.')

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fail(msg) {
  console.error(`\n[seed] ${msg}\n`)
  process.exit(1)
}

function log(msg) {
  process.stdout.write(`[seed] ${msg}\n`)
}

function key() {
  return randomUUID().slice(0, 12)
}

/** Portable Text single paragraph. */
function p(text) {
  return {
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key(), text, marks: [] }],
  }
}

/** Portable Text H2. */
function h2(text) {
  return {
    _type: 'block',
    _key: key(),
    style: 'h2',
    markDefs: [],
    children: [{ _type: 'span', _key: key(), text, marks: [] }],
  }
}

async function uploadImageFromUrl(url, filename, alt) {
  try {
    const res = await fetch(url, { redirect: 'follow' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const asset = await client.assets.upload('image', buf, { filename })
    return {
      _type: 'image',
      asset: { _type: 'reference', _ref: asset._id },
      alt,
    }
  } catch (err) {
    log(`  ⚠ image upload failed for ${filename}: ${err.message} — continuing without`)
    return undefined
  }
}

// ---------------------------------------------------------------------------
// Image sources (Unsplash — royalty-free, replace with real project photos later)
// ---------------------------------------------------------------------------

const IMG = {
  hero:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&fm=jpg',
  kitchen:
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=80&fm=jpg',
  kitchen2:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80&fm=jpg',
  bathroom:
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1400&q=80&fm=jpg',
  bathroom2:
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1400&q=80&fm=jpg',
  painting:
    'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1400&q=80&fm=jpg',
  drywall:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80&fm=jpg',
  cabinetry:
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=80&fm=jpg',
  flooring:
    'https://images.unsplash.com/photo-1615873968403-89e068629265?w=1400&q=80&fm=jpg',
  exterior:
    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1400&q=80&fm=jpg',
  addition:
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1400&q=80&fm=jpg',
  project1:
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80&fm=jpg',
  project2:
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=80&fm=jpg',
  project3:
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80&fm=jpg',
  project4:
    'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1600&q=80&fm=jpg',
}

async function uploadAll() {
  if (skipImages) {
    log('Skipping image uploads (--no-images).')
    return {}
  }
  log('Uploading images to Sanity assets…')
  const entries = await Promise.all(
    Object.entries(IMG).map(async ([key, url]) => {
      const img = await uploadImageFromUrl(url, `seed-${key}.jpg`, key)
      return [key, img]
    })
  )
  const out = Object.fromEntries(entries)
  const uploaded = Object.values(out).filter(Boolean).length
  log(`  ✓ ${uploaded}/${entries.length} images uploaded`)
  return out
}

// ---------------------------------------------------------------------------
// Content definitions
// ---------------------------------------------------------------------------

function buildSiteSettings(imgs) {
  return {
    _id: 'siteSettings',
    _type: 'siteSettings',
    businessName: 'The Finishing Touch Contracting Services',
    tagline: 'Turn imperfections into perfections',
    phone: '(713) 555-0100',
    email: 'info@thefinishingtouchhouston.com',
    address: {
      street: '',
      city: 'Houston',
      state: 'TX',
      zip: '77002',
    },
    serviceAreas: [
      'Houston',
      'Katy',
      'Sugar Land',
      'Bellaire',
      'The Heights',
      'Pearland',
      'Cypress',
      'Spring',
    ],
    hoursOfOperation: [
      { _key: key(), _type: 'hoursEntry', day: 'Monday', hours: '8:00 AM – 6:00 PM' },
      { _key: key(), _type: 'hoursEntry', day: 'Tuesday', hours: '8:00 AM – 6:00 PM' },
      { _key: key(), _type: 'hoursEntry', day: 'Wednesday', hours: '8:00 AM – 6:00 PM' },
      { _key: key(), _type: 'hoursEntry', day: 'Thursday', hours: '8:00 AM – 6:00 PM' },
      { _key: key(), _type: 'hoursEntry', day: 'Friday', hours: '8:00 AM – 6:00 PM' },
      { _key: key(), _type: 'hoursEntry', day: 'Saturday', hours: '9:00 AM – 2:00 PM' },
      { _key: key(), _type: 'hoursEntry', day: 'Sunday', hours: 'Closed' },
    ],
    social: {
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      google: 'https://www.google.com/',
    },
    heroHeadline: 'Turn imperfections into perfections',
    heroSubhead:
      "Houston's trusted general contractor for renovations, remodels, and detailed finishing work.",
    heroImage: imgs.hero,
    trustBadges: [
      { _key: key(), _type: 'trustBadge', label: 'Licensed & Insured', sublabel: 'Full coverage' },
      { _key: key(), _type: 'trustBadge', label: '5-Star Rated', sublabel: 'Google reviews' },
      { _key: key(), _type: 'trustBadge', label: '15+ Years', sublabel: 'Local experience' },
      { _key: key(), _type: 'trustBadge', label: 'Free Estimates', sublabel: 'No obligation' },
    ],
    defaultSeo: {
      title: 'The Finishing Touch Contracting Services | Houston General Contractor',
      description:
        'Houston general contractor specializing in renovations, remodels, and finishing work. Turn imperfections into perfections.',
    },
  }
}

function step(title, description) {
  return { _key: key(), _type: 'processStep', title, description }
}

function buildServices(imgs) {
  const services = [
    {
      slug: 'kitchen-remodeling',
      title: 'Kitchen Remodeling',
      category: 'Renovation',
      featured: true,
      order: 10,
      pricingNote: 'Free estimates · Financing options available',
      heroImage: imgs.kitchen,
      gallery: [imgs.kitchen2, imgs.cabinetry, imgs.flooring].filter(Boolean),
      shortDescription:
        'Full kitchen renovations from custom cabinetry and countertops to lighting, flooring, and appliance installation.',
      body: [
        p(
          "The kitchen is where your home comes to life — and it deserves to work as hard as you do. We handle every part of a kitchen remodel in-house: demolition, cabinetry, countertops, tile, plumbing, electrical, and the finishing touches that pull it all together."
        ),
        h2('What we handle'),
        p(
          'Custom and semi-custom cabinetry, quartz and granite countertops, backsplash and floor tile, under-cabinet lighting, appliance install, plumbing rough-in, and every bit of finish work in between.'
        ),
        h2('Timelines & pricing'),
        p(
          'Most full kitchen remodels take 4–8 weeks depending on scope. We provide a detailed line-item quote after an on-site consultation — no surprises, no hidden fees.'
        ),
      ],
      processSteps: [
        step('Consultation', "We visit your space, listen to your vision, and take measurements."),
        step('Design & Quote', 'You get a detailed, itemized proposal with material options.'),
        step('Build', 'Our team executes the plan — clean, on schedule, and communicated daily.'),
        step('Walkthrough', 'We walk the space with you and hand it over spotless.'),
      ],
    },
    {
      slug: 'bathroom-remodeling',
      title: 'Bathroom Remodeling',
      category: 'Renovation',
      featured: true,
      order: 20,
      pricingNote: 'Master, guest, and half-bath renovations',
      heroImage: imgs.bathroom,
      gallery: [imgs.bathroom2, imgs.flooring].filter(Boolean),
      shortDescription:
        'Turn your bathroom into a spa-quality retreat — tile, tubs, vanities, showers, and everything in between.',
      body: [
        p(
          'Whether it&#39;s a full master bath overhaul or a guest-bath refresh, we deliver bathrooms that look great and hold up to years of use. Tiled shower enclosures, custom vanities, glass surrounds, heated flooring, and every fixture between.'
        ),
        h2('Common project scopes'),
        p(
          'Full gut-and-replace, tub-to-shower conversions, vanity + countertop swaps, tile-only refreshes, and accessibility retrofits (grab bars, walk-in tubs, curbless showers).'
        ),
      ],
      processSteps: [
        step('Design', 'Layout, tile selection, and fixture spec.'),
        step('Demo & Rough-in', 'Careful demolition, plumbing, and electrical.'),
        step('Tile & Finish', 'Precise tile work and finish carpentry.'),
        step('Final Touches', 'Grout seal, glass install, hardware.'),
      ],
    },
    {
      slug: 'custom-cabinetry',
      title: 'Custom Cabinetry & Built-Ins',
      category: 'Specialty',
      featured: true,
      order: 30,
      pricingNote: 'Custom-built to fit your space',
      heroImage: imgs.cabinetry,
      shortDescription:
        'Built-in bookshelves, entertainment centers, mudroom storage, and custom cabinetry designed to fit your space perfectly.',
      body: [
        p(
          'Off-the-shelf cabinetry rarely fits like it&#39;s supposed to. We build cabinetry and shelving to the exact dimensions of your space — with the finish, hardware, and layout that make it feel like it&#39;s always been there.'
        ),
        h2('What we build'),
        p(
          'Kitchen and pantry cabinets, bathroom vanities, custom closets, mudroom benches, entertainment centers, home-office built-ins, and library-style bookshelves.'
        ),
      ],
      processSteps: [
        step('Measure', "Every space is different — we template on-site."),
        step('Design', 'You approve layouts, finishes, and hardware.'),
        step('Build', 'Fabricated to spec and installed clean.'),
      ],
    },
    {
      slug: 'interior-painting',
      title: 'Interior Painting',
      category: 'Interior',
      featured: true,
      order: 40,
      pricingNote: 'Starting at $2/sq ft · Free color consultation',
      heroImage: imgs.painting,
      shortDescription:
        'Professional interior painting — walls, trim, ceilings, and cabinets. Clean lines, careful prep, no shortcuts.',
      body: [
        p(
          'A great paint job starts with prep. We patch, sand, caulk, and prime properly — then apply premium paint with clean cut lines and no over-spray. Your furniture and floors stay covered the entire time.'
        ),
        h2('Includes'),
        p(
          'Wall repair, hole and dent patching, caulking, priming, two coats of premium paint, trim and ceiling painting, and full cleanup at the end of each day.'
        ),
      ],
      processSteps: [
        step('Prep', 'Cover, patch, sand, and prime.'),
        step('Paint', 'Two coats, brush + roller, cut in clean.'),
        step('Cleanup', 'We leave the space cleaner than we found it.'),
      ],
    },
    {
      slug: 'drywall-repair',
      title: 'Drywall Repair & Installation',
      category: 'Repair',
      featured: true,
      order: 50,
      pricingNote: 'Same-week service for most repairs',
      heroImage: imgs.drywall,
      shortDescription:
        'Water damage, cracks, holes, and full drywall installation — patched invisibly and painted to match.',
      body: [
        p(
          'From a doorknob-sized hole to a whole ceiling replacement after a leak, we handle drywall repair that&#39;s truly invisible when we&#39;re done. Feather-edged mud, proper priming, and color-matched paint.'
        ),
        h2('We fix'),
        p(
          'Water damage, settlement cracks, popped nails, holes and dents, texture matching (orange peel, knockdown, smooth), and full drywall installation for renovations or additions.'
        ),
      ],
      processSteps: [
        step('Assess', 'Confirm the damage source is resolved.'),
        step('Patch', 'Multi-coat mud with feathered edges.'),
        step('Texture & Paint', 'Match existing texture and paint.'),
      ],
    },
    {
      slug: 'flooring-installation',
      title: 'Flooring Installation',
      category: 'Interior',
      featured: true,
      order: 60,
      pricingNote: 'Hardwood, LVP, tile, and carpet',
      heroImage: imgs.flooring,
      shortDescription:
        'Hardwood, luxury vinyl plank, tile, and carpet installation with proper subfloor prep and clean transitions.',
      body: [
        p(
          'The difference between a good floor and a great one comes down to what happens under it. We take the time to level subfloors, install proper underlayment, and cut clean transitions at every doorway.'
        ),
      ],
      processSteps: [
        step('Subfloor Prep', 'Level, patch, and prep the substrate.'),
        step('Install', 'Precise cuts and clean transitions.'),
        step('Trim & Finish', 'Baseboards, quarter-round, and touch-up.'),
      ],
    },
    {
      slug: 'exterior-painting-siding',
      title: 'Exterior Painting & Siding',
      category: 'Exterior',
      featured: false,
      order: 70,
      pricingNote: 'Full exterior refreshes',
      heroImage: imgs.exterior,
      shortDescription:
        'Exterior painting, siding repair and replacement, trim work, and pressure washing to prep every surface.',
      body: [
        p(
          "Houston weather is hard on siding and paint. We pressure-wash, scrape, prime, and paint with UV- and moisture-resistant products so your home holds its finish for years."
        ),
      ],
      processSteps: [
        step('Wash & Prep', 'Pressure wash and scrape loose paint.'),
        step('Repair', 'Replace damaged siding and trim.'),
        step('Paint', 'Primer + two coats of exterior-grade paint.'),
      ],
    },
    {
      slug: 'home-additions',
      title: 'Home Additions',
      category: 'Renovation',
      featured: false,
      order: 80,
      pricingNote: 'Room additions, garage conversions, ADUs',
      heroImage: imgs.addition,
      shortDescription:
        'Room additions, second-story additions, garage conversions, and accessory dwelling units — permitted and inspected.',
      body: [
        p(
          "Need more space? We handle every part of a home addition — from architectural plans and permits to framing, roofing, and interior finish. Fully permitted, engineered, and inspected."
        ),
      ],
      processSteps: [
        step('Design & Permit', 'Plans, engineering, city permits.'),
        step('Foundation & Frame', 'Slab, framing, roof, and dry-in.'),
        step('MEP & Finish', 'Mechanical, electrical, plumbing, drywall, finish.'),
      ],
    },
  ]

  return services.map((s, i) => ({
    _id: `service-${s.slug}`,
    _type: 'service',
    title: s.title,
    slug: { _type: 'slug', current: s.slug },
    category: s.category,
    shortDescription: s.shortDescription,
    heroImage: s.heroImage,
    gallery: s.gallery,
    body: s.body,
    processSteps: s.processSteps,
    pricingNote: s.pricingNote,
    featured: s.featured,
    order: s.order,
  }))
}

function buildProjects(imgs, services) {
  const projects = [
    {
      slug: 'modern-kitchen-katy',
      title: 'Modern Kitchen Renovation',
      roomType: 'Kitchen',
      location: 'Katy, TX',
      completedAt: '2025-04-15',
      coverImage: imgs.project1,
      gallery: [imgs.kitchen, imgs.kitchen2, imgs.cabinetry].filter(Boolean),
      services: ['service-kitchen-remodeling', 'service-custom-cabinetry', 'service-flooring-installation'],
      summary:
        'A full kitchen gut-and-rebuild in a 1990s Katy home — expanded footprint, custom cabinetry, quartz counters, and hardwood floors flowing into the living room.',
      featured: true,
    },
    {
      slug: 'master-bath-sugar-land',
      title: 'Master Bathroom Overhaul',
      roomType: 'Bathroom',
      location: 'Sugar Land, TX',
      completedAt: '2025-03-02',
      coverImage: imgs.project2,
      gallery: [imgs.bathroom, imgs.bathroom2].filter(Boolean),
      services: ['service-bathroom-remodeling'],
      summary:
        'Tub-to-shower conversion with curbless walk-in shower, custom double vanity, heated floors, and a full tile refresh.',
      featured: true,
    },
    {
      slug: 'heights-bungalow-refresh',
      title: 'Heights Bungalow Refresh',
      roomType: 'Whole Home',
      location: 'Houston Heights',
      completedAt: '2025-02-20',
      coverImage: imgs.project3,
      gallery: [imgs.painting, imgs.drywall].filter(Boolean),
      services: ['service-interior-painting', 'service-drywall-repair', 'service-flooring-installation'],
      summary:
        'Whole-home interior refresh: drywall repair from settlement cracks, full repaint in warm neutrals, and refinished original hardwood floors.',
      featured: true,
    },
    {
      slug: 'bellaire-built-ins',
      title: 'Custom Living Room Built-Ins',
      roomType: 'Living Room',
      location: 'Bellaire, TX',
      completedAt: '2024-12-10',
      coverImage: imgs.project4,
      gallery: [imgs.cabinetry].filter(Boolean),
      services: ['service-custom-cabinetry'],
      summary:
        'Wall-to-wall custom built-ins around a fireplace — bookshelves with adjustable shelving, cabinet base, and integrated LED lighting.',
      featured: false,
    },
  ]

  return projects.map((pr) => ({
    _id: `project-${pr.slug}`,
    _type: 'project',
    title: pr.title,
    slug: { _type: 'slug', current: pr.slug },
    summary: pr.summary,
    roomType: pr.roomType,
    location: pr.location,
    completedAt: pr.completedAt,
    coverImage: pr.coverImage,
    gallery: pr.gallery,
    featured: pr.featured,
    services: pr.services.map((id) => ({
      _key: key(),
      _type: 'reference',
      _ref: id,
    })),
  }))
}

function buildTestimonials() {
  const testimonials = [
    {
      slug: 'testimonial-jennifer-m',
      clientName: 'Jennifer M.',
      clientLocation: 'Katy, TX',
      quote:
        'From the first quote to the final walkthrough, the team was professional, responsive, and detail-obsessed. Our kitchen turned out better than we imagined.',
      rating: 5,
      serviceRef: 'service-kitchen-remodeling',
      projectRef: 'project-modern-kitchen-katy',
      featured: true,
    },
    {
      slug: 'testimonial-carlos-r',
      clientName: 'Carlos R.',
      clientLocation: 'Sugar Land, TX',
      quote:
        'We got quotes from three contractors. Finishing Touch was the only one who took the time to actually understand what we wanted. Our master bath is unbelievable.',
      rating: 5,
      serviceRef: 'service-bathroom-remodeling',
      projectRef: 'project-master-bath-sugar-land',
      featured: true,
    },
    {
      slug: 'testimonial-samantha-w',
      clientName: 'Samantha W.',
      clientLocation: 'Houston Heights',
      quote:
        "They repainted our entire interior and refinished our original 1930s floors — spotless work, clean site every night, and they finished ahead of schedule. Rare.",
      rating: 5,
      serviceRef: 'service-interior-painting',
      projectRef: 'project-heights-bungalow-refresh',
      featured: true,
    },
    {
      slug: 'testimonial-david-k',
      clientName: 'David K.',
      clientLocation: 'Bellaire, TX',
      quote:
        'The built-ins in our living room are the first thing every guest comments on. Perfectly fitted, gorgeous finish. Highly recommend.',
      rating: 5,
      serviceRef: 'service-custom-cabinetry',
      projectRef: 'project-bellaire-built-ins',
      featured: true,
    },
  ]

  return testimonials.map((t) => ({
    _id: t.slug,
    _type: 'testimonial',
    clientName: t.clientName,
    clientLocation: t.clientLocation,
    quote: t.quote,
    rating: t.rating,
    featured: t.featured,
    serviceRef: { _type: 'reference', _ref: t.serviceRef },
    projectRef: { _type: 'reference', _ref: t.projectRef },
  }))
}

// ---------------------------------------------------------------------------
// Related services (self-referential — set after all services exist)
// ---------------------------------------------------------------------------

const RELATED = {
  'service-kitchen-remodeling': ['service-custom-cabinetry', 'service-flooring-installation', 'service-interior-painting'],
  'service-bathroom-remodeling': ['service-flooring-installation', 'service-interior-painting'],
  'service-custom-cabinetry': ['service-kitchen-remodeling', 'service-interior-painting'],
  'service-interior-painting': ['service-drywall-repair', 'service-flooring-installation'],
  'service-drywall-repair': ['service-interior-painting'],
  'service-flooring-installation': ['service-interior-painting', 'service-kitchen-remodeling'],
  'service-exterior-painting-siding': ['service-interior-painting'],
  'service-home-additions': ['service-kitchen-remodeling', 'service-bathroom-remodeling'],
}

async function attachRelated() {
  log('Linking related services…')
  const tx = client.transaction()
  for (const [id, related] of Object.entries(RELATED)) {
    tx.patch(id, (p) =>
      p.set({
        relatedServices: related.map((_ref) => ({
          _key: key(),
          _type: 'reference',
          _ref,
        })),
      })
    )
  }
  await tx.commit()
  log('  ✓ related services linked')
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

async function main() {
  log(`Seeding Sanity project ${projectId} / dataset ${dataset}…`)

  const imgs = await uploadAll()

  const settings = buildSiteSettings(imgs)
  const services = buildServices(imgs)
  const projects = buildProjects(imgs, services)
  const testimonials = buildTestimonials()

  log('Creating documents…')

  // createOrReplace = idempotent (safe to re-run)
  const all = [settings, ...services, ...projects, ...testimonials]

  const tx = client.transaction()
  for (const doc of all) tx.createOrReplace(doc)
  await tx.commit()
  log(`  ✓ ${all.length} documents upserted`)

  await attachRelated()

  log('\n✅ Seed complete.\n')
  log(`  1 Site Settings singleton`)
  log(`  ${services.length} Services (${services.filter((s) => s.featured).length} featured)`)
  log(`  ${projects.length} Portfolio Projects`)
  log(`  ${testimonials.length} Testimonials`)
  log(`\nOpen http://localhost:3000/studio to review.\n`)
}

main().catch((err) => {
  console.error('\n[seed] Failed:', err)
  process.exit(1)
})
