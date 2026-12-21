import LogCard from './LogCard.jsx'

export default function LogList({ logs, headingLevel = 2 }) {
  return (
    <ul className="log-list">
      {logs.map((log) => (
        <li key={log.id}>
          <LogCard log={log} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
