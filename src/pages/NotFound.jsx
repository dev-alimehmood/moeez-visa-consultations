import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Container from '../components/common/Container'

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">404</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900">Page not found</h1>
        <p className="mt-4 text-lg text-slate-600">The page you are looking for does not exist or may have moved.</p>
        <div className="mt-8 flex justify-center">
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    </Container>
  )
}
