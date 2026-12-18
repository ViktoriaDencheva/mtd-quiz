import { Alert, Button, CircularProgress, Link, Stack, Typography } from '@mui/material'
import { useRef, useState, type FormEvent } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { ApiError, registerUser, type FieldErrors, type RegisterData } from '../api/auth.ts'
import AuthLayout from '../components/AuthLayout.tsx'
import FormField from '../components/FormField.tsx'
import { validateEmail, validateNewPassword, validateUsername } from '../utils/validation.ts'

type Field = keyof RegisterData

const validators: Record<Field, (value: string) => string | undefined> = {
  username: validateUsername,
  email: validateEmail,
  password: validateNewPassword,
}

const FIELDS: Field[] = ['username', 'email', 'password']

export default function RegisterPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<RegisterData>({ username: '', email: '', password: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const inputRefs = {
    username: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    password: useRef<HTMLInputElement>(null),
  }

  function handleChange(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    // Once a field shows an error, re-check it while typing so the error goes away as soon as it's fixed
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validators[field](value) }))
    }
  }

  // Check a field when the user leaves it, not on every key press
  function handleBlur(field: Field) {
    if (values[field] === '') return
    setErrors((current) => ({ ...current, [field]: validators[field](values[field]) }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const newErrors: FieldErrors = {}
    for (const field of FIELDS) {
      newErrors[field] = validators[field](values[field])
    }
    setErrors(newErrors)

    const firstInvalid = FIELDS.find((field) => newErrors[field])
    if (firstInvalid) {
      inputRefs[firstInvalid].current?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      await registerUser(values)
      // Saving the logged-in user comes in the next step (UserContext)
      navigate('/avatar')
    } catch (error) {
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length > 0) {
        setErrors(error.fieldErrors)
        const field = FIELDS.find((name) => error.fieldErrors[name])
        if (field) inputRefs[field].current?.focus()
      } else {
        setFormError(error instanceof ApiError ? error.message : 'Something went wrong. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account."
      subtitle="Your username is shown on the leaderboard."
      panelColor="secondary.main"
    >
      <Stack component="form" spacing={2.5} noValidate onSubmit={handleSubmit}>
        {formError && (
          <Alert severity="error" variant="outlined" sx={{ bgcolor: '#ffe4e0' }}>
            {formError}
          </Alert>
        )}

        <FormField
          id="username"
          label="Username"
          value={values.username}
          onChange={(value) => handleChange('username', value)}
          onBlur={() => handleBlur('username')}
          error={errors.username}
          hint="3–20 characters, letters and numbers"
          autoComplete="username"
          placeholder="e.g. viki_d"
          inputRef={inputRefs.username}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={(value) => handleChange('email', value)}
          onBlur={() => handleBlur('email')}
          error={errors.email}
          autoComplete="email"
          placeholder="you@fh-ooe.at"
          inputRef={inputRefs.email}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          value={values.password}
          onChange={(value) => handleChange('password', value)}
          onBlur={() => handleBlur('password')}
          error={errors.password}
          hint="At least 8 characters"
          autoComplete="new-password"
          placeholder="Choose a password"
          inputRef={inputRefs.password}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </Button>

        <Typography sx={{ color: 'text.secondary', textAlign: 'center' }}>
          Already registered?{' '}
          <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 700 }}>
            Log in
          </Link>
        </Typography>
      </Stack>
    </AuthLayout>
  )
}