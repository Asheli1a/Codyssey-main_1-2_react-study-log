-- 학습 기록 테이블과 접근 권한
-- Supabase 대시보드의 SQL Editor에서 한 번 실행한다.

create table if not exists public.study_logs (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 100),
  content text not null check (char_length(content) > 0),
  category text not null default '기타'
    check (category in ('언어', '프레임워크', 'CS', '도구', '기타')),
  study_minutes integer not null default 0 check (study_minutes >= 0),
  studied_on date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2026년 5월 30일 이후 만든 프로젝트는 새 테이블이 Data API에 자동으로 노출되지 않으므로 직접 권한을 준다.
grant select, insert, update, delete on public.study_logs to anon;

-- 행 수준 보안(RLS)을 켜고, 로그인 없이 쓰는 미션 범위에 맞춰 anon 역할에 CRUD를 허용한다.
-- 한계: 배포 주소를 아는 누구나 기록을 수정·삭제할 수 있다. 인증을 붙이면 user_id 기준 정책으로 바꾼다.
alter table public.study_logs enable row level security;

create policy "anon can read logs" on public.study_logs
  for select to anon using (true);
create policy "anon can insert logs" on public.study_logs
  for insert to anon with check (true);
create policy "anon can update logs" on public.study_logs
  for update to anon using (true) with check (true);
create policy "anon can delete logs" on public.study_logs
  for delete to anon using (true);

-- 처음 화면 확인용 예시 데이터 (선택)
insert into public.study_logs (title, content, category, study_minutes, studied_on) values
  ('React Router 라우트 구성', '레이아웃 라우트와 Outlet으로 공통 헤더를 유지하는 방법을 정리했다.', '프레임워크', 90, '2026-12-21'),
  ('Git 해시 형식(SHA-1, SHA-256)', '로컬과 원격의 해시 형식이 다르면 푸시가 실패하는 원인을 확인했다.', '도구', 40, '2026-12-21'),
  ('props와 state의 차이', 'props는 부모가 내려주는 읽기 전용 값, state는 컴포넌트가 스스로 바꾸는 값이다.', '프레임워크', 60, '2026-12-20');
