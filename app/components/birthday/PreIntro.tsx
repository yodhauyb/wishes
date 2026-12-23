'use client';
import {useState} from 'react';
import {Heart, MailOpen, ArrowRight} from 'lucide-react';
import type {EventType} from '../../types/birthday';
import card from '../../postcard.module.css';
import s from '../../create/studio.module.css';

const icons:Record<EventType,string>={birthday:'🎂',anniversary:'💍',valentines:'🌹',diwali:'🪔',rakshabandhan:'🏵️',christmas:'🎄',newyear:'🎆',askout:'💌'};

export function PreIntro({name,senderName,intro,eventType='birthday',onNext}:{
  name:string;senderName:string;intro:string;eventType?:EventType;onNext:()=>void;
}){
  const [open,setOpen]=useState(false);
  const [later,setLater]=useState(false);
  return <div className={s.envelopeStage}>
    <span className={card.badge}>{later?'Whenever you’re ready':'A gift from '+(senderName.trim()||'someone special')}</span>
    <button type="button" className={card.gift} aria-expanded={open}
      onClick={()=>open?onNext():setOpen(true)}>
      <span className={card.envelope}>
        <span className={card.paper} aria-live="polite">
          <span>{icons[eventType]}</span>
          <strong>For {name.trim()||'you'}</strong>
          {open && <span>{intro}</span>}
        </span>
        <span className={card.fold}/>
        <span className={card.seal}><Heart size={26} fill="currentColor"/></span>
      </span>
      <span className={card.action}>{open?<>Continue <ArrowRight size={16}/></>:<><MailOpen size={18}/> Tap to open</>}</span>
    </button>
    {eventType==='askout'&&!later&&<button className={s.later} onClick={()=>{setLater(true);setOpen(false)}}>Not now</button>}
  </div>
}
