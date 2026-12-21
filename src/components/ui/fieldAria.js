// 입력 요소에 붙일 접근성 속성: 오류가 있으면 화면 낭독기가 오류 문장을, 없으면 도움말을 함께 읽는다.
export function fieldAria(id, error, hint) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return { 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy }
}
