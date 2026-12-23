import type { Metadata } from 'next';
import {StudioNav} from '../components/StudioNav';
import s from '../create/studio.module.css';
import ExamplesGallery from './ExamplesGallery';

export const metadata: Metadata = {
  title: 'Explore WishMaker Examples',
  description: 'Preview birthday, holiday and thoughtful invitation experiences before creating your own.',
  alternates: { canonical: '/examples' },
};

export default function ExamplesPage() {
  return <main className={s.studio}>
    <StudioNav examples/>
    <section className={s.content}>
      <p className={s.eyebrow}>WishMaker examples</p>
      <h1 className={s.title}>Small moments, <em>made memorable.</em></h1>
      <p className="text-[#ccc6d0]">Open a sample gift, then make one with your own words and photos.</p>
      <ExamplesGallery />
    </section>
  </main>;
}
