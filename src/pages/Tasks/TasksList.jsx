import { useState } from 'react'
import { FormControlLabel, IconButton, MenuItem, Select, Switch, Tooltip } from '@mui/material'
import { CheckCircle2, CheckSquare, Lock, Pencil, Plus } from 'lucide-react'
import AppButton from '../../components/common/AppButton'
import Badge from '../../components/common/Badge'
import Card from '../../components/common/Card'
import ErrorMessage from '../../components/common/ErrorMessage'
import LoadingIndicator from '../../components/common/LoadingIndicator'
import Modal from '../../components/common/Modal'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import RowActions from '../../components/common/RowActions'
import StatusBadge from '../../components/common/StatusBadge'
import Toolbar from '../../components/common/Toolbar'
import FormSelect from '../../components/forms/FormSelect'
import TaskForm from '../../components/forms/TaskForm'
import TaskGridView from '../../components/grids/TaskGridView'
import DataTable from '../../components/tables/DataTable'
import useAuth from '../../hooks/useAuth'
import useFetch from '../../hooks/useFetch'
import useToast from '../../hooks/useToast'
import { getAllLeads } from '../../services/leadService'
import { createTask, getTasks, updateTask, updateTaskStatus } from '../../services/taskService'
import { getUsers } from '../../services/userService'
import { TASK_STATUSES } from '../../utils/constants'
import { formatDate, isTaskOverdue } from '../../utils/dateHelpers'
import getErrorMessage from '../../utils/getErrorMessage'

const PAGE_SIZE = 10

export default function TasksList() {
  const { user } = useAuth()
  const { showToast } = useToast()

  const [status, setStatus] = useState('')
  const [onlyMine, setOnlyMine] = useState(false)
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null) // null means "creating a new task"
  const [saving, setSaving] = useState(false)

  const { data, loading, error, reload } = useFetch(
    () =>
      getTasks({
        page,
        limit: PAGE_SIZE,
        status: status || undefined,
        mine: onlyMine || undefined,
      }),
    [page, status, onlyMine]
  )

  // Dropdown data for the create / edit form
  const leads = useFetch(() => getAllLeads(), [])
  const users = useFetch(() => getUsers(), [])

  const handleStatusFilter = (event) => {
    setStatus(event.target.value)
    setPage(1)
  }

  const handleMineToggle = (event) => {
    setOnlyMine(event.target.checked)
    setPage(1)
  }

  const openCreateModal = () => {
    setEditingTask(null)
    setModalOpen(true)
  }

  const openEditModal = (task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const handleSave = async (values) => {
    setSaving(true)
    try {
      if (editingTask) {
        await updateTask(editingTask._id, values)
        showToast('Task updated successfully')
      } else {
        await createTask(values)
        showToast('Task created successfully')
      }
      setModalOpen(false)
      reload()
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    } finally {
      setSaving(false)
    }
  }

  // The server checks that this user is the assignee; the UI only hides what they can't use
  const handleStatusChange = async (task, newStatus) => {
    try {
      await updateTaskStatus(task._id, newStatus)
      showToast(`Task marked as ${newStatus}`)
      reload()
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    }
  }

  const isAssignedToMe = (task) => task.assignedTo?._id === user.id

  const canEdit = (task) =>
    user.role === 'admin' || task.createdBy === user.id || isAssignedToMe(task)

  // Row actions are written once and shown in both the desktop table and the grid cards
  const renderActions = (task) => (
    <RowActions>
      {isAssignedToMe(task) ? (
            <>
              <Select
                size="small"
                value={task.status}
                onChange={(event) => handleStatusChange(task, event.target.value)}
                sx={{ minWidth: 130, fontSize: '0.85rem' }}
                aria-label={`Change status of ${task.title}`}
              >
                {TASK_STATUSES.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
              {task.status !== 'Completed' && (
                <Tooltip title="Mark as done">
                  <IconButton
                    size="small"
                    color="success"
                    aria-label="Mark task as done"
                    onClick={() => handleStatusChange(task, 'Completed')}
                  >
                    <CheckCircle2 size={18} />
                  </IconButton>
                </Tooltip>
              )}
            </>
          ) : (
            <Tooltip title="Only the assigned user can change the status">
              <span className="inline-flex items-center gap-1 text-[0.82rem] text-muted">
                <Lock size={14} /> Assignee only
              </span>
            </Tooltip>
          )}
          {canEdit(task) && (
            <Tooltip title="Edit task">
              <IconButton size="small" aria-label="Edit task" onClick={() => openEditModal(task)}>
                <Pencil size={18} />
              </IconButton>
            </Tooltip>
          )}
    </RowActions>
  )

  const columns = [
    {
      header: 'Task Title',
      render: (task) => (
        <>
          <strong>{task.title}</strong>
          {task.description && (
            <div className="max-w-[280px] text-[0.8rem] text-muted">{task.description}</div>
          )}
        </>
      ),
    },
    {
      header: 'Lead',
      render: (task) => task.lead?.name || <span className="text-muted">Lead removed</span>,
    },
    { header: 'Assigned User', render: (task) => task.assignedTo?.fullName || '-' },
    {
      header: 'Due Date',
      render: (task) => (
        <>
          {formatDate(task.dueDate)} {isTaskOverdue(task) && <Badge tone="danger">Overdue</Badge>}
        </>
      ),
    },
    { header: 'Status', render: (task) => <StatusBadge status={task.status} /> },
    { header: 'Actions', render: renderActions },
  ]

  const lookupsLoading = leads.loading || users.loading
  const lookupsError = leads.error || users.error

  const renderModalBody = () => {
    if (lookupsLoading) return <LoadingIndicator />

    if (lookupsError) {
      return (
        <ErrorMessage
          message={lookupsError}
          onRetry={() => {
            leads.reload()
            users.reload()
          }}
        />
      )
    }

    return (
      <TaskForm
        task={editingTask}
        leads={leads.data.leads}
        users={users.data.users}
        submitting={saving}
        onSubmit={handleSave}
        onCancel={() => setModalOpen(false)}
      />
    )
  }

  const hasFilters = Boolean(status || onlyMine)
  const emptyTitle = hasFilters ? 'No tasks match your filters' : 'No tasks yet'
  const emptyMessage = hasFilters ? 'Try changing the filters.' : 'Click "Add Task" to create a task for a lead.'

  return (
    <>
      <PageHeader title="Tasks" subtitle="Follow-ups for your leads">
        <AppButton variant="contained" startIcon={<Plus size={18} />} onClick={openCreateModal}>
          Add Task
        </AppButton>
      </PageHeader>

      {error && <ErrorMessage message={error} onRetry={reload} />}

      {!error && (
        <Card>
          <Toolbar>
            <div className="min-w-[180px]">
              <FormSelect
                label="Status"
                name="status"
                value={status}
                onChange={handleStatusFilter}
                options={TASK_STATUSES.map((item) => ({ value: item, label: item }))}
                allowEmpty
                emptyLabel="All statuses"
              />
            </div>
            <FormControlLabel
              control={<Switch checked={onlyMine} onChange={handleMineToggle} />}
              label="My tasks only"
            />
          </Toolbar>

          {/* Desktop: table */}
          <DataTable
            className="hidden lg:block"
            columns={columns}
            rows={data?.tasks}
            loading={loading}
            emptyIcon={CheckSquare}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          {/* Tablet + mobile: cards */}
          <TaskGridView
            className="lg:hidden"
            rows={data?.tasks}
            loading={loading}
            renderActions={renderActions}
            emptyIcon={CheckSquare}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          <Pagination pagination={data?.pagination} onPageChange={setPage} label="tasks" />
        </Card>
      )}

      <Modal
        open={modalOpen}
        onClose={() => !saving && setModalOpen(false)}
        title={editingTask ? 'Edit Task' : 'Add Task'}
      >
        {renderModalBody()}
      </Modal>
    </>
  )
}
