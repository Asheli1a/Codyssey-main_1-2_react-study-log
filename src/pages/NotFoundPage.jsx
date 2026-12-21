import { Link, useLocation } from 'react-router'

export default function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <section>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>
        <code>{pathname}</code> 주소에 해당하는 페이지가 없습니다.
      </p>
      <Link to="/">홈으로</Link>
    </section>
  )
}
