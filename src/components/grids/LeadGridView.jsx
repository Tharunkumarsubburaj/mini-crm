import { Mail, User, Users } from 'lucide-react'
import StatusBadge from '../common/StatusBadge'
import GridField from './GridField'
import GridView from './GridView'
import { cardClass } from '../common/Card'
import cn from '../../utils/cn'

const defaultLabels = { assignedTo: 'Assigned To' }

// Colored left edge per lead status (full class names so Tailwind can find them)
const defaultStatusAccent = {
  New: 'border-l-primary',
  Contacted: 'border-l-warning',
  Qualified: 'border-l-success',
  Lost: 'border-l-danger',
}

/**
 * Card grid for the Leads table (tablet + mobile).
 *
 * rows            leads from the API
 * renderStatus    (lead) => node, the status control (the page passes its status dropdown)
 * renderActions   (lead) => node, row actions (edit, delete, ...)
 * labels          override field labels, e.g. { assignedTo: 'Owner' }
 * statusAccent    { [status]: 'border-l-...' } left-edge color per status
 * className / gridClassName / cardClassName   custom styling
 */
export default function LeadGridView({
  rows,
  loading,
  renderStatus,
  renderActions,
  labels,
  statusAccent = defaultStatusAccent,
  className,
  gridClassName,
  cardClassName,
  emptyIcon = Users,
  emptyTitle,
  emptyMessage,
  skeletonRows,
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
        <article
          className={cn(
            cardClass,
            'flex h-full flex-col overflow-hidden border-l-4 transition-shadow hover:shadow-md',
            statusAccent[lead.status] || 'border-l-line',
            cardClassName
          )}
        >
          <div className="flex items-start gap-3 p-4 pb-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/12 font-semibold text-primary">
              {lead.name?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="m-0 truncate text-base font-semibold">{lead.name}</h3>
              <p className="m-0 mt-0.5 flex items-center gap-1.5 text-[0.85rem] text-muted">
                <Mail size={14} className="shrink-0 self-start mt-[3px]" />
                <span className="min-w-0 break-all">{lead.email}</span>
              </p>
            </div>
            <div className="shrink-0">{renderStatus ? renderStatus(lead) : <StatusBadge status={lead.status} />}</div>
          </div>

          <dl className="m-0 flex-1 px-4 pb-4">
            <GridField label={text.assignedTo} icon={User}>
              {lead.assignedTo?.fullName || '-'}
            </GridField>
          </dl>

          {renderActions && (
            <div className="flex justify-end border-t border-line bg-background/60 px-3 py-2">
              {renderActions(lead)}
            </div>
          )}
        </article>
      )}
    />
  )
}
