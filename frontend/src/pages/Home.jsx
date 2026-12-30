import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client.js'
import ProductCard from '../components/ProductCard.jsx'
import { ArrowRightIcon, BoltIcon, ShieldIcon, TruckIcon } from '../components/icons.jsx'

const perks = [
  { icon: TruckIcon, title: 'Free worldwide shipping', desc: 'On every order, no minimum.' },
  { icon: ShieldIcon, title: '2-year warranty', desc: 'Protection you can rely on.' },
  { icon: BoltIcon, title: 'Fast, secure checkout', desc: 'Encrypted, hassle-free payments.' },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    client
      .get('/products/featured')
      .then((res) => setFeatured(res.data))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="container-x pt-20 pb-16 text-center sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs tracking-tight text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            New season · curated for the night
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tightest sm:text-7xl">
            Technology,
            <br />
            <span className="bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 bg-clip-text text-transparent">
              beautifully made.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/50">
            Nightfold brings together the finest audio, wearables and computing —
            chosen for design, built to last.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/shop" className="btn-gold">
              Explore the store
              <ArrowRightIcon size={18} />
            </Link>
            <Link to="/shop?category=Audio" className="btn-ghost">
              Shop audio
            </Link>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="container-x">
        <div className="grid gap-4 sm:grid-cols-3">
          {perks.map((p) => (
            <div key={p.title} className="card flex items-start gap-4 p-5">
              <div className="rounded-xl bg-gold-500/10 p-2.5 text-gold-400">
                <p.icon size={22} />
              </div>
              <div>
                <h3 className="text-sm font-medium tracking-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-white/40">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-x mt-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tightest sm:text-4xl">
              Featured
            </h2>
            <p className="mt-2 text-white/40">Hand-picked highlights from the collection.</p>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-1 text-sm text-gold-400 hover:text-gold-300 sm:flex"
          >
            View all <ArrowRightIcon size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card aspect-[3/4] animate-pulse bg-night-800" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <p className="text-white/40">No featured products yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* CTA band */}
      <section className="container-x mt-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-night-800 to-night-900 px-8 py-16 text-center">
          <div className="pointer-events-none absolute inset-0 bg-night-radial opacity-70" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tightest sm:text-4xl">
              Join Nightfold today
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/50">
              Create an account to track orders, save favourites and check out faster.
            </p>
            <Link to="/register" className="btn-gold mt-8">
              Create your account
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
