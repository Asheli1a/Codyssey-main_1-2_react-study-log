import { Link } from 'react-router'
import { MOCK_LOGS } from '../lib/mockLogs.js'

export default function LogListPage() {
  return (
    <section>
      <div className="page-head">
        <h1>학습 기록 목록</h1>
        <Link to="/logs/new" className="button">
          새 기록
        </Link>
      </div>
      <ul className="log-list">
        {MOCK_LOGS.map((log) => (
          <li key={log.id} className="log-item">
            <Link to={`/logs/${log.id}`}>{log.title}</Link>
            <span className="meta">
              {log.category} · {log.study_minutes}분 · {log.studied_on}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
