import { Link } from 'react-router'

const EXCERPT_LENGTH = 80

function excerpt(text) {
  return text.length > EXCERPT_LENGTH ? `${text.slice(0, EXCERPT_LENGTH)}...` : text
}

// headingLevel: 목록 페이지에서는 2(h2), 홈의 '최근 기록' 아래에서는 3(h3)으로 문서 구조를 맞춘다.
export default function LogCard({ log, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  return (
    <article className="log-card">
      <Heading className="log-card-title">
        <Link to={`/logs/${log.id}`}>{log.title}</Link>
      </Heading>
      <p className="meta">
        <span className="badge">{log.category}</span> {log.study_minutes}분 · {log.studied_on}
      </p>
      <p className="log-card-excerpt">{excerpt(log.content)}</p>
    </article>
  )
}
