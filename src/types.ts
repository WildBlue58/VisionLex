export type ToastType = "info" | "success" | "warning" | "error";

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
  duration: number;
}

export type ShowToast = (
  message: string,
  type?: ToastType,
  duration?: number
) => void;

export interface AnalysisResult {
  representative_word: string;
  example_sentence?: string;
  image_discription?: string;
  explanation?: string;
  explanations?: string[];
  explanation_replys?: string[];
}

export interface JournalRecord extends AnalysisResult, Record<string, unknown> {
  id: string;
  timestamp: number;
  imageData?: string;
  isSample?: boolean;
  sampleId?: string;
  imageAlt?: string;
  collectedAt?: number;
}

export interface SampleJournalEntry extends AnalysisResult {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  creditUrl: string;
  representative_word: string;
  example_sentence: string;
  image_discription: string;
  explanations: string[];
  explanation_replys: string[];
}
