import { createContext, useContext } from 'react'

export const ToastContext = createContext(null)

// 알림을 띄우는 쪽이 쓰는 훅. showToast('문장')만 알면 되고, 어디에 어떻게 보이는지는 몰라도 된다.
export function useToast() {
  const showToast = useContext(ToastContext)
  if (!showToast) throw new Error('useToast는 ToastProvider 안에서만 쓸 수 있습니다.')
  return showToast
}
