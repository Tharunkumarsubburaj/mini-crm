import { useState } from 'react'
import { IconButton, Select, MenuItem, Tooltip } from '@mui/material'
import { Pencil, Plus, Trash2, Users, X } from 'lucide-react'

import AppButton from '../../components/common/AppButton'
import Card from '../../components/common/Card'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import ErrorMessage from '../../components/common/ErrorMessage'
import LoadingIndicator from '../../components/common/LoadingIndicator'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import RowActions from '../../components/common/RowActions'
import SearchInput from '../../components/common/SearchInput'
import StatusBadge from '../../components/common/StatusBadge'
import Toolbar from '../../components/common/Toolbar'

import FormSelect from '../../components/forms/FormSelect'
import LeadForm from '../../components/forms/LeadForm'
import LeadGridView from '../../components/grids/LeadGridView'
import DataTable from '../../components/tables/DataTable'

import useDebounce from '../../hooks/useDebounce'
import useFetch from '../../hooks/useFetch'
import useToast from '../../hooks/useToast'

import {
  createLead,
  deleteLead,
  getLeadById,
  getLeads,
  updateLead,
  updateLeadStatus,
} from '../../services/leadService'

import { getAllCompanies } from '../../services/companyService'
import { getUsers } from '../../services/userService'

import { LEAD_STATUSES } from '../../utils/constants'
import getErrorMessage from '../../utils/getErrorMessage'

const PAGE_SIZE = 10

export default function LeadsList() {
  const { showToast } = useToast()

  // Filters and pagination
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)

  // Delete state
  const [leadToDelete, setLeadToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  // Add/Edit modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingLeadId, setEditingLeadId] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const debouncedSearch = useDebounce(search)

  // Fetch leads
  const {
    data,
    loading,
    error,
    reload,
  } = useFetch(
    () =>
      getLeads({
        page,
        limit: PAGE_SIZE,
        search: debouncedSearch || undefined,
        status: status || undefined,
      }),
    [page, debouncedSearch, status]
  )

  // Fetch users and companies for LeadForm
  const users = useFetch(() => getUsers(), [])
  const companies = useFetch(() => getAllCompanies(), [])

  // Fetch selected lead only when editing
  const lead = useFetch(
    () =>
      editingLeadId
        ? getLeadById(editingLeadId)
        : Promise.resolve(null),
    [editingLeadId]
  )

  const leads = data?.leads || []

  // --------------------------------
  // Search and filters
  // --------------------------------

  const handleSearchChange = (value) => {
    setSearch(value)
    setPage(1)
  }

  const handleStatusFilter = (event) => {
    setStatus(event.target.value)
    setPage(1)
  }

  // --------------------------------
  // Add / Edit modal
  // --------------------------------

  const handleAddLead = () => {
    setEditingLeadId(null)
    setIsModalOpen(true)
  }

  const handleEditLead = (leadId) => {
    setEditingLeadId(leadId)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    if (submitting) return

    setIsModalOpen(false)
    setEditingLeadId(null)
  }

  // --------------------------------
  // Create / Update lead
  // --------------------------------

  const handleSubmit = async (values) => {
    setSubmitting(true)

    try {
      if (editingLeadId) {
        await updateLead(editingLeadId, values)
        showToast('Lead updated successfully')
      } else {
        await createLead(values)
        showToast('Lead created successfully')
      }

      setIsModalOpen(false)
      setEditingLeadId(null)
      setPage(1)

      reload()
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    } finally {
      setSubmitting(false)
    }
  }

  // --------------------------------
  // Update lead status
  // --------------------------------

  const handleStatusChange = async (lead, newStatus) => {
    try {
      await updateLeadStatus(lead._id, newStatus)

      showToast(`${lead.name} marked as ${newStatus}`)
      reload()
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    }
  }

  // --------------------------------
  // Delete lead
  // --------------------------------

  const handleDelete = async () => {
    if (!leadToDelete) return

    setDeleting(true)

    try {
      await deleteLead(leadToDelete._id)

      showToast('Lead deleted successfully')
      setLeadToDelete(null)

      if (leads.length === 1 && page > 1) {
        setPage((prev) => prev - 1)
      } else {
        reload()
      }
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    } finally {
      setDeleting(false)
    }
  }

  // --------------------------------
  // Table columns
  // --------------------------------

  // Status dropdown and row actions are written once and shown in both
  // the desktop table and the grid cards
  const renderStatus = (lead) => (
    <Select
      variant="standard"
      disableUnderline
      size="small"
      value={lead.status}
      onChange={(event) =>
        handleStatusChange(lead, event.target.value)
      }
      renderValue={(value) => (
        <StatusBadge status={value} />
      )}
      aria-label={`Change status of ${lead.name}`}
    >
      {LEAD_STATUSES.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </Select>
  )

  const renderActions = (lead) => (
    <RowActions>
      <Tooltip title="Edit">
        <IconButton
          size="small"
          aria-label={`Edit ${lead.name}`}
          onClick={() => handleEditLead(lead._id)}
        >
          <Pencil size={18} />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete">
        <IconButton
          size="small"
          color="error"
          aria-label={`Delete ${lead.name}`}
          onClick={() => setLeadToDelete(lead)}
        >
          <Trash2 size={18} />
        </IconButton>
      </Tooltip>
    </RowActions>
  )

  const columns = [
    {
      header: 'Name',
      render: (lead) => <strong>{lead.name}</strong>,
    },
    {
      header: 'Email',
      render: (lead) => lead.email,
    },
    {
      header: 'Status',
      render: renderStatus,
    },
    {
      header: 'Assigned To',
      render: (lead) =>
        lead.assignedTo?.fullName || '-',
    },
    {
      header: 'Actions',
      render: renderActions,
    },
  ]

  const hasFilters = Boolean(debouncedSearch || status)
  const emptyTitle = hasFilters ? 'No leads match your search' : 'No leads yet'
  const emptyMessage = hasFilters
    ? 'Try a different search or status filter.'
    : 'Click "Add Lead" to create your first lead.'

  // Selected lead values for edit form
  const currentLead = lead.data?.lead

  const initialValues = currentLead
    ? {
        name: currentLead.name || '',
        email: currentLead.email || '',
        phone: currentLead.phone || '',
        status: currentLead.status || '',
        assignedTo: currentLead.assignedTo?._id || '',
        company: currentLead.company?._id || '',
      }
    : undefined

  const formLoading =
    users.loading ||
    companies.loading ||
    (Boolean(editingLeadId) && lead.loading)

  const formError =
    users.error ||
    companies.error ||
    (editingLeadId ? lead.error : null)

  // --------------------------------
  // UI
  // --------------------------------

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title="Leads"
        subtitle="Track and manage your sales leads"
      >
        <AppButton
          variant="contained"
          startIcon={<Plus size={18} />}
          onClick={handleAddLead}
        >
          Add Lead
        </AppButton>
      </PageHeader>

      {/* Main error */}
      {error && (
        <ErrorMessage
          message={error}
          onRetry={reload}
        />
      )}

      {/* Leads table */}
      {!error && (
        <Card>
          <Toolbar>
            <SearchInput
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by name or email"
            />

            <div className="min-w-[180px]">
              <FormSelect
                label="Status"
                name="status"
                value={status}
                onChange={handleStatusFilter}
                options={LEAD_STATUSES.map((item) => ({
                  value: item,
                  label: item,
                }))}
                allowEmpty
                emptyLabel="All statuses"
              />
            </div>
          </Toolbar>

          {/* Desktop: table */}
          <DataTable
            className="hidden lg:block"
            columns={columns}
            rows={leads}
            loading={loading}
            emptyIcon={Users}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          {/* Tablet + mobile: cards */}
          <LeadGridView
            className="lg:hidden"
            rows={leads}
            loading={loading}
            renderStatus={renderStatus}
            renderActions={renderActions}
            emptyIcon={Users}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          <Pagination
            pagination={data?.pagination}
            onPageChange={setPage}
            label="leads"
          />
        </Card>
      )}

      {/* Add / Edit Lead Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[99] flex animate-modal-fade items-center justify-center bg-black/55 p-5 backdrop-blur-[5px] max-[600px]:p-2.5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseModal()
            }
          }}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-[680px] animate-modal-slide flex-col overflow-hidden rounded-[14px] border border-gray-200 bg-white text-[#111827] shadow-[0_20px_60px_rgba(0,0,0,0.2)] max-[600px]:max-h-[95vh] max-[600px]:rounded-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
          >
            {/* Modal Header */}
            <div className="flex shrink-0 items-start justify-between border-b border-gray-200 p-[22px_24px] max-[600px]:p-[18px]">
              <div>
                <h2 id="lead-modal-title" className="m-0 text-xl leading-[1.4] font-semibold">
                  {editingLeadId ? 'Edit Lead' : 'Add Lead'}
                </h2>

                <p className="m-0 mt-[5px] text-[13px] text-gray-500">
                  {editingLeadId
                    ? 'Update the lead details below'
                    : 'Fill in the details to create a new lead'}
                </p>
              </div>

              <IconButton
                size="small"
                onClick={handleCloseModal}
                disabled={submitting}
                aria-label="Close modal"
              >
                <X size={20} />
              </IconButton>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 max-[600px]:p-[18px] [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:rounded-[10px] [&::-webkit-scrollbar-thumb]:bg-gray-300">
              {formLoading && <LoadingIndicator />}

              {formError && (
                <ErrorMessage
                  message={formError}
                  onRetry={() => {
                    users.reload()
                    companies.reload()

                    if (editingLeadId) {
                      lead.reload()
                    }
                  }}
                />
              )}

              {!formLoading && !formError && (
                <LeadForm
                  key={editingLeadId || 'new-lead'}
                  initialValues={initialValues}
                  users={users.data?.users || []}
                  companies={companies.data?.companies || []}
                  submitting={submitting}
                  onSubmit={handleSubmit}
                  onCancel={handleCloseModal}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(leadToDelete)}
        title="Delete lead?"
        message={`${
          leadToDelete?.name || 'This lead'
        } will be removed from your leads list.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setLeadToDelete(null)}
      />
    </>
  )
}
