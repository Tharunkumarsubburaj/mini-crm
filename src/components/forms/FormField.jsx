import { TextField } from '@mui/material'

// Text input with the error message shown underneath
export default function FormField({ label, name, value, onChange, error, type = 'text', ...rest }) {
  return (
    <TextField
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      type={type}
      error={Boolean(error)}
      helperText={error}
      fullWidth
      size="small"
      // date inputs need the label lifted so it does not sit on top of the placeholder
      slotProps={type === 'date' ? { inputLabel: { shrink: true } } : undefined}
      {...rest}
    />
  )
}
