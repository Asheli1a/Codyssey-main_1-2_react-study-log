import { Link } from 'react-router'
import { MOCK_LOGS } from '../lib/mockLogs.js'

export default function HomePage() {
  const totalMinutes = MOCK_LOGS.reduce((sum, log) => sum + log.study_minutes, 0)
  const recentLogs = MOCK_LOGS.slice(0, 3)

  return (
    <section>
      <h1>학습 기록</h1>
      <p>
        지금까지 {MOCK_LOGS.length}건, 총 {totalMinutes}분을 기록했습니다.
      </p>
      <h2>최근 기록</h2>
      <ul>
        {recentLogs.map((log) => (
          <li key={log.id}>
            <Link to={`/logs/${log.id}`}>{log.title}</Link>
          </li>
        ))}
      </ul>
      <p>
        <Link to="/logs">전체 기록 보기</Link>
      </p>
    </section>
  )
}
