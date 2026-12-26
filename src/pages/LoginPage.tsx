import { Alert, Button, CircularProgress, Link, Stack, Typography } from '@mui/material'
import { useRef, useState, type FormEvent } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { ApiError, type LoginData } from '../api/auth.ts'
import AuthLayout from '../components/AuthLayout.tsx'
import FormField from '../components/FormField.tsx'
import { useUser } from '../context/useUser.ts'
import { validateEmail, validateLoginPassword } from '../utils/validation.ts'

type Field = keyof LoginData
type LoginErrors = Partial<Record<Field, string>>

const validators: Record<Field, (value: string) => string | undefined> = {
  email: validateEmail,
  password: validateLoginPassword,
}

const FIELDS: Field[] = ['email', 'password']

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useUser()
  const [values, setValues] = useState<LoginData>({ email: '', password: '' })
  const [errors, setErrors] = useState<LoginErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  // RequireAuth tells us which page the user wanted to open before logging in
  const from = (location.state as { from?: string } | null)?.from ?? '/home'

  function handleChange(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validators[field](value) }))
    }
  }

  function handleBlur(field: Field) {
    if (values[field] === '') return
    setErrors((current) => ({ ...current, [field]: validators[field](values[field]) }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const newErrors: LoginErrors = {}
    for (const field of FIELDS) {
      newErrors[field] = validators[field](values[field])
    }
    setErrors(newErrors)

    if (newErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (newErrors.password) {
      passwordRef.current?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      await login(values)
      navigate(from, { replace: true })
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setFormError(error.message)
        setErrors({ password: '' })
        passwordRef.current?.select()
      } else {
        setFormError(error instanceof ApiError ? error.message : 'Something went wrong. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Welcome back." subtitle="Log in to keep playing." panelColor="#e4d7ff">
      <Stack component="form" spacing={2.5} noValidate onSubmit={handleSubmit}>
        {formError && (
          <Alert severity="error" variant="outlined" sx={{ bgcolor: '#ffe4e0' }}>
            {formError}
          </Alert>
        )}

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
          inputRef={emailRef}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          value={values.password}
          onChange={(value) => handleChange('password', value)}
          onBlur={() => handleBlur('password')}
          error={errors.password}
          autoComplete="current-password"
          placeholder="Your password"
          inputRef={passwordRef}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
        >
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </Button>

        <Typography sx={{ color: 'text.secondary', textAlign: 'center' }}>
          No account yet?{' '}
          <Link component={RouterLink} to="/register" underline="hover" sx={{ fontWeight: 700 }}>
            Create one
          </Link>
        </Typography>
      </Stack>
    </AuthLayout>
  )
}