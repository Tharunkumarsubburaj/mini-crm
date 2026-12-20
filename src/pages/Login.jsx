import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Alert, CircularProgress, IconButton, InputAdornment, TextField } from '@mui/material'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import AppButton from '../components/common/AppButton'
import BrandLogo from '../components/common/BrandLogo'
import { cardClass } from '../components/common/Card'
import useAuth from '../hooks/useAuth'
import getErrorMessage from '../utils/getErrorMessage'
import { EMAIL_REGEX } from '../utils/constants'
import cn from '../utils/cn'

export default function Login() {
  const { user, loading, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Go back to the page the user tried to open, or the dashboard
  const redirectTo = location.state?.from?.pathname || '/'

  if (!loading && user) {
    return <Navigate to={redirectTo} replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setApiError('')
  }

  const validate = () => {
    const newErrors = {}
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!EMAIL_REGEX.test(form.email.trim())) newErrors.email = 'Enter a valid email'
    if (!form.password) newErrors.password = 'Password is required'
    return newErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      await login(form.email.trim(), form.password)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setApiError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-background p-5">
      <motion.div
        className={cn(cardClass, 'w-full max-w-[400px] p-8')}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="mb-6 flex flex-col items-center gap-2.5">
          <BrandLogo />
          <h1 className="m-0 text-[1.4rem] font-bold">Mini CRM</h1>
          <p className="m-0 text-[0.9rem] text-muted">Sign in to your account</p>
        </div>

        <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit} noValidate>
          {apiError && <Alert severity="error">{apiError}</Alert>}

          <TextField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email}
            fullWidth
            autoFocus
          />

          <TextField
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={Boolean(errors.password)}
            helperText={errors.password}
            fullWidth
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((show) => !show)}
                      edge="end"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <AppButton type="submit" variant="contained" size="large" disabled={submitting} fullWidth>
            {submitting ? <CircularProgress size={24} color="inherit" /> : 'Login'}
          </AppButton>
        </form>
      </motion.div>
    </div>
  )
}
