import { CalendarDays, CheckSquare, User, Users } from 'lucide-react'
import Badge from '../common/Badge'
import StatusBadge from '../common/StatusBadge'
import GridField from './GridField'
import GridView from './GridView'
import { cardClass } from '../common/Card'
import cn from '../../utils/cn'
import { formatDate, isTaskOverdue } from '../../utils/dateHelpers'

const defaultLabels = { lead: 'Lead', assignedTo: 'Assigned User', dueDate: 'Due Date', overdue: 'Overdue' }

// Left edge: red when overdue, green when done, purple otherwise
const defaultGetAccent = (task, overdue) => {
  if (overdue) return 'border-l-danger'
  if (task.status === 'Completed') return 'border-l-success'
  return 'border-l-primary'
}

/**
 * Card grid for the Tasks table (tablet + mobile).
 *
 * rows            tasks from the API
 * renderActions   (task) => node, status dropdown / mark done / edit (written once in the page)
 * isOverdue       (task) => boolean, defaults to the app's isTaskOverdue helper
 * getAccent       (task, overdue) => 'border-l-...' left-edge color
 * labels          override field labels
 * className / gridClassName / cardClassName   custom styling
 */
export default function TaskGridView({
  rows,
  loading,
  renderActions,
  isOverdue = isTaskOverdue,
  getAccent = defaultGetAccent,
  labels,
  className,
  gridClassName,
  cardClassName,
  emptyIcon = CheckSquare,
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
      renderCard={(task) => {
        const overdue = isOverdue(task)

        return (
          <article
            className={cn(
              cardClass,
              'flex h-full flex-col overflow-hidden border-l-4 transition-shadow hover:shadow-md',
              getAccent(task, overdue),
              cardClassName
            )}
          >
            <div className="flex items-start justify-between gap-3 p-4 pb-3">
              <div className="min-w-0">
                <h3 className="m-0 text-base font-semibold break-words">{task.title}</h3>
                {task.description && (
                  <p className="m-0 mt-1 line-clamp-2 text-[0.82rem] text-muted">{task.description}</p>
                )}
              </div>
              <div className="shrink-0">
                <StatusBadge status={task.status} />
              </div>
            </div>

            <dl className="m-0 grid flex-1 grid-cols-2 gap-x-4 gap-y-3 px-4 pb-4">
              <GridField label={text.lead} icon={Users}>
                {task.lead?.name || <span className="font-normal text-muted">Lead removed</span>}
              </GridField>
              <GridField label={text.assignedTo} icon={User}>
                {task.assignedTo?.fullName || '-'}
              </GridField>
              <GridField label={text.dueDate} icon={CalendarDays} className="col-span-2">
                <span className="mr-2">{formatDate(task.dueDate)}</span>
                {overdue && <Badge tone="danger">{text.overdue}</Badge>}
              </GridField>
            </dl>

            {renderActions && (
              <div className="flex justify-end border-t border-line bg-background/60 px-3 py-2">
                {renderActions(task)}
              </div>
            )}
          </article>
        )
      }}
    />
  )
}
