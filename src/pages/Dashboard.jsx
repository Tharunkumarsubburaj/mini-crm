import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import { CalendarClock, CheckCircle2, UserCheck, Users } from 'lucide-react'
import Card from '../components/common/Card'
import StatCard from '../components/common/StatCard'
import StatusBadge from '../components/common/StatusBadge'
import EmptyState from '../components/common/EmptyState'
import ErrorMessage from '../components/common/ErrorMessage'
import useFetch from '../hooks/useFetch'
import { getDashboardStats } from '../services/dashboardService'
import { formatDate } from '../utils/dateHelpers'

export default function Dashboard() {
  const { data, loading, error, reload } = useFetch(() => getDashboardStats(), [])

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const cards = [
    { title: 'Total Leads', value: data?.totalLeads, icon: Users, color: 'primary' },
    { title: 'Qualified Leads', value: data?.qualifiedLeads, icon: UserCheck, color: 'success' },
    { title: 'Tasks Due Today', value: data?.tasksDueToday, icon: CalendarClock, color: 'warning' },
    { title: 'Completed Tasks', value: data?.completedTasks, icon: CheckCircle2, color: 'success' },
  ]

  return (
    <>
      <div className="mb-6 grid grid-cols-1 gap-4 min-[601px]:grid-cols-2 min-[1101px]:grid-cols-4">
        {cards.map((card, index) => (
          <StatCard key={card.title} {...card} index={index} loading={loading} />
        ))}
      </div>

      <Card className="p-5">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
          <h3 className="m-0 text-[1.05rem] font-semibold">Recent Leads</h3>
          <Link to="/leads">View all</Link>
        </div>

        {loading && (
          <>
            <Skeleton height={48} />
            <Skeleton height={48} />
            <Skeleton height={48} />
          </>
        )}

        {!loading && data.recentLeads.length === 0 && (
          <EmptyState title="No leads yet" message="Leads you add will show up here." />
        )}

        {!loading &&
          data.recentLeads.map((lead) => (
            <div
              className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"
              key={lead._id}
            >
              <div>
                <p className="m-0 font-medium">{lead.name}</p>
                <p className="mt-0.5 mb-0 text-[0.82rem] text-muted">
                  {lead.assignedTo?.fullName || 'Unassigned'} &middot; Added {formatDate(lead.createdAt)}
                </p>
              </div>
              <StatusBadge status={lead.status} />
            </div>
          ))}
      </Card>
    </>
  )
}
