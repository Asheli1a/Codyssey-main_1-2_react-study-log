import { Link, useSearchParams } from 'react-router'
import { useLogs } from '../hooks/useLogs.js'
import CategoryFilter from '../components/logs/CategoryFilter.jsx'
import LogList from '../components/logs/LogList.jsx'
import Loading from '../components/ui/Loading.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function LogListPage() {
  // 필터 값은 주소(?category=)에 둔다. 새로고침하거나 주소를 공유해도 같은 목록이 보인다.
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') ?? ''
  const { status, data, error, refetch } = useLogs(category)

  function handleCategoryChange(next) {
    setSearchParams(next ? { category: next } : {})
  }

  return (
    <section>
      <div className="page-head">
        <h1>학습 기록 목록</h1>
        <Link to="/logs/new" className="btn btn-primary">
          새 기록
        </Link>
      </div>
      <CategoryFilter value={category} onChange={handleCategoryChange} />
      <ListBody status={status} logs={data} error={error} onRetry={refetch} category={category} />
    </section>
  )
}

function ListBody({ status, logs, error, onRetry, category }) {
  if (status === 'loading') return <Loading message="기록을 불러오는 중입니다." />
  if (status === 'error') return <ErrorState detail={error?.message} onRetry={onRetry} />
  if (logs.length === 0) {
    const message = category ? `'${category}' 분류의 기록이 없습니다.` : '표시할 데이터가 없습니다.'
    return (
      <EmptyState message={message}>
        <Link to="/logs/new">첫 기록 쓰기</Link>
      </EmptyState>
    )
  }
  return (
    <>
      <p className="meta" aria-live="polite">
        {logs.length}건
      </p>
      <LogList logs={logs} />
    </>
  )
}
