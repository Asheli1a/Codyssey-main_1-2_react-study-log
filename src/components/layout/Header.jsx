import { Link, NavLink } from 'react-router'
import UserMenu from './UserMenu.jsx'

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/logs', label: '학습 기록', end: true },
  { to: '/logs/new', label: '새 기록', end: false },
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          학습 기록
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                {/* NavLink는 현재 주소와 일치하면 active 클래스와 aria-current="page"를 붙인다. */}
                <NavLink to={item.to} end={item.end} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <UserMenu />
      </div>
    </header>
  )
}
