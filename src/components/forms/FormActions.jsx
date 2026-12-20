import { CircularProgress } from '@mui/material'
import AppButton from '../common/AppButton'

// Save + Cancel buttons shared by every form
export default function FormActions({ submitting, onCancel, submitLabel = 'Save' }) {
  return (
    <div className="mt-6 flex justify-end gap-3">
      <AppButton color="inherit" onClick={onCancel} disabled={submitting}>
        Cancel
      </AppButton>
      <AppButton type="submit" variant="contained" disabled={submitting} sx={{ minWidth: 90 }}>
        {submitting ? <CircularProgress size={22} color="inherit" /> : submitLabel}
      </AppButton>
    </div>
  )
}
