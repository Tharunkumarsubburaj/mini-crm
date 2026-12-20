import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import Card from '../components/common/Card'
import EmptyState from '../components/common/EmptyState'

export default function NotFound() {
  return (
    <Card>
      <EmptyState icon={SearchX} title="Page not found" message="The page you are looking for does not exist.">
        <Link to="/">Go to dashboard</Link>
      </EmptyState>
    </Card>
  )
}
