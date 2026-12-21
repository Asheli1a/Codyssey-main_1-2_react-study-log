import { Routes, Route } from 'react-router'
import AppLayout from './components/layout/AppLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import LogListPage from './pages/LogListPage.jsx'
import LogCreatePage from './pages/LogCreatePage.jsx'
import LogDetailPage from './pages/LogDetailPage.jsx'
import LogEditPage from './pages/LogEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 라우트 표: 모든 페이지가 AppLayout(헤더·내비게이션) 안의 <Outlet>에 그려진다.
export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="logs" element={<LogListPage />} />
        <Route path="logs/new" element={<LogCreatePage />} />
        <Route path="logs/:id" element={<LogDetailPage />} />
        <Route path="logs/:id/edit" element={<LogEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
