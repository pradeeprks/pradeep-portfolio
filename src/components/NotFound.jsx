import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-grid">
      <span className="tc-label">TC-404 // ROUTE.NOT_FOUND</span>
      <h1 className="font-display text-7xl font-bold mt-4 text-fail">404</h1>
      <p className="font-mono text-sm text-slate-400 mt-3">AssertionError: expected page to exist</p>
      <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm">
        This route failed the test. Let's get you back to a page that passes.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-full bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 text-sm font-semibold shadow-glow transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}
