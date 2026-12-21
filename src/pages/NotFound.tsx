import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-xl font-semibold text-slate-700">Page not found.</p>
      <Link to="/" className="text-orange-500 hover:underline">← Back to home</Link>
    </div>
  )
}
