import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

// status: 'loading'(저장된 로그인 확인 중) | 'ready'. user: { id, email } 또는 null
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth는 AuthProvider 안에서만 쓸 수 있습니다.')
  return value
}
