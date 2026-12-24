import { useState } from 'react'
import { NavLink } from 'react-router'
import { useAuth } from '../../context/authContext.js'
import { useToast } from '../../context/toastContext.js'
import { signOut } from '../../lib/authApi.js'
import Button from '../ui/Button.jsx'

export default function UserMenu() {
  const { status, user } = useAuth()
  const showToast = useToast()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)
    try {
      await signOut()
      showToast('로그아웃했습니다.')
    } catch (error) {
      showToast(`로그아웃하지 못했습니다: ${error.message}`)
    } finally {
      setIsSigningOut(false)
    }
  }

  if (status === 'loading') return null
  if (!user) {
    return (
      <NavLink to="/login" className="nav-link">
        로그인
      </NavLink>
    )
  }
  return (
    <div className="user-menu">
      <span className="user-email" title={user.email}>
        {user.email}
      </span>
      <Button variant="secondary" onClick={handleSignOut} loading={isSigningOut}>
        로그아웃
      </Button>
    </div>
  )
}
