import {PGlite} from '@electric-sql/pglite';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const db=new PGlite();
const uid='00000000-0000-4000-8000-000000000001';
try {
await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
create schema auth;
create function auth.uid() returns uuid language sql stable as $$ select '${uid}'::uuid $$;
create function auth.jwt() returns jsonb language sql stable as $$ select '{}'::jsonb $$;
grant usage on schema auth to authenticated;
create table user_profiles(id uuid primary key,email text,created_at timestamptz,is_premium boolean);
grant select,update,insert on user_profiles to authenticated;
insert into user_profiles values ('${uid}','fixture@example.invalid',now()-interval '2 days',false);
create table surprises(slug text primary key,name text,sender_name text,birthday_date date,event_type text,intro text,message text,letter text,theme text,music text,photos jsonb,memories jsonb,extras jsonb);
grant select,insert on surprises to anon,authenticated;
create policy fixture_insert on surprises for insert with check(true);
insert into surprises(slug) values('example');`);
for (const name of ['secure_gift_links','verified_checkout'])
  await db.exec(fs.readFileSync(new URL('../supabase/manual/'+name+'.sql',import.meta.url),'utf8'));
const denied=sql=>assert.rejects(db.exec(sql),{code:'42501'});
const activate="select wm_activate_order('order_test','"+uid+"','pay_test') as expires";
await db.exec('set role anon');
await denied("select * from surprises");
assert.equal((await db.query("select wm_gift_by_slug('example') as gift")).rows[0].gift.slug,'example');
await db.exec('set role authenticated');
await denied('update user_profiles set is_premium=true');
await denied(activate);
await denied("insert into surprises(slug) values('expired')");
await db.exec(`set role service_role; insert into wm_orders(order_id,owner,amount) values('order_test','${uid}',4900)`);
const first=(await db.query(activate)).rows[0].expires;
assert.ok(first>Date.now());
assert.deepEqual((await db.query(activate)).rows[0].expires,first);
await assert.rejects(db.exec(activate.replace('pay_test','pay_other')));
await db.exec("set role authenticated; insert into surprises(slug) values('paid')");
await db.exec("reset role; update user_profiles set premium_until=now()-interval '1 day'; set role authenticated");
await denied("insert into surprises(slug) values('ended')");
console.log('PASS exact gift, restricted writes, trial expiry, payment activation, replay, plan expiry');
} finally {await db.close()}
