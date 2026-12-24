-- 학습 기록 테이블과 접근 권한
-- 새 Supabase 프로젝트의 SQL Editor에서 한 번 실행한다. 인증 없이 만든 기존 프로젝트에는 실행하지 않는다.

create table public.study_logs (
  id bigint generated always as identity primary key,
  -- 작성자. 앱이 값을 보내지 않아도 로그인한 사용자의 id로 채운다. 계정을 지우면 기록도 지운다.
  user_id uuid default auth.uid() references auth.users (id) on delete cascade,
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
-- 조회는 누구나, 쓰기는 로그인한 사용자(authenticated)만 요청할 수 있다.
grant select on public.study_logs to anon, authenticated;
grant insert, update, delete on public.study_logs to authenticated;

-- 행 수준 보안(RLS): 로그인했더라도 자신이 쓴 기록만 수정하고 삭제할 수 있다.
alter table public.study_logs enable row level security;

create policy "anyone can read logs" on public.study_logs
  for select to anon, authenticated using (true);
create policy "users can insert own logs" on public.study_logs
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users can update own logs" on public.study_logs
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users can delete own logs" on public.study_logs
  for delete to authenticated using ((select auth.uid()) = user_id);

-- 처음 화면 확인용 예시 데이터 (선택). 작성자가 없으므로 누구도 앱에서 수정하거나 삭제할 수 없다.
insert into public.study_logs (title, content, category, study_minutes, studied_on) values
  ('React Router 라우트 구성', '레이아웃 라우트와 Outlet으로 공통 헤더를 유지하는 방법을 정리했다.', '프레임워크', 90, '2026-12-21'),
  ('Git 해시 형식(SHA-1, SHA-256)', '로컬과 원격의 해시 형식이 다르면 푸시가 실패하는 원인을 확인했다.', '도구', 40, '2026-12-21'),
  ('props와 state의 차이', 'props는 부모가 내려주는 읽기 전용 값, state는 컴포넌트가 스스로 바꾸는 값이다.', '프레임워크', 60, '2026-12-20');
