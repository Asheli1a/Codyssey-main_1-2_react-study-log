import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useLog } from '../hooks/useLog.js'
import { useAuth } from '../context/authContext.js'
import { useToast } from '../context/toastContext.js'
import { deleteLog } from '../lib/logsApi.js'
import Button from '../components/ui/Button.jsx'
import Loading from '../components/ui/Loading.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function LogDetailPage() {
  // 주소 /logs/:id 의 :id 값을 읽는다. 값은 항상 문자열이다.
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { user } = useAuth()
  const { status, data: log, error, refetch } = useLog(id)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  async function handleDelete() {
    if (!window.confirm('이 기록을 삭제할까요? 삭제하면 되돌릴 수 없습니다.')) return
    setIsDeleting(true)
    setDeleteError('')
    try {
      await deleteLog(id)
      showToast('학습 기록을 삭제했습니다.')
      navigate('/logs', { replace: true })
    } catch (err) {
      setDeleteError(err?.message || '삭제에 실패했습니다.')
      setIsDeleting(false)
    }
  }

  if (status === 'loading') return <Loading message="기록을 불러오는 중입니다." />
  if (status === 'error') return <ErrorState detail={error?.message} onRetry={refetch} />
  if (!log) {
    return (
      <EmptyState message={`${id}번 기록을 찾을 수 없습니다.`}>
        <Link to="/logs">목록으로</Link>
      </EmptyState>
    )
  }

  const isOwner = Boolean(user) && log.user_id === user.id

  return (
    <article className="log-detail">
      <h1>{log.title}</h1>
      <p className="meta">
        <span className="badge">{log.category}</span> {log.study_minutes}분 · {log.studied_on}
      </p>
      <p className="log-detail-content">{log.content}</p>
      {deleteError && (
        <p className="form-error" role="alert">
          {deleteError}
        </p>
      )}
      {!isOwner && <p className="meta">수정과 삭제는 작성자만 할 수 있습니다.</p>}
      <div className="actions">
        {isOwner && (
          <>
            <Link to={`/logs/${log.id}/edit`} className="btn btn-secondary">
              수정
            </Link>
            <Button variant="danger" onClick={handleDelete} loading={isDeleting} loadingText="삭제 중...">
              삭제
            </Button>
          </>
        )}
        <Link to="/logs">목록으로</Link>
      </div>
    </article>
  )
}
