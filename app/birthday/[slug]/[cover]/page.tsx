import type { Metadata } from 'next';
import { getCover, giftPath } from '../../../lib/covers';
import BirthdaySlugPage from '../page';

type Props={params:Promise<{slug:string;cover:string}>};

export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug,cover}=await params;
  const card=getCover(cover);
  const title=card.title;
  const description=card.caption;
  const url=giftPath(slug,card.id);
  const images=[{url:'/cover/'+card.id,width:1200,height:630,alt:title}];
  return {title,description,robots:{index:false,follow:false},alternates:{canonical:url},
    openGraph:{title,description,url,images,type:'website'},
    twitter:{card:'summary_large_image',title,description,images}};
}

export default function SharedGift({params}:Props){
  return <BirthdaySlugPage params={params}/>;
}
