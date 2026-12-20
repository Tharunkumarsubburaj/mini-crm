import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconButton, Tooltip } from '@mui/material'
import { Building2, Eye, Plus } from 'lucide-react'
import AppButton from '../../components/common/AppButton'
import Card from '../../components/common/Card'
import ErrorMessage from '../../components/common/ErrorMessage'
import Modal from '../../components/common/Modal'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import RowActions from '../../components/common/RowActions'
import SearchInput from '../../components/common/SearchInput'
import Toolbar from '../../components/common/Toolbar'
import CompanyForm from '../../components/forms/CompanyForm'
import CompanyGridView from '../../components/grids/CompanyGridView'
import DataTable from '../../components/tables/DataTable'
import useDebounce from '../../hooks/useDebounce'
import useFetch from '../../hooks/useFetch'
import useToast from '../../hooks/useToast'
import { createCompany, getCompanies } from '../../services/companyService'
import getErrorMessage from '../../utils/getErrorMessage'

const PAGE_SIZE = 10

export default function CompaniesList() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const debouncedSearch = useDebounce(search)

  const { data, loading, error, reload } = useFetch(
    () => getCompanies({ page, limit: PAGE_SIZE, search: debouncedSearch || undefined }),
    [page, debouncedSearch]
  )

  const handleSearchChange = (value) => {
    setSearch(value)
    setPage(1)
  }

  const handleCreate = async (values) => {
    setSaving(true)
    try {
      await createCompany(values)
      showToast('Company created successfully')
      setModalOpen(false)
      if (page === 1) reload()
      else setPage(1)
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    } finally {
      setSaving(false)
    }
  }

  // Row actions are written once and shown in both the desktop table and the grid cards
  const renderActions = (company) => (
    <RowActions>
      <Tooltip title="View details">
        <IconButton size="small" aria-label="View company" onClick={() => navigate(`/companies/${company._id}`)}>
          <Eye size={18} />
        </IconButton>
      </Tooltip>
    </RowActions>
  )

  const columns = [
    {
      header: 'Company Name',
      render: (company) => <Link to={`/companies/${company._id}`}><strong>{company.name}</strong></Link>,
    },
    { header: 'Industry', render: (company) => company.industry || '-' },
    { header: 'Location', render: (company) => company.location || '-' },
    { header: 'Actions', render: renderActions },
  ]

  const emptyTitle = debouncedSearch ? 'No companies match your search' : 'No companies yet'
  const emptyMessage = debouncedSearch ? 'Try a different search term.' : 'Click "Add Company" to create one.'

  return (
    <>
      <PageHeader title="Companies" subtitle="Organizations your leads belong to">
        <AppButton variant="contained" startIcon={<Plus size={18} />} onClick={() => setModalOpen(true)}>
          Add Company
        </AppButton>
      </PageHeader>

      {error && <ErrorMessage message={error} onRetry={reload} />}

      {!error && (
        <Card>
          <Toolbar>
            <SearchInput value={search} onChange={handleSearchChange} placeholder="Search companies" />
          </Toolbar>

          {/* Desktop: table */}
          <DataTable
            className="hidden lg:block"
            columns={columns}
            rows={data?.companies}
            loading={loading}
            emptyIcon={Building2}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          {/* Tablet + mobile: cards */}
          <CompanyGridView
            className="lg:hidden"
            rows={data?.companies}
            loading={loading}
            renderActions={renderActions}
            emptyIcon={Building2}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          <Pagination pagination={data?.pagination} onPageChange={setPage} label="companies" />
        </Card>
      )}

      <Modal open={modalOpen} onClose={() => !saving && setModalOpen(false)} title="Add Company">
        <CompanyForm submitting={saving} onSubmit={handleCreate} onCancel={() => setModalOpen(false)} />
      </Modal>
    </>
  )
}
