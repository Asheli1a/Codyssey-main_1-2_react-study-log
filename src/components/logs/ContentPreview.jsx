// 입력 중인 내용을 그대로 보여주는 미리보기. 입력값(state)이 바뀔 때마다 다시 그려진다.
export default function ContentPreview({ content }) {
  const length = content.trim().length

  return (
    <section className="preview" aria-label="내용 미리보기">
      <p className="preview-head">미리보기 · {length}자</p>
      {length > 0 ? (
        <p className="preview-body">{content}</p>
      ) : (
        <p className="preview-empty">내용을 입력하면 여기에 표시됩니다.</p>
      )}
    </section>
  )
}
