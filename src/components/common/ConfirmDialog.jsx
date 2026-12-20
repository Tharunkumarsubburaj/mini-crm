import { CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'
import AppButton from './AppButton'

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  loading = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Dialog open={open} onClose={loading ? undefined : onCancel} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 600 }}>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <AppButton onClick={onCancel} disabled={loading} color="inherit">
          Cancel
        </AppButton>
        <AppButton onClick={onConfirm} disabled={loading} color="error" variant="contained">
          {loading ? <CircularProgress size={20} color="inherit" /> : confirmLabel}
        </AppButton>
      </DialogActions>
    </Dialog>
  )
}
