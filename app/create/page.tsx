import { BirthdayForm } from '../components/creator/BirthdayForm';
import { StudioNav } from '../components/StudioNav';
import s from './studio.module.css';
import type { EventType } from '../types/birthday';

const VALID_OCCASIONS: EventType[] = ['birthday', 'anniversary', 'rakshabandhan', 'valentines', 'christmas', 'newyear', 'askout', 'diwali'];

export default async function CreateSurprisePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { occasion, from } = await searchParams;
  const requestedOccasion = Array.isArray(occasion) ? occasion[0] : occasion;
  const hasRequestedOccasion = VALID_OCCASIONS.includes(requestedOccasion as EventType);
  const initialEventType = hasRequestedOccasion
    ? (requestedOccasion as EventType)
    : 'birthday';
  const isDecemberInIndia = new Intl.DateTimeFormat('en-US', {
    month: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date()) === '12';

  return <div className={s.studio}>
    <StudioNav/>
    <main className={s.content}>
      <BirthdayForm key={initialEventType} initialEventType={initialEventType}
        initialStep={hasRequestedOccasion ? 2 : 1}
        fromPreview={from === 'preview' && hasRequestedOccasion}
        isDecember={isDecemberInIndia}/>
    </main>
  </div>;
}
