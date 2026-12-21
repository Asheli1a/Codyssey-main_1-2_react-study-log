// 입력 칸 공통 틀: 라벨, 필수 표시, 필드 아래 오류 문장을 맡는다.
export default function Field({ id, label, required = false, error = '', hint = '', children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span className="required"> (필수)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

