
export interface Lesson {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  totalUnits: number;
  totalSections: number;
  createdAt: string;
  updatedAt: string;
}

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
  type: "reading" | "listening" | "speaking" | "grammar" | "writing";
  title: string;
  content: string; 
  // resources: Resource[];
  orderIndex: number;
  // Type-specific data
  // listeningData?: ListeningSectionData;
  // speakingData?: SpeakingSectionData;
  // writingData?: WritingSectionData;
  // readingData?: ReadingSectionData;
  // grammarData?: GrammarSectionData;
}
