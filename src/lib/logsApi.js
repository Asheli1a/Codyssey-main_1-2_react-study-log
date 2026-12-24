import { supabase, supabaseConfigError } from './supabase.js'

// Supabase의 study_logs 테이블에 대한 CRUD.
// 페이지와 훅은 이 파일의 함수만 부르므로, 저장소가 바뀌어도 함수 이름과 반환 형태만 지키면 된다.
const TABLE = 'study_logs'
const COLUMNS = 'id, user_id, title, content, category, study_minutes, studied_on, created_at, updated_at'

function db() {
  if (!supabase) throw new Error(supabaseConfigError)
  return supabase
}

// Supabase는 실패해도 예외를 던지지 않고 { error }를 돌려주므로, 여기서 예외로 바꿔 화면의 실패 처리로 넘긴다.
function unwrap({ data, error }) {
  if (error) throw new Error(error.message)
  return data
}

// 주소의 :id는 문자열이다. 숫자가 아니면 조회하지 않고 '없는 기록'으로 처리한다.
function toId(id) {
  return /^\d+$/.test(String(id)) ? Number(id) : null
}

export async function fetchLogs({ category = '' } = {}) {
  let query = db()
    .from(TABLE)
    .select(COLUMNS)
    .order('studied_on', { ascending: false })
    .order('id', { ascending: false })
  if (category) query = query.eq('category', category)
  return unwrap(await query)
}

// 없는 id는 오류가 아니라 null을 돌려준다. (maybeSingle)
export async function fetchLog(id) {
  const logId = toId(id)
  if (logId === null) return null
  return unwrap(await db().from(TABLE).select(COLUMNS).eq('id', logId).maybeSingle())
}

// 작성자(user_id)는 보내지 않는다. 데이터베이스가 로그인 정보(auth.uid())로 채운다.
export async function createLog(payload) {
  return unwrap(await db().from(TABLE).insert(payload).select(COLUMNS).single())
}

export async function updateLog(id, payload) {
  const changes = { ...payload, updated_at: new Date().toISOString() }
  const data = unwrap(
    await db().from(TABLE).update(changes).eq('id', toId(id)).select(COLUMNS).maybeSingle(),
  )
  // RLS 정책이 막으면 오류 없이 0건이 바뀌므로, 결과가 비었는지도 확인한다.
  if (!data) throw new Error('수정된 기록이 없습니다. 이미 삭제됐거나 수정 권한이 없습니다.')
  return data
}

export async function deleteLog(id) {
  const data = unwrap(await db().from(TABLE).delete().eq('id', toId(id)).select('id'))
  if (data.length === 0) throw new Error('삭제된 기록이 없습니다. 이미 삭제됐거나 삭제 권한이 없습니다.')
}
