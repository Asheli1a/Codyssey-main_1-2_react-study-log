import { Link } from 'react-router'

export default function LogCreatePage() {
  return (
    <section>
      <h1>새 학습 기록</h1>
      <p>등록 폼은 LogForm 컴포넌트를 만든 뒤 이 자리에 넣는다.</p>
      <Link to="/logs">목록으로</Link>
    </section>
  )
}
