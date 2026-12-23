export interface Photo {
  id: string;
  url: string; // base64 or Unsplash URL or object URL
  caption: string;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  photoUrl?: string; // base64 or Unsplash URL
  date: string;
}

export type ThemeType = 'water' | 'vintage' | 'fairy' | 'anime' | 'tulips' | 'kawaii' | 'hearts' | 'midnight' | 'christmas' | 'newyear';
// NAYA: Event Types add kiye hain
export type EventType = 'birthday' | 'anniversary' | 'rakshabandhan' | 'valentines' | 'christmas' | 'newyear' | 'askout' | 'diwali';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  bgClass: string;
  cardClass: string;
  textClass: string;
  accentClass: string;
  primaryButtonClass: string;
  secondaryButtonClass: string;
  iconColor: string;
}

export interface BirthdayData {
  id: string;
  slug: string;
  eventType: EventType; // NAYA: Data mein event track karne ke liye
  name: string;
  birthdayDate?: string;
  senderName: string;
  intro: string;
  message: string;
  letter: string;
  theme: ThemeType;
  music?: string;
  photos: Photo[];
  memories: Memory[];
  scratch?: string;
  wishes?: {id:string;author:string;body:string}[];
}
