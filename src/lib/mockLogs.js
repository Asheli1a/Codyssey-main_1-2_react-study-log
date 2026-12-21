// 임시 데이터: Supabase 연동 전까지 라우팅과 화면 이동을 확인하는 용도. 연동 후 삭제한다.
export const MOCK_LOGS = [
  {
    id: 1,
    title: 'React Router 라우트 구성',
    content: '레이아웃 라우트와 Outlet으로 공통 헤더를 유지하는 방법을 정리했다.',
    category: '프레임워크',
    study_minutes: 90,
    studied_on: '2026-12-21',
  },
  {
    id: 2,
    title: 'Git 해시 형식(SHA-1, SHA-256)',
    content: '로컬과 원격의 해시 형식이 다르면 푸시가 실패하는 원인을 확인했다.',
    category: '도구',
    study_minutes: 40,
    studied_on: '2026-12-21',
  },
  {
    id: 3,
    title: 'props와 state의 차이',
    content: 'props는 부모가 내려주는 읽기 전용 값, state는 컴포넌트가 스스로 바꾸는 값이다.',
    category: '프레임워크',
    study_minutes: 60,
    studied_on: '2026-12-20',
  },
]

export function findMockLog(id) {
  return MOCK_LOGS.find((log) => String(log.id) === String(id)) ?? null
}
