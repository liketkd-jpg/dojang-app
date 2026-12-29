-- 급여 데이터(payroll/*)는 대표(owner)만 읽고 쓰도록 막는 규칙입니다.
-- 기존 규칙은 그대로 두고, 여기에 "추가 조건"만 겁니다.
create policy payroll_owner_only on public.docs
  as restrictive for all to authenticated
  using ( path not like 'payroll/%' or exists (select 1 from public.staff s where s.email = (auth.jwt() ->> 'email') and s.role = 'owner') )
  with check ( path not like 'payroll/%' or exists (select 1 from public.staff s where s.email = (auth.jwt() ->> 'email') and s.role = 'owner') );
