import type { DuaWish } from '../types';

export const DESIGN_TOKENS = {
  blushParchment: '#FDF6F4',
  watercolorRose: '#F6D6DA',
  antiqueGold: '#C59B48',
  goldHighlight: '#E6C782',
  goldShadow: '#8A651E',
  deepRose: '#C74368',
  softRose: '#E989A1',
  deepOlive: '#475842',
  burgundy: '#3B1820',
  mutedText: '#6E474F',
} as const;

export const INVITATION = {
  projectTitle: 'The Garden of Noor',
  bismillahArabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
  quranVerse: '“And We created you in pairs”',
  quranRef: 'Surah An-Naba · 78:8',
  eventOverline: 'Wedding Reception',
  hosts: 'Mr. M Noor Mohammed & Mrs. Ousha V.U (Late)',
  hostsAddress: 'Bismi Manzil, Chullimada, Kanjikode, Palakkad',
  invitationLine:
    'Together with our families, we joyfully invite you to celebrate the wedding reception of Muhammed Sanoof N and Sifana M.',
  groom: 'Muhammed Sanoof N',
  groomLineage:
    'Grand S/o. Moosa Rawuther (Late) & Aleema Hajjumma (Late), Ussainar Haji Vattaparakkal (Late) & Aleema Kottassery',
  bride: 'Sifana M',
  brideLineage:
    'D/o. Mustafa PK & Rahmath Beebi VN · Anapuramkadu, Kinassery, Palakkad',
  dateDisplay: 'Monday, 25 January 2027',
  hijriDate: "Hijri 1448 · 17 Sha'ban",
  timeDisplay: '11:00 AM – 2:00 PM IST',
  venueName: 'Prasannalakshmi Kalyana Mandapam',
  venueAddress: 'Mercy College Junction, Nurani, Palakkad, Kerala',
  mapsUrl: 'https://maps.app.goo.gl/Zz5b4F4YeJAgBUsbA?g_st=ac',
  eventStartIso: '2027-01-25T11:00:00+05:30',
  eventEndIso: '2027-01-25T14:00:00+05:30',
  closingMessage:
    'Your presence, warmth, and prayers are the greatest blessings as we begin our journey together.',
  monogram: 'M · S',
} as const;

export const SEEDED_DUAS: DuaWish[] = [
  {
    id: 'dua-1',
    name: 'Haji Abdulla & Family',
    attending: 'attending',
    guests: 4,
    message:
      'Barakallahu lakuma wa baraka alaikuma wa jama’a bainakuma fi khair. Looking forward to celebrating with both families in Palakkad.',
    createdAt: 'Palakkad',
  },
  {
    id: 'dua-2',
    name: 'Dr. Fathima & Razak',
    attending: 'attending',
    guests: 2,
    message:
      'May Allah bless your union with endless sakinah, mawaddah, and rahmah throughout your lives together.',
    createdAt: 'Kochi',
  },
  {
    id: 'dua-3',
    name: 'Ustad Ibrahim & Zainab',
    attending: 'blessings',
    guests: 0,
    message:
      'Sending heartfelt prayers from afar. May your home always be filled with barakah, gratitude, and light.',
    createdAt: 'Kozhikode',
  },
];
