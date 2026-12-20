import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import LeadForm from '../../components/forms/LeadForm'
import Card from '../../components/common/Card'
import ErrorMessage from '../../components/common/ErrorMessage'
import LoadingIndicator from '../../components/common/LoadingIndicator'
import PageHeader from '../../components/common/PageHeader'
import useFetch from '../../hooks/useFetch'
import useToast from '../../hooks/useToast'
import { createLead, getLeadById, updateLead } from '../../services/leadService'
import { getAllCompanies } from '../../services/companyService'
import { getUsers } from '../../services/userService'
import getErrorMessage from '../../utils/getErrorMessage'

// One page for both "Add Lead" (/leads/new) and "Edit Lead" (/leads/:id/edit)
export default function LeadFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [submitting, setSubmitting] = useState(false)

  const users = useFetch(() => getUsers(), [])
  const companies = useFetch(() => getAllCompanies(), [])
  const lead = useFetch(() => (isEdit ? getLeadById(id) : Promise.resolve(null)), [id])

  const loading = users.loading || companies.loading || lead.loading
  const error = users.error || companies.error || lead.error

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      if (isEdit) {
        await updateLead(id, values)
        showToast('Lead updated successfully')
      } else {
        await createLead(values)
        showToast('Lead created successfully')
      }
      navigate('/leads')
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
      setSubmitting(false)
    }
  }

  // Turns the lead from the API into the flat values the form expects
  const getInitialValues = () => {
    const current = lead.data?.lead
    if (!current) return undefined

    return {
      name: current.name,
      email: current.email,
      phone: current.phone || '',
      status: current.status,
      assignedTo: current.assignedTo?._id || '',
      company: current.company?._id || '',
    }
  }

  return (
    <>
      <PageHeader
        title={isEdit ? 'Edit Lead' : 'Add Lead'}
        subtitle={isEdit ? 'Update the lead details below' : 'Fill in the details to create a new lead'}
      />

      {loading && <LoadingIndicator />}

      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => {
            users.reload()
            companies.reload()
            lead.reload()
          }}
        />
      )}

      {!loading && !error && (
        <Card className="max-w-[640px] p-5">
          <LeadForm
            initialValues={getInitialValues()}
            users={users.data.users}
            companies={companies.data.companies}
            submitting={submitting}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/leads')}
          />
        </Card>
      )}
    </>
  )
}
