'use client';
import { useState } from 'react';
import type { Wish } from '../birthday/Extras';
import {createClient} from '../../utils/supabase/client';
export function GroupInvite({token,setToken,selected,choose,login}:{
  token:string;setToken:(v:string)=>void;selected:Wish[];choose:(v:Wish[])=>void;login?:()=>void;
}){
  const [notes,update]=useState<Wish[]>([]);
  const [status,say]=useState('');
  const [busy,setBusy]=useState(false);
  const url=token && typeof window!=='undefined'?window.location.origin+'/join/'+token:'';
  async function run(action:'start'|'refresh'|'close'){
    if(busy)return;
    setBusy(true);
    try{
      const db=createClient();
      if(action==='start'){
        const {data,error}=await db.rpc('wm_invite');
        if(error||!data)throw error;
        setToken(data);say('Invite ready. It expires in 14 days.');
      }else if(action==='refresh'){
        const {data,error}=await db.from('wm_notes').select('id,author,body').eq('inbox',token).order('created_at');
        if(error)throw error;
        update(data);say(data.length+' wishes received.');
      }else{
        const {error}=await db.from('wm_inbox').delete().eq('token',token).select('token').single();
        if(error)throw error;
        setToken('');update([]);say('Invite closed. Selected wishes remain in the draft.');
      }
    }catch{say('Group inbox unavailable. Check sign-in, connection and database setup.')}
    finally{setBusy(false)}
  }
  const btn='px-4 py-2 rounded-xl bg-pink-200 text-zinc-950 text-sm font-semibold';
  return <section className="space-y-3 p-4 rounded-2xl bg-zinc-900 text-white">
    <h4 className="font-bold">Group surprise · Optional</h4>
    <p className="text-sm">Invite up to 30 wishes. Refresh and tick the ones to include before publishing. Later replies won’t change a published gift.</p>
    {login?<button type="button" className={btn} onClick={login}>Sign in to invite friends</button>:!token?
      <button type="button" className={btn} disabled={busy} onClick={()=>run('start')}>Create invite link</button>:<>
        <input className="w-full p-2 bg-white/10 text-sm" aria-label="Invite link" value={url} readOnly onFocus={e=>e.target.select()}/>
        <div className="flex gap-2 flex-wrap">
          <button type="button" className={btn} onClick={async()=>{try{await navigator.clipboard.writeText(url);say('Invite copied.')}catch{say('Select and copy the link above.')}}}>Copy invite</button>
          <button type="button" className={btn} disabled={busy} onClick={()=>run('refresh')}>Refresh wishes</button>
          <button type="button" className="underline text-sm" disabled={busy} onClick={()=>{if(confirm('Delete this inbox and stop new wishes? Selected copies stay in your draft.'))void run('close')}}>Close invite</button>
        </div>
      </>}
    <p role="status" className="text-sm text-amber-200">{status}</p>
    <p>{selected.length} selected</p>
    {[...new Map([...notes,...selected].map(n=>[n.id,n])).values()].map(n=>
      <label className="block p-3 rounded-lg bg-white/10 break-words" key={n.id}>
        <input type="checkbox" checked={selected.some(v=>v.id===n.id)} onChange={e=>choose(e.target.checked?[...selected,n]:selected.filter(v=>v.id!==n.id))}/> <b>{n.author}</b> · {n.body}
      </label>)}
  </section>
}
