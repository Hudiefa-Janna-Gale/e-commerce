import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="text-7xl font-semibold tracking-tightest text-gold-500/80">404</p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-2 text-white/40">The page you're looking for has drifted into the night.</p>
      <Link to="/" className="btn-gold mt-8">Back home</Link>
    </div>
  )
}
