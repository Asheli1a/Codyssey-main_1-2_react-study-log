// role="status" 영역은 알림이 없을 때도 남겨 둔다. 그래야 문장이 들어올 때 화면 낭독기가 변화를 알아챈다.
// 초점은 옮기지 않아서 이용자가 하던 동작을 방해하지 않는다.
export default function Toast({ message, onClose }) {
  return (
    <div className="toast-region">
      <div role="status">{message && <p className="toast">{message}</p>}</div>
      {message && (
        <button type="button" className="toast-close" aria-label="알림 닫기" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}
