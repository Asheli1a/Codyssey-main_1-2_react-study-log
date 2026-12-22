-- 주의: 모든 기록을 지우고 예시 3건으로 되돌린다. 번호도 1부터 다시 시작한다.
-- 남길 기록이 있으면 Table Editor에서 CSV로 먼저 내보낸다.

begin;

truncate table public.study_logs restart identity;

insert into public.study_logs (title, content, category, study_minutes, studied_on) values
  ('React Router 라우트 구성', '레이아웃 라우트와 Outlet으로 공통 헤더를 유지하는 방법을 정리했다.', '프레임워크', 90, '2026-12-21'),
  ('Git 해시 형식(SHA-1, SHA-256)', '로컬과 원격의 해시 형식이 다르면 푸시가 실패하는 원인을 확인했다.', '도구', 40, '2026-12-21'),
  ('props와 state의 차이', 'props는 부모가 내려주는 읽기 전용 값, state는 컴포넌트가 스스로 바꾸는 값이다.', '프레임워크', 60, '2026-12-20');

commit;
