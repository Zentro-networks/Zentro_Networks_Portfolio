import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, BarChart3, CheckCircle2, CheckSquare, Compass,
  Database, Eye, FileBarChart2, FolderCheck, Globe, Inbox, Layers,
  LayoutGrid, ShieldCheck, Workflow, Zap, Circle
} from 'lucide-react'
import { products, productsIntro } from '../data/products'
import { Section, Heading, Reveal } from './ui'

const ProductIcons = {
  BarChart3, CheckSquare, Compass, Database, Eye, FileBarChart2,
  FolderCheck, Globe, Inbox, Layers, LayoutGrid, ShieldCheck, Workflow, Zap
}

export function ProductIcon({ name, ...props }) {
  const Cmp = ProductIcons[name] || Circle
  return <Cmp aria-hidden="true" {...props} />
}

export function ProductShowcaseRow({ p, reverse = false, dark = false }) {
  const borderCls = dark ? 'hair-d' : 'hair-l'
  const mutedCls = dark ? 'text-mist/70' : 'text-muted'
  const surfaceCls = dark ? 'bg-white/[0.02]' : 'bg-white/60'

  return (
    <Reveal>
      <article className={`grid items-stretch border transition duration-300 hover:border-teal lg:grid-cols-12 ${borderCls} ${surfaceCls}`}>
        <div className={`flex items-center justify-center bg-ink lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
          <Link
            to={`/products/${p.slug}`}
            className="group relative block aspect-[16/10] w-full overflow-hidden bg-ink"
            aria-label={`Explore ${p.name}`}
          >
            <img
              src={p.heroImage}
              alt={`${p.name} product showcase`}
              loading="lazy"
              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
            />
          </Link>
        </div>

        <div className={`flex flex-col justify-between p-7 md:p-10 lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[.16em] text-teal-light">{p.category}</span>
              <span className={mutedCls}>{p.badge}</span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">{p.name}</h3>
            <p className="mt-2 text-base font-medium text-teal">{p.tagline}</p>
            <p className={`mt-4 text-sm leading-relaxed md:text-base ${mutedCls}`}>{p.shortSummary}</p>

            <div className={`mt-6 border-t pt-5 ${borderCls}`}>
              <p className={`text-xs font-semibold uppercase tracking-[.14em] ${mutedCls}`}>Key Highlights</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {p.highlights.map(h => (
                  <li key={h} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-teal-light" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={`/products/${p.slug}`} className="btn btn-solid">
              {p.ctaText} <ArrowRight size={16} />
            </Link>
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={dark ? 'btn btn-line-dark' : 'btn btn-line-light'}
            >
              Visit Live Product <ArrowUpRight size={16} />
            </a>
            <Link to="/contact" className={dark ? 'btn btn-line-dark' : 'btn btn-line-light'}>
              Request a Demo
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function OurProductsSection({ dark = false, showAllLink = true }) {
  const borderCls = dark ? 'hair-d' : 'hair-l'
  const mutedCls = dark ? 'text-mist/70' : 'text-muted'

  return (
    <Section dark={dark} id="our-products" className={dark ? 'border-t hair-d' : 'border-b hair-l'}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-light">
        {productsIntro.eyebrow}
      </p>
      <Heading
        dark={dark}
        title={productsIntro.headline}
        intro={productsIntro.description}
      />

      <div className={`mb-12 grid gap-6 border-t border-b py-6 md:grid-cols-2 ${borderCls}`}>
        {productsIntro.distinction.map((item, idx) => (
          <div key={item.label} className={idx === 1 ? `md:border-l md:pl-6 ${borderCls}` : ''}>
            <span className={`text-xs font-semibold uppercase tracking-[.18em] ${idx === 1 ? 'text-teal-light' : mutedCls}`}>
              {item.label}
            </span>
            <h3 className="mt-1.5 text-lg font-semibold">{item.heading}</h3>
            <p className={`mt-1.5 text-sm leading-relaxed ${mutedCls}`}>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        {products.map((p, i) => (
          <ProductShowcaseRow key={p.slug} p={p} reverse={i % 2 === 1} dark={dark} />
        ))}
      </div>

      {showAllLink && (
        <div className="mt-12 flex flex-wrap gap-4">
          <Link to="/products" className={dark ? 'btn btn-line-dark' : 'btn btn-line-light'}>
            Explore All Products <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </Section>
  )
}
