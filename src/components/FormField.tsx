import { FormControl, FormHelperText, FormLabel, OutlinedInput } from '@mui/material'
import type { ChangeEvent, Ref } from 'react'

interface FormFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  error?: string
  hint?: string
  type?: 'text' | 'email' | 'password'
  autoComplete?: string
  placeholder?: string
  inputRef?: Ref<HTMLInputElement>
}

export default function FormField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  type = 'text',
  autoComplete,
  placeholder,
  inputRef,
}: FormFieldProps) {
  const helperText = error ?? hint
  const helperId = `${id}-helper`

  return (
    <FormControl fullWidth error={error !== undefined}>
      <FormLabel
        htmlFor={id}
        sx={{
          mb: 1,
          fontSize: '0.875rem',
          fontWeight: 600,
          color: 'text.primary',
          '&.Mui-focused, &.Mui-error': { color: 'text.primary' },
        }}
      >
        {label}
      </FormLabel>
      <OutlinedInput
        id={id}
        type={type}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputRef={inputRef}
        inputProps={{ 'aria-describedby': helperText ? helperId : undefined }}
      />
      {helperText && (
        <FormHelperText id={helperId} sx={{ mx: 0, mt: 1, fontWeight: 500 }}>
          {helperText}
        </FormHelperText>
      )}
    </FormControl>
  )
}