import { useCallback, useEffect, useState } from 'react'
import { ToastContext } from './toastContext.js'
import Toast from '../components/ui/Toast.jsx'

const DURATION_MS = 5000

// 알림 state를 라우트보다 위에 둔다. 저장 직후 페이지가 바뀌어 폼이 사라져도 알림은 남는다.
// 알림은 한 번에 하나만 보여주고, 새 알림이 오면 이전 알림을 바꾼다.
export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message) => {
    // 같은 문장을 연달아 띄워도 새 객체가 되므로 아래 effect가 다시 실행되어 시간이 새로 시작된다.
    setToast({ message })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), DURATION_MS)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={showToast}>
      {children}
      <Toast message={toast?.message ?? ''} onClose={() => setToast(null)} />
    </ToastContext>
  )
}
