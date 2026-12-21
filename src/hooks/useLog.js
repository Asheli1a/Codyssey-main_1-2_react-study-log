import { useCallback, useEffect, useState } from 'react'
import { fetchLog } from '../lib/logsApi.js'

// 상세 조회 훅. 라우트 파라미터 id가 바뀌면 의존성 배열에 따라 다시 요청한다.
// 없는 id는 status 'success', data null로 돌려주고 화면에서 빈 상태로 처리한다.
export function useLog(id) {
  const [reloadKey, setReloadKey] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const requestKey = `${id}#${reloadKey}`

  useEffect(() => {
    let ignore = false

    fetchLog(id)
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, data, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ key: requestKey, data: null, error })
      })

    return () => {
      ignore = true
    }
  }, [id, requestKey])

  const refetch = useCallback(() => setReloadKey((key) => key + 1), [])

  const isCurrent = result.key === requestKey
  const status = !isCurrent ? 'loading' : result.error ? 'error' : 'success'

  return { status, data: isCurrent ? result.data : null, error: result.error, refetch }
}
