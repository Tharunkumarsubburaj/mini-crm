import { useState } from 'react'
import { Mail, Plus, Users } from 'lucide-react'
import AppButton from '../../components/common/AppButton'
import Badge from '../../components/common/Badge'
import Card from '../../components/common/Card'
import ErrorMessage from '../../components/common/ErrorMessage'
import Modal from '../../components/common/Modal'
import PageHeader from '../../components/common/PageHeader'
import SearchInput from '../../components/common/SearchInput'
import Toolbar from '../../components/common/Toolbar'
import UserForm from '../../components/forms/UserForm'
import GridField from '../../components/grids/GridField'
import GridView from '../../components/grids/GridView'
import { cardClass } from '../../components/common/Card'
import DataTable from '../../components/tables/DataTable'
import useAuth from '../../hooks/useAuth'
import useFetch from '../../hooks/useFetch'
import useToast from '../../hooks/useToast'
import { createUser, getUsers } from '../../services/userService'
import { formatDate } from '../../utils/dateHelpers'
import getErrorMessage from '../../utils/getErrorMessage'
import cn from '../../utils/cn'

const roleBadge = (role) => (
  <Badge tone={role === 'admin' ? 'primary' : 'neutral'} className="capitalize">
    {role}
  </Badge>
)

export default function UsersList() {
  const { user: currentUser } = useAuth()
  const { showToast } = useToast()
  const isAdmin = currentUser?.role === 'admin' // the server enforces this too

  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const { data, loading, error, reload } = useFetch(() => getUsers(), [])

  // The list is small, so it is filtered in the browser
  const term = search.trim().toLowerCase()
  const users = (data?.users || []).filter(
    (u) => !term || u.fullName.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
  )

  const handleCreate = async (values) => {
    setSaving(true)
    try {
      await createUser(values)
      showToast('User created successfully')
      setModalOpen(false)
      reload()
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
    } finally {
      setSaving(false)
    }
  }

  const columns = [
    { header: 'Name', render: (u) => <strong>{u.fullName}</strong> },
    { header: 'Email', render: (u) => u.email },
    { header: 'Role', render: (u) => roleBadge(u.role) },
    { header: 'Joined', render: (u) => formatDate(u.createdAt) },
  ]

  const emptyTitle = term ? 'No users match your search' : 'No users yet'
  const emptyMessage = term ? 'Try a different search term.' : undefined

  return (
    <>
      <PageHeader title="Users" subtitle="People who can sign in to Mini CRM">
        {/* Only admins see the Add button */}
        {isAdmin && (
          <AppButton variant="contained" startIcon={<Plus size={18} />} onClick={() => setModalOpen(true)}>
            Add User
          </AppButton>
        )}
      </PageHeader>

      {error && <ErrorMessage message={error} onRetry={reload} />}

      {!error && (
        <Card>
          <Toolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Search users" />
          </Toolbar>

          <DataTable
            className="hidden lg:block"
            columns={columns}
            rows={users}
            loading={loading}
            emptyIcon={Users}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
          />

          <GridView
            className="lg:hidden"
            rows={users}
            loading={loading}
            emptyIcon={Users}
            emptyTitle={emptyTitle}
            emptyMessage={emptyMessage}
            renderCard={(u) => (
              <article className={cn(cardClass, 'flex h-full flex-col gap-3 p-4')}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="m-0 truncate text-base font-semibold">{u.fullName}</h3>
                  {roleBadge(u.role)}
                </div>
                <dl className="m-0 grid grid-cols-1 gap-3">
                  <GridField label="Email" icon={Mail}>
                    <span className="break-all">{u.email}</span>
                  </GridField>
                </dl>
              </article>
            )}
          />
        </Card>
      )}

      {isAdmin && (
        <Modal open={modalOpen} onClose={() => !saving && setModalOpen(false)} title="Add User">
          <UserForm submitting={saving} onSubmit={handleCreate} onCancel={() => setModalOpen(false)} />
        </Modal>
      )}
    </>
  )
}
