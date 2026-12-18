export type Category =
  | 'Política y Sociedad'
  | 'Hechos Reales'
  | 'Vida Urbana'
  | 'Ingeniería'
  | 'Naturaleza y Ciencia';

export type Era =
  | 'Edo (1603–1868)'
  | 'Meiji & Taishō (1868–1926)'
  | 'Shōwa (1926–1989)'
  | 'Japón Actual';

export type Region =
  | 'Tokio y Kantō'
  | 'Kioto y Kansai'
  | 'Hiroshima y Chūgoku'
  | 'Norte, Alpes y Nara';

export type SvgPlateVariant =
  | 'ukiyoe'
  | 'kiyomizu'
  | 'machiya'
  | 'wagashi'
  | 'shinkansen'
  | 'kintaikyo'
  | 'itsukushima'
  | 'kinkakuji'
  | 'hanami_bento'
  | 'suirokaku'
  | 'samurai_portrait'
  | 'rinpa_screen'
  | 'edo_soba'
  | 'tokyo_station';

export interface ExternalResource {
  title: string;
  source: string;
  url: string;
  description: string;
  language: 'ES' | 'EN' | 'ES / EN';
}

export interface ArchivalDetail {
  label: string;
  value: string;
}

export interface JapanesePin {
  id: string;
  accessionNumber: string;
  title: string;
  japaneseTitle: string;
  romaji: string;
  category: Category;
  era: Era;
  region: Region;
  year: string;
  numericYear: number;
  location: string;
  authorOrMaker: string;
  mediumOrType: string;
  aspectRatio: '3/4' | '4/3' | '4/5' | '1/1' | '16/10';
  imageUrl: string;
  svgVariant: SvgPlateVariant;
  summary: string;
  historicalContext: string[];
  curatorialNote: string;
  archivalDetails: ArchivalDetail[];
  externalResources: ExternalResource[];
}

export interface UserBoard {
  id: string;
  name: string;
  description: string;
  pinIds: string[];
  createdAt: string;
}
