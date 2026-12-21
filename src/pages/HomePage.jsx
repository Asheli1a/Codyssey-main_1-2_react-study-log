import { Link } from 'react-router'
import { useLogs } from '../hooks/useLogs.js'
import LogList from '../components/logs/LogList.jsx'
import Loading from '../components/ui/Loading.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

const RECENT_COUNT = 3

export default function HomePage() {
  const { status, data, error, refetch } = useLogs()

  return (
    <section>
      <h1>학습 기록</h1>
      <HomeBody status={status} logs={data} error={error} onRetry={refetch} />
    </section>
  )
}

function HomeBody({ status, logs, error, onRetry }) {
  if (status === 'loading') return <Loading message="요약을 불러오는 중입니다." />
  if (status === 'error') return <ErrorState detail={error?.message} onRetry={onRetry} />
  if (logs.length === 0) {
    return (
      <EmptyState message="아직 기록이 없습니다.">
        <Link to="/logs/new">첫 기록 쓰기</Link>
      </EmptyState>
    )
  }

  const totalMinutes = logs.reduce((sum, log) => sum + log.study_minutes, 0)
  return (
    <>
      <p>
        지금까지 {logs.length}건, 총 {totalMinutes}분을 기록했습니다.
      </p>
      <h2>최근 기록</h2>
      <LogList logs={logs.slice(0, RECENT_COUNT)} headingLevel={3} />
      <p>
        <Link to="/logs">전체 기록 보기</Link>
      </p>
    </>
  )
}
