import { Link, useLocation } from 'react-router-dom'

export default function Breadcrumb() {
  const location = useLocation()

  const pathnames = location.pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => segment.replace(/-/g, ' '))

  if (pathnames.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/" className="font-medium text-slate-600 hover:text-slate-900">
            Home
          </Link>
        </li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`
          const isLast = index === pathnames.length - 1

          return (
            <li key={routeTo} className="flex items-center gap-2">
              <span>/</span>
              {isLast ? (
                <span className="capitalize text-slate-900">{name}</span>
              ) : (
                <Link to={routeTo} className="capitalize hover:text-slate-900">
                  {name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
