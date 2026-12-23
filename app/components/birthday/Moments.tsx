'use client';
import { useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { triggerConfetti } from './Confetti';
import type { Photo } from '../../types/birthday';
import s from './Moments.module.css';

function celebrate(){
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) triggerConfetti();
}
type Next = { onNext:()=>void };

export function Cake({onNext}:Next){
  const [cut,setCut]=useState(false);
  const start=useRef<number|null>(null);
  function slice(){
    if(cut)return;
    setCut(true);
    celebrate();
  }
  return <section className={s.moment}>
    <small>BIRTHDAY RITUAL</small><h2 aria-live="polite">{cut?'First slice is yours!':'Make a wish'}</h2>
    <div className={s.cake} data-cut={cut} aria-hidden="true"
      onPointerDown={e=>{start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerCancel={()=>{start.current=null}}
      onPointerUp={e=>{if(start.current!==null && Math.abs(e.clientX-start.current)>55)slice();start.current=null}}>
      <div className={s.plate}/>
      {[0,1].map(i=><div key={i} className={s.half}><div className={s.sponge}><div className={s.icing}/></div></div>)}
      {[-1,0,1].map(i=><i key={i} style={{left: 'calc(50% + '+(i*45-5)+'px)',bottom:i===0?'145px':'130px'}}/>)}
    </div>
    <p>{cut?'Save a piece for me.':'Swipe across the cake or tap below.'}</p>
    <button className={s.primary} onClick={cut?onNext:slice}>{cut?'Continue →':'Cut the cake'}</button>
    {!cut&&<button className={s.link} onClick={onNext}>Skip</button>}
  </section>
}

export function Prints({photos,onNext}:{photos:Photo[]}&Next){
  const [count,setCount]=useState(0);
  const [focus,setFocus]=useState<number|null>(null);
  const end=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const active=focus===null?null:photos[focus];
  const total=photos.length;
  const printed=Math.min(count,total);
  function shoot(){
    if(printed>=total)return;
    setCount(printed+1);
    requestAnimationFrame(()=>end.current?.scrollIntoView({block:'nearest',behavior:'auto'}));
  }
  return <section className={s.album}>
    <small>ONE CLICK AT A TIME</small>
    <h2>{printed===total?'Our little gallery':'Let’s make memories'}</h2>
    <button className={s.instant} onClick={shoot} disabled={printed>=total}
      aria-label={printed===total?'All photos printed':'Print photo '+(printed+1)+' of '+total}>
      <i className={s.flash}/><i className={s.finder}/><i className={s.shutter}/>
      <i className={s.lens}/><i className={s.stripe}/><b>WishMaker</b>
      <i className={s.slot}/>
      {printed>0&&<i key={printed} className={s.flare}/>}
    </button>
    <p aria-live="polite">{printed<total?'Tap the camera to print':'Tap a photo to enlarge'} · {printed}/{total}</p>
    <div className={s.wall}>
      {photos.slice(0,printed).map((photo,i)=><button className={s.snap} key={photo.id+i}
        onClick={()=>{setFocus(i);dialog.current?.showModal()}}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.url} alt={photo.caption||'Memory '+(i+1)}/>
        <span>{photo.caption||'Memory '+(i+1)}</span>
      </button>)}
    </div>
    <div ref={end} className={s.controls}>
      {printed>0&&printed<total&&<button className={s.primary} onClick={shoot}><Camera size={16}/> Print next</button>}
      {printed===total&&total>0&&<button className={s.link} onClick={()=>setCount(0)}>Print again</button>}
      <button className={s.link} onClick={onNext}>Continue →</button>
    </div>
    <dialog className={s.lightbox} ref={dialog} aria-label="Photo viewer" onClose={()=>setFocus(null)}>
      {active&&focus!==null&&<>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={active.url} alt={active.caption||'Memory'}/>
        <p>{active.caption}</p>
        <div className={s.row}>
          <button disabled={!focus} aria-label="Previous photo" onClick={()=>setFocus(focus-1)}><ChevronLeft/></button>
          <button onClick={()=>dialog.current?.close()}>Close</button>
          <button disabled={focus>=printed-1} aria-label="Next photo" onClick={()=>setFocus(focus+1)}><ChevronRight/></button>
        </div>
      </>}
    </dialog>
  </section>
}
export function swapTiles(tiles:number[],a:number,b:number){
  const next=tiles.slice();
  [next[a],next[b]]=[next[b],next[a]];
  return next;
}

export function Puzzle({photo,onNext}:{photo:Photo}&Next){
  const [tiles,setTiles]=useState([4,1,8,3,0,7,6,5,2]);
  const [first,select]=useState<number|null>(null);
  const [guide,show]=useState(false);
  const done=tiles.every((v,i)=>v===i);
  function pick(i:number){
    if(first===null){select(i);return;}
    const next=swapTiles(tiles,first,i);
    setTiles(next);select(null);
    if(next.every((v,j)=>v===j))celebrate();
  }
  return <section className={s.moment}>
    <small>PHOTO PUZZLE</small><h2 aria-live="polite">{done?'All together again':'Piece us together'}</h2>
    <p>{done?'Your letter is ready.':'Tap two tiles to swap them.'}</p>
    <div className={s.puzzle} data-done={done}>
      {tiles.map((tile,i)=><button key={i} aria-label={'Position '+(i+1)+', piece '+(tile+1)}
        aria-pressed={first===i} disabled={done} onClick={()=>pick(i)}>
        <span style={{left:-(tile%3)*100+'%',top:-Math.floor(tile/3)*100+'%',backgroundImage:'url('+JSON.stringify(photo.url)+')'}}/>
        {guide&&!done&&<b>{tile+1}</b>}
      </button>)}
    </div>
    {!done&&<button className={s.link} onClick={()=>show(!guide)}>{guide?'Hide numbers':'Show tile numbers'}</button>}
    <button className={done?s.primary:s.link} onClick={onNext}>{done?'Open letter →':'Skip to letter →'}</button>
  </section>
}

export function momentFlow(event:string,photos:Photo[],memories:unknown[]){
  const puzzle=photos?.[0]?.url && event!=='diwali' && event!=='askout'?10:6;
  const timeline=memories?.length && event!=='diwali'?5:puzzle;
  const gallery=photos?.length?4:timeline;
  const greeting=event==='askout'?6:event==='birthday'?9:gallery;
  return {greeting,gallery,timeline,puzzle};
}
