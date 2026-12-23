// @ts-nocheck
'use client';

import { GiftLock } from '../../components/birthday/GiftLock';
import { LOCK_MARKER, openGift } from '../../lib/giftLock';
import * as React from 'react';
import { createClient } from '@/app/utils/supabase/client';
import { BirthdayExperience } from '../../components/birthday/Birthdayexperience';
import { NotFoundSurprise } from '../../components/birthday/NotFoundSurprise';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function BirthdaySlugPage({ params }: PageProps) {
  const { slug } = React.use(params);
  return <Recipient key={slug} slug={slug} />;
}

function Recipient({slug}: {slug:string}) {
  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchSurprise() {
      if (!slug) return;
      
      const supabase = createClient();

      // Keep older deployments working until the database migration is installed.
      const lookup = await supabase.rpc('wm_gift_by_slug', {gift_slug: slug});
      const {data: surpriseData, error} = lookup.error?.code === 'PGRST202'
        ? await supabase.from('surprises').select('*').eq('slug',slug).maybeSingle()
        : lookup;

      if (surpriseData) {
        const formattedData = {
          ...surpriseData,
          scratch: surpriseData.extras?.scratch || '',
          wishes: surpriseData.extras?.wishes || [],
          eventType: surpriseData.event_type || 'birthday',
          senderName: surpriseData.sender_name || 'Someone Special',
          birthdayDate: surpriseData.birthday_date,
        };

        setData(formattedData);
        setLoading(false);
        return;
      }

      if (error) {
        console.error("Data fetch error 🚨:", error);
      }
      
      setLoading(false);
    }

    fetchSurprise();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
        <div className="animate-spin text-5xl mb-4 select-none">🎂</div>
        <p className="text-zinc-400 text-xs tracking-wider uppercase font-bold">Unlocking Surprise...</p>
      </div>
    );
  }

  if (!data) {
    return <NotFoundSurprise />;
  }

  if (data.intro === LOCK_MARKER && data.name === 'Private' && data.sender_name === 'Private') {
    return <main className="h-dvh bg-zinc-950">
      <GiftLock theme={data.theme} hint={data.letter || ''} verify={async password => {
        const gift = await openGift(data, password);
        return () => setData(gift);
      }}/>
    </main>;
  }
  return <BirthdayExperience data={data} />;
}