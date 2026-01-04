export interface Unit {
  id: string;
  title: string;
  description: string;
  orderIndex: number;
  isPublic: boolean;

  teacherId: string;
  createdAt: string;

  totalSections: number;
  sections: Section[];
}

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