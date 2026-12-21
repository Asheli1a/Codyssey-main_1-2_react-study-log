// children에는 '새 기록 쓰기' 같은 다음 행동 링크를 넣는다.
export default function EmptyState({ message = '표시할 데이터가 없습니다.', children }) {
  return (
    <div className="state state-empty">
      <p>{message}</p>
      {children}
    </div>
  )
}
