import { useState } from 'react'
import FormField from './FormField'
import FormSelect from './FormSelect'
import FormActions from './FormActions'
import { dateInputToISO, toDateInputValue } from '../../utils/dateHelpers'

// Used for both creating and editing. Status is not here - only the assigned user
// can change it, from the tasks table.
export default function TaskForm({ task, leads, users, submitting, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    title: task?.title || '',
    description: task?.description || '',
    lead: task?.lead?._id || '',
    assignedTo: task?.assignedTo?._id || '',
    dueDate: toDateInputValue(task?.dueDate),
  })
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!values.title.trim()) newErrors.title = 'Title is required'
    if (!values.lead) newErrors.lead = 'Select a lead'
    if (!values.assignedTo) newErrors.assignedTo = 'Select a user'
    if (!values.dueDate) newErrors.dueDate = 'Due date is required'
    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      lead: values.lead,
      assignedTo: values.assignedTo,
      dueDate: dateInputToISO(values.dueDate),
    })
  }

  const leadOptions = leads.map((lead) => ({ value: lead._id, label: lead.name }))
  const userOptions = users.map((user) => ({ value: user._id, label: user.fullName }))

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-[18px] min-[601px]:grid-cols-2">
        <div className="col-span-full">
          <FormField label="Title" name="title" value={values.title} onChange={handleChange} error={errors.title} required autoFocus />
        </div>
        <div className="col-span-full">
          <FormField label="Description" name="description" value={values.description} onChange={handleChange} multiline rows={3} />
        </div>
        <FormSelect label="Related Lead" name="lead" value={values.lead} onChange={handleChange} options={leadOptions} error={errors.lead} required />
        <FormSelect label="Assigned To" name="assignedTo" value={values.assignedTo} onChange={handleChange} options={userOptions} error={errors.assignedTo} required />
        <FormField label="Due Date" name="dueDate" type="date" value={values.dueDate} onChange={handleChange} error={errors.dueDate} required />
      </div>

      <FormActions submitting={submitting} onCancel={onCancel} submitLabel={task ? 'Update' : 'Create'} />
    </form>
  )
}
