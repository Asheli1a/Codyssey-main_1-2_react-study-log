import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import AuthForm from '../components/auth/AuthForm.jsx'
import Button from '../components/ui/Button.jsx'
import Loading from '../components/ui/Loading.jsx'
import { useAuth } from '../context/authContext.js'
import { useToast } from '../context/toastContext.js'
import { signIn, signUp } from '../lib/authApi.js'

export default function LoginPage() {
  const { status, user } = useAuth()
  const showToast = useToast()
  const location = useLocation()
  const [isSignUp, setIsSignUp] = useState(false)
  const [notice, setNotice] = useState('')

  async function handleSubmit(credentials) {
    setNotice('')
    if (!isSignUp) {
      await signIn(credentials)
      showToast('로그인했습니다.')
      return
    }
    const { isSignedIn } = await signUp(credentials)
    if (isSignedIn) showToast('가입하고 로그인했습니다.')
    else setNotice('확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인하세요.')
  }

  if (status === 'loading') return <Loading message="로그인 상태를 확인하는 중입니다." />
  // 로그인에 성공하면 user가 바뀌고, 이 줄이 원래 가려던 주소로 보낸다.
  if (user) return <Navigate to={location.state?.from ?? '/logs'} replace />

  return (
    <section>
      <h1>{isSignUp ? '가입' : '로그인'}</h1>
      <p>기록을 쓰고, 직접 쓴 기록을 수정하거나 삭제하려면 로그인이 필요합니다.</p>
      <p role="status">{notice}</p>
      {/* key가 바뀌면 폼 state를 새로 만들어 이전 화면의 오류가 남지 않는다. */}
      <AuthForm key={isSignUp ? 'signup' : 'login'} isSignUp={isSignUp} onSubmit={handleSubmit} />
      <p className="auth-switch">
        {isSignUp ? '이미 계정이 있나요?' : '계정이 없나요?'}{' '}
        <Button variant="secondary" onClick={() => setIsSignUp((prev) => !prev)}>
          {isSignUp ? '로그인으로' : '가입으로'}
        </Button>
      </p>
    </section>
  )
}
