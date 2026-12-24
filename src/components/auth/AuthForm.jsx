import { useRef, useState } from 'react'
import Button from '../ui/Button.jsx'
import TextInput from '../ui/TextInput.jsx'
import { PASSWORD_MIN_LENGTH, validateAuth } from '../../lib/validateAuth.js'

// 로그인과 가입이 함께 쓰는 폼. 어떤 요청을 보낼지는 부모가 onSubmit으로 정한다.
export default function AuthForm({ isSignUp = false, onSubmit }) {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)
  const label = isSignUp ? '가입' : '로그인'

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateAuth(values, isSignUp)
    setErrors(nextErrors)
    const firstInvalid = ['email', 'password'].find((name) => nextErrors[name])
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit({ email: values.email.trim(), password: values.password })
    } catch (error) {
      setSubmitError(error?.message || '요청에 실패했습니다. 다시 시도하세요.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form ref={formRef} className="log-form auth-form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <p className="form-error" role="alert">
          {label}하지 못했습니다: {submitError}
        </p>
      )}
      <TextInput
        id="auth-email"
        name="email"
        type="email"
        label="이메일"
        required
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <TextInput
        id="auth-password"
        name="password"
        type="password"
        label="비밀번호"
        required
        autoComplete={isSignUp ? 'new-password' : 'current-password'}
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        hint={isSignUp ? `${PASSWORD_MIN_LENGTH}자 이상` : ''}
      />
      <div className="actions">
        <Button type="submit" loading={isSubmitting} loadingText={`${label} 중...`}>
          {label}
        </Button>
      </div>
    </form>
  )
}
