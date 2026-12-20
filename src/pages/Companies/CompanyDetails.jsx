import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { IconButton, Tooltip } from '@mui/material'
import { ArrowLeft, Pencil, Users } from 'lucide-react'
import Card from '../../components/common/Card'
import ErrorMessage from '../../components/common/ErrorMessage'
import LoadingIndicator from '../../components/common/LoadingIndicator'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import RowActions from '../../components/common/RowActions'
import StatusBadge from '../../components/common/StatusBadge'
import CompanyLeadGridView from '../../components/grids/CompanyLeadGridView'
import DataTable from '../../components/tables/DataTable'
import useFetch from '../../hooks/useFetch'
import { getCompanyById, getCompanyLeads } from '../../services/companyService'
import { formatDate } from '../../utils/dateHelpers'

const PAGE_SIZE = 5

function Detail({ label, value }) {
  return (
    <div>
      <p className="m-0 mb-1 text-[0.78rem] tracking-[0.04em] text-muted uppercase">{label}</p>
      <p className="m-0 font-medium">{value || '-'}</p>
    </div>
  )
}

export default function CompanyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [page, setPage] = useState(1)

  const company = useFetch(() => getCompanyById(id), [id])
  const leads = useFetch(() => getCompanyLeads(id, { page, limit: PAGE_SIZE }), [id, page])

  const backLink = (
    <Link to="/companies" className="mb-4 inline-flex items-center gap-1.5">
      <ArrowLeft size={16} /> Back to companies
    </Link>
  )

  if (company.loading) return <LoadingIndicator />

  if (company.error) {
    return (
      <>
        {backLink}
        <ErrorMessage message={company.error} onRetry={company.reload} />
      </>
    )
  }

  const info = company.data.company

  // Row actions are written once and shown in both the desktop table and the grid cards
  const renderActions = (lead) => (
    <RowActions>
      <Tooltip title="Edit lead">
        <IconButton size="small" aria-label="Edit lead" onClick={() => navigate(`/leads/${lead._id}/edit`)}>
          <Pencil size={18} />
        </IconButton>
      </Tooltip>
    </RowActions>
  )

  const columns = [
    { header: 'Name', render: (lead) => <strong>{lead.name}</strong> },
    { header: 'Email', render: (lead) => lead.email },
    { header: 'Status', render: (lead) => <StatusBadge status={lead.status} /> },
    { header: 'Assigned To', render: (lead) => lead.assignedTo?.fullName || '-' },
    { header: 'Actions', render: renderActions },
  ]

  return (
    <>
      {backLink}
      <PageHeader title={info.name} subtitle={`Added on ${formatDate(info.createdAt)}`} />

      <div className="flex flex-col gap-5">
        <Card className="p-5">
          <h3 className="m-0 mb-4 text-[1.05rem] font-semibold">Company Information</h3>
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 min-[601px]:grid-cols-2">
            <Detail label="Company Name" value={info.name} />
            <Detail label="Industry" value={info.industry} />
            <Detail label="Location" value={info.location} />
            <Detail label="Email" value={info.email} />
            <Detail label="Phone" value={info.phone} />
          </div>
        </Card>

        <Card>
          <div className="px-5 pt-5">
            <h3 className="m-0 mb-4 text-[1.05rem] font-semibold">Associated Leads</h3>
          </div>

          {leads.error ? (
            <div className="p-5">
              <ErrorMessage message={leads.error} onRetry={leads.reload} />
            </div>
          ) : (
            <>
              {/* Desktop: table */}
              <DataTable
                className="hidden lg:block"
                columns={columns}
                rows={leads.data?.leads}
                loading={leads.loading}
                emptyIcon={Users}
                emptyTitle="No leads for this company"
                emptyMessage="Leads linked to this company will appear here."
                skeletonRows={3}
              />

              {/* Tablet + mobile: cards */}
              <CompanyLeadGridView
                className="lg:hidden"
                rows={leads.data?.leads}
                loading={leads.loading}
                renderActions={renderActions}
                emptyIcon={Users}
                emptyTitle="No leads for this company"
                emptyMessage="Leads linked to this company will appear here."
              />

              <Pagination pagination={leads.data?.pagination} onPageChange={setPage} label="leads" />
            </>
          )}
        </Card>
      </div>
    </>
  )
}
