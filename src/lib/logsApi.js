import { MOCK_LOGS } from './mockLogs.js'

// 임시 API: 메모리 배열을 저장소처럼 쓰고, 네트워크 지연을 흉내 내려고 응답을 늦춘다.
// Supabase를 연동할 때는 함수 이름과 반환 형태를 유지한 채 본문만 바꾼다.
// 메모리 저장소라서 브라우저를 새로고침하면 처음 데이터로 돌아간다.
const DELAY_MS = 400

let store = MOCK_LOGS.map((log) => ({ ...log }))
let nextId = Math.max(...store.map((log) => log.id)) + 1

function wait() {
  return new Promise((resolve) => setTimeout(resolve, DELAY_MS))
}

function byNewest(a, b) {
  return b.studied_on.localeCompare(a.studied_on) || b.id - a.id
}

export async function fetchLogs({ category = '' } = {}) {
  await wait()
  const list = category ? store.filter((log) => log.category === category) : store
  return [...list].sort(byNewest)
}

// 없는 id는 오류가 아니라 null을 돌려준다. (Supabase의 maybeSingle과 같은 약속)
export async function fetchLog(id) {
  await wait()
  const log = store.find((item) => String(item.id) === String(id))
  return log ? { ...log } : null
}

export async function createLog(payload) {
  await wait()
  const log = { ...payload, id: nextId }
  nextId += 1
  store = [...store, log]
  return { ...log }
}

export async function updateLog(id, payload) {
  await wait()
  const target = store.find((item) => String(item.id) === String(id))
  if (!target) {
    throw new Error('수정할 기록을 찾을 수 없습니다.')
  }
  const updated = { ...target, ...payload }
  store = store.map((item) => (item.id === target.id ? updated : item))
  return { ...updated }
}

export async function deleteLog(id) {
  await wait()
  store = store.filter((item) => String(item.id) !== String(id))
}
