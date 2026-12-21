import { Link, useParams } from 'react-router'
import { findMockLog } from '../lib/mockLogs.js'

export default function LogDetailPage() {
  // 주소 /logs/:id 의 :id 값을 읽는다. 값은 항상 문자열이다.
  const { id } = useParams()
  const log = findMockLog(id)

  if (!log) {
    return (
      <section>
        <h1>기록을 찾을 수 없습니다</h1>
        <p>{id}번 기록이 없습니다.</p>
        <Link to="/logs">목록으로</Link>
      </section>
    )
  }

  return (
    <article>
      <h1>{log.title}</h1>
      <p className="meta">
        {log.category} · {log.study_minutes}분 · {log.studied_on}
      </p>
      <p>{log.content}</p>
      <div className="actions">
        <Link to={`/logs/${log.id}/edit`} className="button">
          수정
        </Link>
        <Link to="/logs">목록으로</Link>
      </div>
    </article>
  )
}
