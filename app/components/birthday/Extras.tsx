'use client';
import { useEffect, useRef, useState } from 'react';
import s from './Moments.module.css';
import { triggerConfetti } from './Confetti';
export type Wish={id:string;author:string;body:string};

export function Scratch({text,onNext}:{text:string;onNext:()=>void}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const last=useRef<number[]|null>(null);
  const [open,reveal]=useState(false);
  const [percent,progress]=useState(0);
  useEffect(()=>{
    const ctx=canvas.current?.getContext('2d');
    if(!ctx)return;
    const gradient=ctx.createLinearGradient(0,0,600,360);
    ['#bc7135','#ffe4a4','#dba65d','#fff2c1','#bc7333'].forEach((c,i)=>gradient.addColorStop(i/4,c));
    ctx.fillStyle=gradient;ctx.fillRect(0,0,600,360);
    ctx.fillStyle='#fff7db88';
    for(let i=0;i<600;i++)ctx.fillRect((i*137)%600,(i*71)%360,3,3);
    ctx.fillStyle='#632e23';ctx.textAlign='center';ctx.font='italic bold 46px Georgia';
    ctx.fillText('Scratch here',300,195);
  },[]);
  function finish(){
    reveal(true);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)triggerConfetti();
  }
  function rub(e:React.PointerEvent<HTMLCanvasElement>){
    const el=e.currentTarget;
    if(!el.hasPointerCapture(e.pointerId))return;
    const ctx=el.getContext('2d',{willReadFrequently:true});
    if(!ctx)return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*360/r.height;
    ctx.globalCompositeOperation='destination-out';ctx.lineWidth=68;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(last.current?.[0]??x,last.current?.[1]??y);ctx.lineTo(x+.01,y+.01);ctx.stroke();
    last.current=[x,y];
  }
  function measure(){
    last.current=null;
    const pixels=canvas.current?.getContext('2d')?.getImageData(0,0,600,360).data;
    if(!pixels)return;
    let clear=0;
    for(let i=3;i<pixels.length;i+=4)if(pixels[i]<100)clear++;
    progress(Math.min(100,Math.round(clear/1080)));
    if(clear>=108000)finish();
  }
  return <section className={s.moment}>
    <small>GOLDEN TICKET</small><h2>{open?'Just for you':'A hidden treat'}</h2>
    <div className={s.ticket}>
      <div aria-hidden={!open}>{text}</div>
      {!open&&<canvas aria-label="Scratch the golden coating" width="600" height="360" ref={canvas}
        onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);last.current=null;rub(e)}}
        onPointerMove={rub} onPointerUp={measure} onPointerCancel={measure}/>}
    </div>
    <p>{open?'You found it!':percent?percent+'% revealed · Keep scratching':'Rub the gold with your finger.'}</p>
    {open?<button className={s.primary} onClick={onNext}>Continue →</button>:<button className={s.link} onClick={finish}>Reveal without scratching</button>}
  </section>
}

export function WishWall({notes,onNext}:{notes:Wish[];onNext:()=>void}){
  return <section className={s.moment}>
    <small>YOUR PEOPLE</small><h2>All this love, for you.</h2>
    {notes.map(n=><blockquote key={n.id} className={s.note}>{n.body}<footer>— {n.author}</footer></blockquote>)}
    <button className={s.primary} onClick={onNext}>Continue →</button>
  </section>
}
