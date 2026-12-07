-- Hustle Kit: let one sign-in hold more than one business.
-- Removes only a one-business-per-owner rule if there is one. No rows are changed or deleted.
do $$
declare r record;
begin
  for r in
    select c.conname from pg_constraint c
    where c.conrelid = 'public.businesses'::regclass and c.contype = 'u'
      and c.conkey = array[(select attnum from pg_attribute where attrelid='public.businesses'::regclass and attname='owner_id')]::smallint[]
  loop execute format('alter table public.businesses drop constraint %I', r.conname); end loop;
  for r in
    select i.relname from pg_index x join pg_class i on i.oid = x.indexrelid
    where x.indrelid = 'public.businesses'::regclass and x.indisunique and not x.indisprimary
      and x.indkey::text = (select attnum::text from pg_attribute where attrelid='public.businesses'::regclass and attname='owner_id')
      and not exists (select 1 from pg_constraint where conindid = x.indexrelid)
  loop execute format('drop index public.%I', r.relname); end loop;
end $$;
