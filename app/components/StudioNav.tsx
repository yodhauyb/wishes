import { Gift } from 'lucide-react';
import Link from 'next/link';

export function StudioNav({examples=false}:{examples?:boolean}){
  return <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-white sm:px-6">
    <Link href="/" aria-label="WishMaker homepage" className="flex items-center gap-2 text-xl font-black tracking-tight">
      <Gift className="text-pink-500"/><span>Wish<span className="text-pink-500">Maker</span></span>
    </Link>
    <div className="flex items-center gap-6">
      <Link href="/#demos" className="hidden text-sm font-bold text-zinc-400 hover:text-white sm:block">Occasions</Link>
      <Link href={examples?'/create':'/examples'} className="rounded-full bg-pink-500 px-4 py-2.5 text-sm font-bold shadow-lg shadow-pink-500/20 hover:bg-pink-600">
        {examples?'Create a gift':'Full demos'} →
      </Link>
    </div>
  </nav>;
}
