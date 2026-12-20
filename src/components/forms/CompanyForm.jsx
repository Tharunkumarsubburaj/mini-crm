import { useState } from 'react'
import FormField from './FormField'
import FormActions from './FormActions'
import { EMAIL_REGEX } from '../../utils/constants'

const emptyCompany = { name: '', industry: '', location: '', email: '', phone: '' }

export default function CompanyForm({ submitting, onSubmit, onCancel }) {
  const [values, setValues] = useState(emptyCompany)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!values.name.trim()) newErrors.name = 'Company name is required'
    if (values.email.trim() && !EMAIL_REGEX.test(values.email.trim())) {
      newErrors.email = 'Enter a valid email'
    }
    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      name: values.name.trim(),
      industry: values.industry.trim(),
      location: values.location.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-[18px] min-[601px]:grid-cols-2">
        <div className="col-span-full">
          <FormField label="Company Name" name="name" value={values.name} onChange={handleChange} error={errors.name} required autoFocus />
        </div>
        <FormField label="Industry" name="industry" value={values.industry} onChange={handleChange} />
        <FormField label="Location" name="location" value={values.location} onChange={handleChange} />
        <FormField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} />
        <FormField label="Phone" name="phone" value={values.phone} onChange={handleChange} />
      </div>

      <FormActions submitting={submitting} onCancel={onCancel} submitLabel="Create" />
    </form>
  )
}
