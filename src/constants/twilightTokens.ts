export const TWILIGHT_TOKENS = {
  midnightInk: '#10182B',
  twilightBlue: '#26344A',
  moonlitSlate: '#65738C',
  dustyPlum: '#735166',
  forestGreen: '#263C32',
  burgundyRose: '#6C3445',
  champagneGold: '#B58B51',
  warmIvory: '#E3D1AD',
  softMauve: '#C8B7B1',
} as const;

export type VideoAssetId = 'V01' | 'V02' | 'V03' | 'V04' | 'V05' | 'V06';

export interface FlowVideoSlot {
  id: VideoAssetId;
  actNumber: string;
  actTitle: string;
  durationSec: number;
  desktopSrc: string;
  mobileSrc: string;
  desktopPoster?: string;
  mobilePoster?: string;
  /** True only after actual Google Flow / Veo clip has been inspected and saved to public/media/flow/ */
  verified: boolean;
}

export const FLOW_VIDEO_SLOTS: Record<VideoAssetId, FlowVideoSlot> = {
  V01: {
    id: 'V01',
    actNumber: '01',
    actTitle: 'The Arrival',
    durationSec: 8,
    desktopSrc: '/media/flow/V01_arrival_16x9.mp4',
    mobileSrc: '/media/flow/V01_arrival_9x16.mp4',
    desktopPoster: '/media/flow/posters/V01_arrival_16x9.jpg',
    mobilePoster: '/media/flow/posters/V01_arrival_9x16.jpg',
    verified: true,
  },
  V02: {
    id: 'V02',
    actNumber: '02',
    actTitle: 'The Garden',
    durationSec: 8,
    desktopSrc: '/media/flow/V02_garden_16x9.mp4',
    mobileSrc: '/media/flow/V02_garden_9x16.mp4',
    verified: true,
  },
  V03: {
    id: 'V03',
    actNumber: '02B',
    actTitle: 'Garden Macro Inserts',
    durationSec: 6,
    desktopSrc: '/media/flow/V03_macro_16x9.mp4',
    mobileSrc: '/media/flow/V03_macro_9x16.mp4',
    verified: true,
  },
  V04: {
    id: 'V04',
    actNumber: '04',
    actTitle: 'The Conservatory',
    durationSec: 8,
    desktopSrc: '/media/flow/V04_conservatory_16x9.mp4',
    mobileSrc: '/media/flow/V04_conservatory_9x16.mp4',
    verified: true,
  },
  V05: {
    id: 'V05',
    actNumber: '05',
    actTitle: 'The Pavilion Reveal',
    durationSec: 8,
    desktopSrc: '/media/flow/V05_pavilion_16x9.mp4',
    mobileSrc: '/media/flow/V05_pavilion_9x16.mp4',
    desktopPoster: '/media/flow/posters/V05_pavilion_16x9.jpg',
    mobilePoster: '/media/flow/posters/V05_pavilion_9x16.jpg',
    verified: true,
  },
  V06: {
    id: 'V06',
    actNumber: '06',
    actTitle: 'The Celebration',
    durationSec: 6,
    desktopSrc: '/media/flow/V06_closing_16x9.mp4',
    mobileSrc: '/media/flow/V06_closing_9x16.mp4',
    desktopPoster: '/media/flow/posters/V06_closing_16x9.jpg',
    mobilePoster: '/media/flow/posters/V06_closing_9x16.jpg',
    verified: true,
  },
};
