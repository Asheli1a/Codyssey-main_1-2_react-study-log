import { Routes, Route } from 'react-router'
import AppLayout from './components/layout/AppLayout.jsx'
import RequireAuth from './components/auth/RequireAuth.jsx'
import HomePage from './pages/HomePage.jsx'
import LogListPage from './pages/LogListPage.jsx'
import LogCreatePage from './pages/LogCreatePage.jsx'
import LogDetailPage from './pages/LogDetailPage.jsx'
import LogEditPage from './pages/LogEditPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 라우트 표: 모든 페이지가 AppLayout(헤더·내비게이션) 안의 <Outlet>에 그려진다.
// 조회는 누구나 할 수 있고, 등록과 수정은 RequireAuth로 감싸 로그인한 사람만 들어간다.
export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="logs" element={<LogListPage />} />
        <Route path="logs/:id" element={<LogDetailPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route path="logs/new" element={<LogCreatePage />} />
          <Route path="logs/:id/edit" element={<LogEditPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
