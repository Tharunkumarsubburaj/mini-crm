import { useState } from 'react'
import { motion } from 'framer-motion'
import FormField from './FormField'
import FormSelect from './FormSelect'
import FormActions from './FormActions'
import { EMAIL_REGEX, LEAD_STATUSES } from '../../utils/constants'

const emptyLead = {
  name: '',
  email: '',
  phone: '',
  status: 'New',
  assignedTo: '',
  company: '',
}

export default function LeadForm({ initialValues, users, companies, submitting, onSubmit, onCancel }) {
  const [values, setValues] = useState({ ...emptyLead, ...initialValues })
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!values.name.trim()) newErrors.name = 'Name is required'
    if (!values.email.trim()) newErrors.email = 'Email is required'
    else if (!EMAIL_REGEX.test(values.email.trim())) newErrors.email = 'Enter a valid email'
    if (!values.status) newErrors.status = 'Status is required'
    if (!values.assignedTo) newErrors.assignedTo = 'Select a user'
    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    })
  }

  const userOptions = users.map((user) => ({ value: user._id, label: user.fullName }))
  const companyOptions = companies.map((company) => ({ value: company._id, label: company.name }))
  const statusOptions = LEAD_STATUSES.map((status) => ({ value: status, label: status }))

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="grid grid-cols-1 gap-[18px] min-[601px]:grid-cols-2">
        <FormField label="Name" name="name" value={values.name} onChange={handleChange} error={errors.name} required />
        <FormField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} required />
        <FormField label="Phone" name="phone" value={values.phone} onChange={handleChange} error={errors.phone} />
        <FormSelect label="Status" name="status" value={values.status} onChange={handleChange} options={statusOptions} error={errors.status} required />
        <FormSelect label="Assigned To" name="assignedTo" value={values.assignedTo} onChange={handleChange} options={userOptions} error={errors.assignedTo} required />
        <FormSelect label="Company" name="company" value={values.company} onChange={handleChange} options={companyOptions} allowEmpty />
      </div>

      <FormActions submitting={submitting} onCancel={onCancel} />
    </motion.form>
  )
}
