import { Link, useNavigate, useParams } from 'react-router'
import { useLog } from '../hooks/useLog.js'
import { useAuth } from '../context/authContext.js'
import { useToast } from '../context/toastContext.js'
import { updateLog } from '../lib/logsApi.js'
import { toFormValues } from '../lib/validateLog.js'
import LogForm from '../components/logs/LogForm.jsx'
import Loading from '../components/ui/Loading.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function LogEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { user } = useAuth()
  const { status, data: log, error, refetch } = useLog(id)

  async function handleSubmit(payload) {
    await updateLog(id, payload)
    showToast('수정한 내용을 저장했습니다.')
    navigate(`/logs/${id}`)
  }

  if (status === 'loading') return <Loading message="기록을 불러오는 중입니다." />
  if (status === 'error') return <ErrorState detail={error?.message} onRetry={refetch} />
  if (!log) {
    return (
      <EmptyState message={`${id}번 기록을 찾을 수 없어 수정할 수 없습니다.`}>
        <Link to="/logs">목록으로</Link>
      </EmptyState>
    )
  }

  if (log.user_id !== user.id) {
    return (
      <EmptyState message="작성자만 수정할 수 있는 기록입니다.">
        <Link to={`/logs/${id}`}>상세로 돌아가기</Link>
      </EmptyState>
    )
  }

  // 데이터가 도착한 뒤에만 폼을 그린다. key로 기록이 바뀌면 폼 state를 새로 만든다.
  return (
    <section>
      <h1>기록 수정</h1>
      <LogForm
        key={log.id}
        initialValues={toFormValues(log)}
        onSubmit={handleSubmit}
        submitLabel="수정 저장"
        onCancel={() => navigate(`/logs/${id}`)}
      />
    </section>
  )
}
