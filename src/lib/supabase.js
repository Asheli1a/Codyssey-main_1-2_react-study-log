import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 환경변수가 없으면 앱 전체가 빈 화면이 되지 않도록, 클라이언트를 만들지 않고 이유만 남긴다.
// 데이터 요청 시점에 이 문장이 오류로 던져져 각 화면의 ErrorState에 표시된다.
export const supabaseConfigError =
  url && key
    ? ''
    : '환경변수 VITE_SUPABASE_URL 또는 VITE_SUPABASE_PUBLISHABLE_KEY가 설정되지 않았습니다.'

export const supabase = supabaseConfigError ? null : createClient(url, key)
