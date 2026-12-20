import { MenuItem, TextField } from '@mui/material'

// options: [{ value, label }]. allowEmpty adds a "None" choice for optional fields.
export default function FormSelect({
  label,
  name,
  value,
  onChange,
  options,
  error,
  allowEmpty = false,
  emptyLabel = 'None',
  ...rest
}) {
  return (
    <TextField
      select
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error}
      fullWidth
      size="small"
      {...rest}
      SelectProps={{
        MenuProps: {
          sx: {
            zIndex: 100,
          },
          PaperProps: {
            sx: {
              zIndex: 100,
              maxHeight: 250,
            },
          },
        },
      }}
    >
      {allowEmpty && (
        <MenuItem value="">
          <em>{emptyLabel}</em>
        </MenuItem>
      )}
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  )
}
