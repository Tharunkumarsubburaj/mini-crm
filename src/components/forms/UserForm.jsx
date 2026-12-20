import { useState } from 'react'
import FormField from './FormField'
import FormSelect from './FormSelect'
import FormActions from './FormActions'
import { EMAIL_REGEX, USER_ROLES } from '../../utils/constants'

const emptyUser = { fullName: '', email: '', password: '', role: 'user' }
const roleOptions = USER_ROLES.map((role) => ({ value: role, label: role === 'admin' ? 'Admin' : 'User' }))

export default function UserForm({ submitting, onSubmit, onCancel }) {
  const [values, setValues] = useState(emptyUser)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!values.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!values.email.trim()) newErrors.email = 'Email is required'
    else if (!EMAIL_REGEX.test(values.email.trim())) newErrors.email = 'Enter a valid email'
    if (!values.password) newErrors.password = 'Password is required'
    else if (values.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
      role: values.role,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-[18px] min-[601px]:grid-cols-2">
        <div className="col-span-full">
          <FormField label="Full Name" name="fullName" value={values.fullName} onChange={handleChange} error={errors.fullName} required autoFocus />
        </div>
        <FormField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} required />
        <FormField label="Password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={handleChange} error={errors.password} required />
        <div className="col-span-full">
          <FormSelect label="Role" name="role" value={values.role} onChange={handleChange} options={roleOptions} />
        </div>
      </div>

      <FormActions submitting={submitting} onCancel={onCancel} submitLabel="Create" />
    </form>
  )
}
