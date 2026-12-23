import { ImageResponse } from 'next/og';
import { getCover, covers } from '../../lib/covers';

export function generateStaticParams(){return covers.map(c=>({cover:c.id}));}

export async function GET(_request:Request,{params}:{params:Promise<{cover:string}>}){
  const c=getCover((await params).cover);
  return new ImageResponse(
    <div style={{display:'flex',width:'100%',height:'100%',background:c.bg,padding:32,color:c.ink}}>
      <div style={{display:'flex',width:'100%',height:'100%',border:'2px solid '+c.ink,alignItems:'center',justifyContent:'center',flexDirection:'column'}}>
        <div style={{display:'flex',fontSize:26,letterSpacing:9}}>WISHMAKER</div>
        <div style={{display:'flex',fontSize:104,fontWeight:700,marginTop:45,marginBottom:20,color:'#fff8ed'}}>{c.title}</div>
        <div style={{display:'flex',fontSize:42}}>{c.caption}</div>
        <div style={{display:'flex',marginTop:48,borderRadius:50,padding:'14px 34px',fontSize:25,background:c.ink,color:c.bg}}>Tap to open</div>
      </div>
    </div>,{width:1200,height:630});
}
