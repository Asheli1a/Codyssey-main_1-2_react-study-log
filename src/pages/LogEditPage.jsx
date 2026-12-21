import { Link, useParams } from 'react-router'

export default function LogEditPage() {
  const { id } = useParams()

  return (
    <section>
      <h1>{id}번 기록 수정</h1>
      <p>수정 폼은 등록과 같은 LogForm에 기존 값을 넣어 재사용한다.</p>
      <Link to={`/logs/${id}`}>상세로 돌아가기</Link>
    </section>
  )
}
