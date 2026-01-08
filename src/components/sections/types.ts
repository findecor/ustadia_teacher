export interface Section {
  id: string;
  unitId: string;
  type: SectionType;
  title: string;
  content?: string;
  audioFileId?: string;
  // resources: Resource[];
  orderIndex: number;
  // Type-specific data
  // listeningData?: ListeningSectionData;
  // speakingData?: SpeakingSectionData;
  // writingData?: WritingSectionData;
  // readingData?: ReadingSectionData;
  // grammarData?: GrammarSectionData;
}

export type SectionType =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "writing";


export interface SectionResource {
  id: string;
  mimetype: string;
  filename: string;
  path: string;
  url: string;
  created_at: string;
}