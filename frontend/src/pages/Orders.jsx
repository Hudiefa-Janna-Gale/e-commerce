import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client.js'
import { money, formatDate } from '../lib/format.js'

const statusColors = {
  PAID: 'text-gold-400 border-gold-500/40 bg-gold-500/10',
  SHIPPED: 'text-blue-300 border-blue-400/40 bg-blue-400/10',
  DELIVERED: 'text-green-300 border-green-400/40 bg-green-400/10',
  CANCELLED: 'text-red-300 border-red-400/40 bg-red-400/10',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    client
      .get('/orders/mine')
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="container-x py-12">
        <div className="h-8 w-48 animate-pulse rounded bg-night-800" />
        <div className="mt-8 space-y-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="card h-32 animate-pulse bg-night-800" />
          ))}
        </div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">No orders yet</h1>
        <p className="mt-2 text-white/40">When you buy something, it will appear here.</p>
        <Link to="/shop" className="btn-gold mt-8">Start shopping</Link>
      </div>
    )
  }

  return (
    <div className="container-x py-12">
      <h1 className="text-4xl font-semibold tracking-tightest">My orders</h1>
      <p className="mt-2 text-white/40">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>

      <div className="mt-10 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-white/40">Order</p>
                <p className="font-medium tracking-tight">#{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-white/40">Placed</p>
                <p className="text-sm">{formatDate(order.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-white/40">Total</p>
                <p className="text-gold-400">{money(order.total)}</p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  statusColors[order.status] || 'text-white/60 border-white/20'
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-night-800">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.productName} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{item.productName}</p>
                    <p className="text-xs text-white/40">
                      {item.quantity} × {money(item.unitPrice)}
                    </p>
                  </div>
                  <span className="text-sm text-white/70">
                    {money(Number(item.unitPrice) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-white/30">
              Shipping to {order.shippingName}, {order.shippingAddress}, {order.shippingCity},{' '}
              {order.shippingCountry}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
