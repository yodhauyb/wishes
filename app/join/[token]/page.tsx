'use client';
import { use, useState } from 'react';
import {createClient} from '../../utils/supabase/client';
export default function Join({params}:{params:Promise<{token:string}>}){
  const {token}=use(params);
  const [state,set]=useState('ready');
  return <main className="min-h-dvh bg-[#1c1027] text-white grid place-items-center p-6">
    <form className="w-full max-w-md space-y-5" onSubmit={async e=>{
      e.preventDefault();
      if(state==='busy')return;
      const fields=new FormData(e.currentTarget);
      set('busy');
      try{
        const {error}=await createClient().rpc('wm_contribute',{invitation:token,guest:String(fields.get('guest')).trim(),note:String(fields.get('note')).trim()});
        set(error?'error':'done');
      }catch{set('error')}
    }}>
      <p className="text-pink-300 tracking-widest">WISHMAKER · GROUP SURPRISE</p>
      {state==='done'?<h1 className="text-3xl">Your wish is with the organiser for review.</h1>:<>
        <h1 className="font-serif italic text-4xl">Add your wish</h1>
        <p>The organiser can read your message and include it in the shared gift. Leave out private details.</p>
        <label className="block">Your name<input className="block w-full p-3 bg-white/10 rounded-xl" name="guest" required maxLength={48}/></label>
        <label className="block">Your wish<textarea className="block w-full p-3 bg-white/10 rounded-xl" name="note" rows={5} required maxLength={400}/></label>
        <button disabled={state==='busy'} className="bg-pink-200 rounded-full text-zinc-950 py-3 px-6 font-bold">{state==='busy'?'Sending…':'Send to organiser'}</button>
        {state==='error'&&<p role="alert">Could not save this wish. Check your connection or ask for a fresh invite.</p>}
      </>}
    </form>
  </main>
}
