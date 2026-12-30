import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import client from '../api/client.js'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { money } from '../lib/format.js'
import { CheckIcon, ShieldIcon } from '../components/icons.jsx'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    shippingName: user?.name || '',
    shippingAddress: '',
    shippingCity: '',
    shippingCountry: '',
    card: '',
    expiry: '',
    cvc: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      // Payment is simulated client-side; the backend records the paid order.
      const payload = {
        shippingName: form.shippingName,
        shippingAddress: form.shippingAddress,
        shippingCity: form.shippingCity,
        shippingCountry: form.shippingCountry,
        items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
      }
      const res = await client.post('/orders', payload)
      clearCart()
      setDone(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="container-x py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
          <CheckIcon size={30} />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tightest">Order confirmed</h1>
        <p className="mt-3 text-white/50">
          Thank you, {done.shippingName}. Your order{' '}
          <span className="text-gold-400">#{done.id}</span> totalling{' '}
          <span className="text-white">{money(done.total)}</span> is on its way.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/orders" className="btn-gold">View my orders</Link>
          <Link to="/shop" className="btn-ghost">Keep shopping</Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Nothing to check out</h1>
        <Link to="/shop" className="btn-gold mt-6">Browse the store</Link>
      </div>
    )
  }

  return (
    <div className="container-x py-12">
      <h1 className="text-4xl font-semibold tracking-tightest">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          {/* Shipping */}
          <section className="card p-6">
            <h2 className="text-lg font-semibold tracking-tight">Shipping details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">Full name</label>
                <input name="shippingName" value={form.shippingName} onChange={update} required className="field" />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Address</label>
                <input name="shippingAddress" value={form.shippingAddress} onChange={update} required className="field" placeholder="Street, building, apt" />
              </div>
              <div>
                <label className="label">City</label>
                <input name="shippingCity" value={form.shippingCity} onChange={update} required className="field" />
              </div>
              <div>
                <label className="label">Country</label>
                <input name="shippingCountry" value={form.shippingCountry} onChange={update} required className="field" />
              </div>
            </div>
          </section>

          {/* Payment (simulated) */}
          <section className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight">Payment</h2>
              <span className="flex items-center gap-1.5 text-xs text-white/40">
                <ShieldIcon size={14} /> Secured &amp; encrypted
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">Card number</label>
                <input name="card" value={form.card} onChange={update} required className="field" placeholder="4242 4242 4242 4242" inputMode="numeric" />
              </div>
              <div>
                <label className="label">Expiry</label>
                <input name="expiry" value={form.expiry} onChange={update} required className="field" placeholder="MM/YY" />
              </div>
              <div>
                <label className="label">CVC</label>
                <input name="cvc" value={form.cvc} onChange={update} required className="field" placeholder="123" inputMode="numeric" />
              </div>
            </div>
            <p className="mt-3 text-xs text-white/30">
              Demo mode — no real card is charged. Use any numbers.
            </p>
          </section>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="h-fit lg:sticky lg:top-24">
          <div className="card p-6">
            <h2 className="text-lg font-semibold tracking-tight">Your order</h2>
            <div className="mt-5 space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-night-800">
                    {i.imageUrl && <img src={i.imageUrl} alt={i.name} className="h-full w-full object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">{i.name}</p>
                    <p className="text-xs text-white/40">Qty {i.quantity}</p>
                  </div>
                  <span className="text-sm text-white/80">{money(Number(i.price) * i.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="my-5 h-px bg-white/10" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span className="text-white/90">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span className="text-gold-400">Free</span>
              </div>
              <div className="mt-3 flex justify-between text-base font-medium">
                <span>Total</span>
                <span>{money(subtotal)}</span>
              </div>
            </div>
            <button type="submit" disabled={submitting} className="btn-gold mt-6 w-full">
              {submitting ? 'Processing…' : `Pay ${money(subtotal)}`}
            </button>
          </div>
        </aside>
      </form>
    </div>
  )
}
