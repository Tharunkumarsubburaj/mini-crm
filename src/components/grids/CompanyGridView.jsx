import { Link } from 'react-router-dom'
import { Briefcase, Building2, MapPin } from 'lucide-react'
import GridField from './GridField'
import GridView from './GridView'
import { cardClass } from '../common/Card'
import cn from '../../utils/cn'

const defaultLabels = { industry: 'Industry', location: 'Location' }

/**
 * Card grid for the Companies table (tablet + mobile).
 *
 * rows            companies from the API
 * renderActions   (company) => node, row actions (view details, ...)
 * getDetailsPath  (company) => string, where the company name links to
 * labels          override field labels
 * className / gridClassName / cardClassName   custom styling
 */
export default function CompanyGridView({
  rows,
  loading,
  renderActions,
  getDetailsPath = (company) => `/companies/${company._id}`,
  labels,
  className,
  gridClassName,
  cardClassName,
  emptyIcon = Building2,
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
      renderCard={(company) => (
        <article
          className={cn(cardClass, 'flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md', cardClassName)}
        >
          <div className="flex items-center gap-3 bg-row-hover/60 p-4">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-white">
              <Building2 size={22} />
            </div>
            <Link to={getDetailsPath(company)} className="min-w-0 flex-1">
              <h3 className="m-0 truncate text-base font-semibold">{company.name}</h3>
            </Link>
          </div>

          <dl className="m-0 grid flex-1 grid-cols-2 gap-x-4 gap-y-3 p-4">
            <GridField label={text.industry} icon={Briefcase}>
              {company.industry || '-'}
            </GridField>
            <GridField label={text.location} icon={MapPin}>
              {company.location || '-'}
            </GridField>
          </dl>

          {renderActions && (
            <div className="flex justify-end border-t border-line px-3 py-2">{renderActions(company)}</div>
          )}
        </article>
      )}
    />
  )
}
