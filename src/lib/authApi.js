import { supabase, supabaseConfigError } from './supabase.js'

// 자주 만나는 실패는 이용자가 다음에 할 일을 알 수 있는 한국어 문장으로 바꾼다. 나머지는 원문을 보여준다.
const MESSAGES = {
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않습니다.',
  email_not_confirmed: '이메일 확인이 끝나지 않았습니다. 받은 메일의 링크를 먼저 누르세요.',
  user_already_exists: '이미 가입한 이메일입니다. 로그인하세요.',
  email_exists: '이미 가입한 이메일입니다. 로그인하세요.',
  weak_password: '비밀번호가 너무 약합니다. 더 길게 입력하세요.',
  signup_disabled: '지금은 새로 가입할 수 없습니다.',
  over_email_send_rate_limit: '확인 메일을 너무 많이 보냈습니다. 나중에 다시 시도하세요.',
  over_request_rate_limit: '요청이 너무 많습니다. 잠시 뒤 다시 시도하세요.',
}

function auth() {
  if (!supabase) throw new Error(supabaseConfigError)
  return supabase.auth
}

function unwrap({ data, error }) {
  if (error) throw new Error(MESSAGES[error.code] ?? error.message)
  return data
}

export async function signIn({ email, password }) {
  return unwrap(await auth().signInWithPassword({ email, password }))
}

// 이메일 확인을 요구하는 설정이면 가입해도 session이 null이다. 바로 로그인됐는지를 돌려준다.
export async function signUp({ email, password }) {
  const data = unwrap(await auth().signUp({ email, password }))
  return { isSignedIn: Boolean(data.session) }
}

// 이 브라우저의 세션만 끝낸다. 다른 기기의 로그인은 유지한다.
export async function signOut() {
  unwrap(await auth().signOut({ scope: 'local' }))
}

// 로그인 상태가 바뀔 때마다 callback(user 또는 null)을 부른다. 구독 해제 함수를 돌려준다.
export function subscribeToUser(callback) {
  if (!supabase) {
    callback(null)
    return () => {}
  }
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null)
  })
  return () => data.subscription.unsubscribe()
}
