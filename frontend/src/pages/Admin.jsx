import { useEffect, useState } from 'react'
import client from '../api/client.js'
import { money, formatDate } from '../lib/format.js'
import { PlusIcon, TrashIcon, CloseIcon } from '../components/icons.jsx'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  imageUrl: '',
  stock: '',
  featured: false,
}

const ORDER_STATUSES = ['PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED']

export default function Admin() {
  const [tab, setTab] = useState('products')

  return (
    <div className="container-x py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tightest">Admin</h1>
          <p className="mt-2 text-white/40">Manage your catalog and orders.</p>
        </div>
        <div className="flex rounded-full border border-white/10 bg-night-850 p-1">
          {['products', 'orders', 'messages'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-sm capitalize transition-colors ${
                tab === t ? 'bg-gold-500 text-night-950' : 'text-white/60 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {tab === 'products' && <ProductsPanel />}
        {tab === 'orders' && <OrdersPanel />}
        {tab === 'messages' && <MessagesPanel />}
      </div>
    </div>
  )
}

function ProductsPanel() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null) // null | 'new' | product object

  function load() {
    setLoading(true)
    client
      .get('/products')
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  async function handleDelete(id) {
    await client.delete(`/products/${id}`)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-medium tracking-tight">
          {products.length} product{products.length !== 1 ? 's' : ''}
        </h2>
        <button onClick={() => setEditing('new')} className="btn-gold px-5 py-2.5 text-sm">
          <PlusIcon size={18} /> New product
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card h-20 animate-pulse bg-night-800" />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-night-850 text-left text-xs uppercase tracking-wider text-white/40">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Featured</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((p) => (
                <tr key={p.id} className="bg-night-900/50 hover:bg-night-850">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-night-800">
                        {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />}
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-white/60">{p.category}</td>
                  <td className="px-4 py-3 text-gold-400">{money(p.price)}</td>
                  <td className="px-4 py-3 text-white/60">{p.stock}</td>
                  <td className="px-4 py-3">
                    {p.featured ? (
                      <span className="rounded-full bg-gold-500/15 px-2 py-0.5 text-xs text-gold-400">Yes</span>
                    ) : (
                      <span className="text-white/30">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditing(p)}
                        className="rounded-lg px-3 py-1.5 text-xs text-white/70 hover:bg-white/5 hover:text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="rounded-lg p-1.5 text-white/40 hover:bg-red-500/10 hover:text-red-400"
                        aria-label="Delete"
                      >
                        <TrashIcon size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <ProductForm
          initial={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            load()
          }}
        />
      )}
    </div>
  )
}

function ProductForm({ initial, onClose, onSaved }) {
  const [form, setForm] = useState(
    initial
      ? {
          name: initial.name,
          description: initial.description || '',
          price: initial.price,
          category: initial.category,
          imageUrl: initial.imageUrl || '',
          stock: initial.stock,
          featured: initial.featured,
        }
      : EMPTY,
  )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function update(e) {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      }
      if (initial) {
        await client.put(`/products/${initial.id}`, payload)
      } else {
        await client.post('/products', payload)
      }
      onSaved()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save product.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="card w-full max-w-lg p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">
            {initial ? 'Edit product' : 'New product'}
          </h3>
          <button onClick={onClose} className="text-white/40 hover:text-white" aria-label="Close">
            <CloseIcon size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label">Name</label>
            <input name="name" value={form.name} onChange={update} required className="field" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Description</label>
            <textarea name="description" value={form.description} onChange={update} rows={3} className="field resize-none" />
          </div>
          <div>
            <label className="label">Price (USD)</label>
            <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={update} required className="field" />
          </div>
          <div>
            <label className="label">Stock</label>
            <input name="stock" type="number" min="0" value={form.stock} onChange={update} required className="field" />
          </div>
          <div>
            <label className="label">Category</label>
            <input name="category" value={form.category} onChange={update} required className="field" placeholder="e.g. Audio" />
          </div>
          <div>
            <label className="label">Image URL</label>
            <input name="imageUrl" value={form.imageUrl} onChange={update} className="field" placeholder="https://…" />
          </div>
          <label className="sm:col-span-2 flex items-center gap-3 rounded-xl border border-white/10 bg-night-900 px-4 py-3">
            <input name="featured" type="checkbox" checked={form.featured} onChange={update} className="h-4 w-4 accent-gold-500" />
            <span className="text-sm text-white/70">Show on the homepage (featured)</span>
          </label>

          {error && (
            <div className="sm:col-span-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="sm:col-span-2 mt-2 flex gap-3">
            <button type="button" onClick={onClose} className="btn-ghost flex-1">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-gold flex-1">
              {saving ? 'Saving…' : 'Save product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function OrdersPanel() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true)
    client
      .get('/orders')
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  async function changeStatus(id, status) {
    const res = await client.put(`/orders/${id}/status`, null, { params: { status } })
    setOrders((prev) => prev.map((o) => (o.id === id ? res.data : o)))
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card h-24 animate-pulse bg-night-800" />
        ))}
      </div>
    )
  }

  if (orders.length === 0) {
    return <p className="text-white/40">No orders yet.</p>
  }

  const revenue = orders
    .filter((o) => o.status !== 'CANCELLED')
    .reduce((sum, o) => sum + Number(o.total), 0)

  return (
    <div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total orders" value={orders.length} />
        <StatCard label="Revenue" value={money(revenue)} accent />
        <StatCard
          label="Delivered"
          value={orders.filter((o) => o.status === 'DELIVERED').length}
        />
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-medium tracking-tight">Order #{order.id}</p>
                <p className="text-sm text-white/40">
                  {order.customerName} · {order.customerEmail}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gold-400">{money(order.total)}</p>
                <p className="text-sm text-white/40">{formatDate(order.createdAt)}</p>
              </div>
              <select
                value={order.status}
                onChange={(e) => changeStatus(order.id, e.target.value)}
                className="field max-w-[160px] py-2"
              >
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-white/50">
              {order.items.map((i, idx) => (
                <span key={idx}>
                  {i.quantity}× {i.productName}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/30">
              Ship to: {order.shippingName}, {order.shippingAddress}, {order.shippingCity},{' '}
              {order.shippingCountry}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function MessagesPanel() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true)
    client
      .get('/contact')
      .then((res) => setMessages(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  async function markHandled(id) {
    const res = await client.put(`/contact/${id}/handled`)
    setMessages((prev) => prev.map((m) => (m.id === id ? res.data : m)))
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card h-24 animate-pulse bg-night-800" />
        ))}
      </div>
    )
  }

  if (messages.length === 0) {
    return <p className="text-white/40">No messages yet.</p>
  }

  return (
    <div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total messages" value={messages.length} />
        <StatCard label="New" value={messages.filter((m) => !m.handled).length} accent />
        <StatCard label="Handled" value={messages.filter((m) => m.handled).length} />
      </div>

      <div className="space-y-4">
        {messages.map((m) => (
          <div key={m.id} className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium tracking-tight">{m.name}</p>
                  {!m.handled && (
                    <span className="rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold-400">
                      New
                    </span>
                  )}
                </div>
                <a href={`mailto:${m.email}`} className="text-sm text-white/50 hover:text-gold-400">
                  {m.email}
                </a>
                {m.subject && <p className="mt-2 text-sm font-medium text-white/80">{m.subject}</p>}
                <p className="mt-1 whitespace-pre-wrap text-sm text-white/60">{m.message}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-xs text-white/30">{formatDate(m.createdAt)}</span>
                {!m.handled && (
                  <button onClick={() => markHandled(m.id)} className="btn-ghost px-4 py-2 text-xs">
                    Mark handled
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatCard({ label, value, accent }) {
  return (
    <div className="card p-5">
      <p className="text-xs uppercase tracking-wider text-white/40">{label}</p>
      <p className={`mt-2 text-2xl font-semibold tracking-tight ${accent ? 'text-gold-400' : ''}`}>
        {value}
      </p>
    </div>
  )
}
