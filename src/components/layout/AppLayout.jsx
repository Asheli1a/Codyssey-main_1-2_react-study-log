import { Outlet } from 'react-router'
import Header from './Header.jsx'

// 공통 레이아웃: 헤더는 고정하고, 주소에 맞는 페이지만 <Outlet> 자리에서 바뀐다.
export default function AppLayout() {
  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main" className="container">
        <Outlet />
      </main>
    </>
  )
}
