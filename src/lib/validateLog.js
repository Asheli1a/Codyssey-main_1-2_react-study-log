import { CATEGORIES, TITLE_MAX_LENGTH } from './constants.js'

// 사용자의 현재 시간대 기준 오늘 날짜(YYYY-MM-DD)
function today() {
  return new Date().toLocaleDateString('sv-SE')
}

export function createEmptyLog() {
  return { title: '', content: '', category: '기타', study_minutes: '', studied_on: today() }
}

// 저장된 기록을 폼 입력값으로 바꾼다. 입력 칸은 문자열로 다루므로 숫자도 문자열로 바꾼다.
export function toFormValues(log) {
  return {
    title: log.title,
    content: log.content,
    category: log.category,
    study_minutes: String(log.study_minutes),
    studied_on: log.studied_on,
  }
}

function validateTitle(title) {
  const trimmed = title.trim()
  if (!trimmed) return '제목을 입력하세요.'
  if (trimmed.length > TITLE_MAX_LENGTH) return `제목은 ${TITLE_MAX_LENGTH}자 이하로 입력하세요.`
  return ''
}

function validateMinutes(value) {
  const minutes = Number(value)
  const isValid = value !== '' && Number.isInteger(minutes) && minutes >= 0
  return isValid ? '' : '학습 시간은 0 이상의 정수(분)로 입력하세요.'
}

// 필드 이름을 키로, 오류 문장을 값으로 하는 객체를 돌려준다. 빈 객체면 통과다.
export function validateLog(values) {
  const errors = {
    title: validateTitle(values.title),
    category: CATEGORIES.includes(values.category) ? '' : '분류를 선택하세요.',
    study_minutes: validateMinutes(values.study_minutes),
    studied_on: values.studied_on ? '' : '학습한 날짜를 선택하세요.',
    content: values.content.trim() ? '' : '내용을 입력하세요.',
  }
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}

export function toPayload(values) {
  return {
    title: values.title.trim(),
    content: values.content.trim(),
    category: values.category,
    study_minutes: Number(values.study_minutes),
    studied_on: values.studied_on,
  }
}
