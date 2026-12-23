'use client';
import { useState, type CSSProperties } from 'react';
import { LockKeyhole, ArrowRight, Lightbulb } from 'lucide-react';
import { THEME_CONFIGS, type ThemeType } from '../../lib/themes';
import { lockError } from '../../lib/giftLock';
import s from './GiftLock.module.css';

const colors = {
  water:'#51d7df', vintage:'#ffbd63', fairy:'#c99cff', anime:'#8ccaff',
  tulips:'#ff977c', kawaii:'#ff9bce', hearts:'#ff547e', midnight:'#8395ff',
  christmas:'#46d2a2', newyear:'#f8c766'
};
function palette(theme: ThemeType) {
  return { '--gem': colors[theme] || colors.fairy } as CSSProperties;
}

export function Depth({theme}: {theme:ThemeType}) {
  return <div className={s.depth} style={palette(theme)} aria-hidden="true">
    {Array.from({length:14}, (_,i) => <i key={i} style={{
      left: (i*37+4)%97+'%', top:(i*53+7)%96+'%',
      animationDelay: -i*1.7+'s', animationDuration: (9+i%5*2)+'s'
    }}/>)}
  </div>;
}

export function LockSettings({enabled,password,hint,toggle,setPassword,setHint}:{
  enabled:boolean; password:string; hint:string; toggle:(v:boolean)=>void;
  setPassword:(v:string)=>void; setHint:(v:string)=>void;
}) {
  const [show,setShow]=useState(false);
  return <section className={s.settings}>
    <label className={s.switch}><LockKeyhole size={19}/> Secret password
      <input type="checkbox" checked={enabled} onChange={e=>{
        toggle(e.target.checked); setShow(false);
        if(!e.target.checked){setPassword('');setHint('');}
      }}/>
    </label>
    {!enabled ? <p>Optional. Anyone with the link can open this gift.</p> : <>
      <label>Set a gift password
        <input type={show?'text':'password'} autoComplete="new-password" maxLength={128} value={password}
          onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/>
      </label>
      <button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'} password</button>
      <label>Hint (optional)
        <input maxLength={140} value={hint} onChange={e=>setHint(e.target.value)}
          placeholder="Where did we first meet?"/>
      </label>
      <p>Anyone with the link can read the hint. Share a unique password separately. It cannot be recovered. Re-enter it after sign-in or reload.</p>
      {password && <p role="status">{lockError(password,hint)}</p>}
    </>}
  </section>;
}

export function GiftLock({theme,hint,verify}:{
  theme:ThemeType;hint:string;verify:(value:string)=>Promise<()=>void>;
}) {
  const [value,setValue]=useState('');
  const [status,setStatus]=useState<'idle'|'checking'|'wrong'|'open'>('idle');
  const busy=status==='checking'||status==='open';
  return <div className={s.stage} style={{...palette(theme),backgroundImage:
    'linear-gradient(#10091b88,#10091bf2),url('+ (THEME_CONFIGS[theme]||THEME_CONFIGS.fairy).bgImage+')'}}>
    <Depth theme={theme}/>
    <form className={s.panel} data-state={status} onSubmit={async e=>{
      e.preventDefault();
      if(busy||!value)return;
      setStatus('checking');
      try{
        const reveal=await verify(value);
        setStatus('open');
        setValue('');
        window.setTimeout(reveal, window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:850);
      }catch{setStatus('wrong');}
    }}>
      <GiftCube theme={theme} opening={status==='open'}/>
      <small>WISHMAKER  ✦  JUST FOR YOU</small>
      <h2>{status==='open'?'It’s yours!':'A little secret'}</h2>
      <label>Enter the gift password
        <input type="password" autoComplete="off" required maxLength={128} disabled={busy} value={value}
          onChange={e=>{setValue(e.target.value);setStatus('idle');}}/>
      </label>
      {hint.trim() && <details><summary><Lightbulb size={15}/> Need a hint?</summary><p>{hint}</p></details>}
      <div role="status">{status==='wrong'?'That didn’t open it. Check the password and try again.':''}</div>
      <button disabled={busy||!value}>{status==='open'?'Unlocked':busy?'Checking…':'Open my gift'} <ArrowRight size={18}/></button>
    </form>
  </div>;
}

export function GiftCube({theme,opening=false}:{theme:ThemeType;opening?:boolean}) {
  return <div className={s.present} data-opening={opening} style={palette(theme)} aria-hidden="true"
    onPointerMove={e=>{
      if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const el=e.currentTarget,r=el.getBoundingClientRect();
      el.style.setProperty('--tilt',((e.clientX-r.left)/r.width-0.5)*45+'deg');
    }} onPointerLeave={e=>e.currentTarget.style.removeProperty('--tilt')}>
    <div className={s.shadow}/>
    <div className={s.turntable}>
      <div className={s.parcel}>
        {[0,1,2,3].map(i=><i key={i} style={{transform:'rotateY('+90*i+'deg) translateZ(50px)'}}/>)}
        <div className={s.inner}/>
        <div className={s.lid}>
          {[0,1,2,3].map(i=><i key={i} style={{transform:'rotateY('+90*i+'deg) translateZ(54px)'}}/>)}
          <div className={s.top}/>
          <div className={s.bow}><b/><b/><b/></div>
        </div>
        <div className={s.sparkles}>✦ ✧ ✦</div>
      </div>
    </div>
  </div>;
}
