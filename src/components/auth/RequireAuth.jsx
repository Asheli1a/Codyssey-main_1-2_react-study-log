import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../context/authContext.js'
import Loading from '../ui/Loading.jsx'

// 보호 라우트: 로그인하지 않았으면 로그인 화면으로 보내고, 원래 가려던 주소를 함께 넘긴다.
// 화면 안내를 위한 장치이며, 실제 쓰기 권한은 데이터베이스의 RLS 정책이 막는다.
export default function RequireAuth() {
  const { status, user } = useAuth()
  const location = useLocation()

  // 확인이 끝나기 전에 판단하면 로그인한 사람도 새로고침할 때 로그인 화면으로 튕긴다.
  if (status === 'loading') return <Loading message="로그인 상태를 확인하는 중입니다." />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
