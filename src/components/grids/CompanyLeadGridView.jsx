import { Mail, User, Users } from 'lucide-react'
import StatusBadge from '../common/StatusBadge'
import GridView from './GridView'
import { cardClass } from '../common/Card'
import cn from '../../utils/cn'

const defaultLabels = { assignedTo: 'Assigned To' }

/**
 * Compact card grid for the "Associated Leads" table on the company details page
 * (tablet + mobile).
 *
 * rows            the company's leads
 * renderActions   (lead) => node, row actions (edit lead, ...)
 * labels          override field labels
 * className / gridClassName / cardClassName   custom styling
 */
export default function CompanyLeadGridView({
  rows,
  loading,
  renderActions,
  labels,
  className,
  gridClassName,
  cardClassName,
  emptyIcon = Users,
  emptyTitle,
  emptyMessage,
  skeletonRows = 3,
}) {
  const text = { ...defaultLabels, ...labels }

  return (
    <GridView
      rows={rows}
      loading={loading}
      className={className}
      gridClassName={gridClassName}
      skeletonRows={skeletonRows}
      emptyIcon={emptyIcon}
      emptyTitle={emptyTitle}
      emptyMessage={emptyMessage}
      renderCard={(lead) => (
        <article className={cn(cardClass, 'h-full p-3.5 transition-shadow hover:shadow-md', cardClassName)}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="m-0 truncate text-[0.95rem] font-semibold">{lead.name}</h3>
              <p className="m-0 mt-0.5 flex items-center gap-1.5 text-[0.82rem] text-muted">
                <Mail size={13} className="shrink-0" />
                <span className="min-w-0 break-all">{lead.email}</span>
              </p>
            </div>
            <StatusBadge status={lead.status} />
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-background px-3 py-1.5">
            <span className="flex min-w-0 items-center gap-1.5 text-[0.85rem]">
              <User size={14} className="shrink-0 text-muted" />
              <span className="text-muted">{text.assignedTo}:</span>
              <span className="truncate font-medium">{lead.assignedTo?.fullName || '-'}</span>
            </span>
            {renderActions && renderActions(lead)}
          </div>
        </article>
      )}
    />
  )
}
