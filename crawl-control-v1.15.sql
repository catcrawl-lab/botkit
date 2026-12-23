-- CAT & CRAWL V1.15: independent Crawl control in Phase 2.
-- Run once in Supabase SQL Editor as postgres, before deploying V1.15.
-- No data from polls or presenter accounts are changed.
begin;
alter table public.presentation_control add column if not exists crawl_unlocked boolean not null default false;
grant select(crawl_unlocked) on public.presentation_control to anon, authenticated;
revoke insert, update, delete, truncate on public.presentation_control from public, anon, authenticated;

create or replace function public.catcrawl_presenter_state()
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare result jsonb;
begin
  if not exists(select 1 from catcrawl_private.presenters where user_id=auth.uid()) then
    raise exception 'Presenter access required' using errcode='42501';
  end if;
  select jsonb_build_object('phase',p.phase,'crawl_unlocked',p.crawl_unlocked,'status',c.status,'round_id',c.round_id,
    'responses',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'answer',r.answer,'visible',r.visible) order by r.created_at,r.id)
      from catcrawl_private.poll_responses r where r.round_id=c.round_id),'[]'::jsonb))
  into result from catcrawl_private.poll_control c cross join public.presentation_control p where c.id=1 and p.id=1;
  return result;
end;
$$;

create or replace function public.catcrawl_presenter_action(p_action text,p_value text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare c catcrawl_private.poll_control%rowtype;
begin
  if not exists(select 1 from catcrawl_private.presenters where user_id=auth.uid()) then
    raise exception 'Presenter access required' using errcode='42501';
  end if;
  select * into strict c from catcrawl_private.poll_control where id=1 for update;
  case p_action
    when 'phase' then
      if p_value is null or p_value not in ('1','2','3') then raise exception 'Invalid phase'; end if;
      update public.presentation_control set phase=p_value::integer,crawl_unlocked=false where id=1;
    when 'crawl' then
      if p_value is null or p_value not in ('true','false') then raise exception 'Invalid crawl state'; end if;
      update public.presentation_control set crawl_unlocked=p_value::boolean where id=1 and phase=2;
      if not found then raise exception 'Crawl can only be controlled in phase 2'; end if;
    when 'status' then
      if p_value is null or p_value not in ('waiting','open','closed','reveal') then raise exception 'Invalid status'; end if;
      update catcrawl_private.poll_control set status=p_value where id=1;
    when 'hide' then
      update catcrawl_private.poll_responses set visible=false where id=p_value::uuid and round_id=c.round_id;
    when 'show' then
      update catcrawl_private.poll_responses set visible=true where id=p_value::uuid and round_id=c.round_id;
    when 'reset' then
      delete from catcrawl_private.poll_responses where round_id=c.round_id;
      update catcrawl_private.poll_control set status='waiting',round_id=gen_random_uuid() where id=1;
    else raise exception 'Invalid action';
  end case;
  return public.catcrawl_presenter_state();
end;
$$;

revoke all on function public.catcrawl_presenter_state() from public, anon, authenticated;
revoke all on function public.catcrawl_presenter_action(text,text) from public, anon, authenticated;
grant execute on function public.catcrawl_presenter_state() to authenticated;
grant execute on function public.catcrawl_presenter_action(text,text) to authenticated;
notify pgrst, 'reload schema';
commit;
