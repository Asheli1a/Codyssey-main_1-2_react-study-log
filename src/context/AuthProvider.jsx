import { useEffect, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'
import { subscribeToUser } from '../lib/authApi.js'

// 로그인 사용자는 헤더, 보호 라우트, 상세 화면이 함께 쓰므로 전역 상태로 둔다.
export default function AuthProvider({ children }) {
  // 처음에는 로그인 여부를 아직 모른다. null(로그아웃)과 구분하려고 undefined로 둔다.
  const [user, setUser] = useState(undefined)

  useEffect(() => subscribeToUser(setUser), [])

  // 토큰이 갱신되면 내용이 같아도 새 user 객체가 온다. id와 email이 그대로면 Context 값도 유지한다.
  const status = user === undefined ? 'loading' : 'ready'
  const id = user?.id
  const email = user?.email
  const value = useMemo(() => ({ status, user: id ? { id, email } : null }), [status, id, email])

  return <AuthContext value={value}>{children}</AuthContext>
}
