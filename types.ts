
export type PersonalityType = 'A' | 'B' | 'C' | 'D';

export interface Option {
  id: PersonalityType;
  text: string;
}

export interface Question {
  id: number;
  question: string;
  emoji: string;
  options: Option[];
}

export interface ResultContent {
  title: string;
  subtitle: string;
  description: string[];
  emoji: string;
  color: string;
}

export interface TestState {
  currentQuestionIndex: number;
  answers: PersonalityType[];
  result: PersonalityType | null;
}
