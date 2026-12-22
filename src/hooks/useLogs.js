import { useCallback, useEffect, useState } from 'react'
import { fetchLogs } from '../lib/logsApi.js'

// 목록 조회 흐름을 페이지에서 분리한 커스텀 훅.
// status: 'loading' | 'success' | 'error'. 빈 상태는 success이면서 data가 빈 배열인 경우로 판단한다.
export function useLogs(category = '') {
  const [reloadKey, setReloadKey] = useState(0)
  const [result, setResult] = useState({ key: null, data: [], error: null })

  // 요청마다 고유한 키를 만든다. 마지막으로 받은 응답의 키가 현재 키와 다르면 아직 불러오는 중이다.
  // 로딩 여부를 state로 따로 두지 않고 이렇게 계산하면, effect 안에서 setState를 바로 호출하지 않아도 된다.
  const requestKey = `${category}#${reloadKey}`

  useEffect(() => {
    // 필터가 빠르게 바뀌면 이전 요청의 늦은 응답이 저장되어 화면이 로딩 상태에서 멈출 수 있어, 정리 함수에서 무시 표시를 한다.
    let ignore = false

    fetchLogs({ category })
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, data, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ key: requestKey, data: [], error })
      })

    return () => {
      ignore = true
    }
  }, [category, requestKey])

  const refetch = useCallback(() => setReloadKey((key) => key + 1), [])

  const isCurrent = result.key === requestKey
  const status = !isCurrent ? 'loading' : result.error ? 'error' : 'success'

  return { status, data: isCurrent ? result.data : [], error: result.error, refetch }
}
