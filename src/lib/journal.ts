import type {
  AnalysisResult,
  JournalRecord,
  SampleJournalEntry,
} from "../types";

/**
 * Pure journal rules shared by the main page and its behavior tests.
 */

export const STUDY_STEPS = [
  {
    id: "capture",
    title: "留一张影",
    description: "从相册、桌面，或手边的示例胶卷里，选一张喜欢的照片。",
  },
  {
    id: "notice",
    title: "捉到一个词",
    description: "看看画面里最鲜明的线索，让 AI 把它变成一个入门英文词。",
  },
  {
    id: "keep",
    title: "收进手账",
    description: "读一读例句，听一遍发音，再把想记住的词收藏起来。",
  },
];

/**
 * A completed word moves the path to filing. A loaded photo comes first.
 */
export function getStudyPhase({ hasPhoto = false, hasWord = false } = {}) {
  if (hasWord) return 3;
  if (hasPhoto) return 2;
  return 1;
}

/**
 * Steps are displayed in reading order, with one current step.
 */
export function getStudySteps(phase = 1) {
  return STUDY_STEPS.map((step, index) => {
    const number = index + 1;
    return {
      ...step,
      number,
      status: number < phase ? "done" : number === phase ? "current" : "upcoming",
    };
  });
}

export function getJournalStats(
  history: JournalRecord[] = [],
  now = Date.now()
): { total: number; today: number } {
  const list = Array.isArray(history) ? history : [];
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const dayStart = startOfToday.getTime();
  return {
    total: list.length,
    today: list.filter((item) => Number(item?.timestamp) >= dayStart).length,
  };
}

export function createHistoryRecord(
  result: AnalysisResult,
  imageData: string,
  timestamp = Date.now()
): JournalRecord {
  return {
    ...result,
    imageData,
    timestamp,
    id: `api-${timestamp}`,
  };
}

export function createSampleRecord(
  sample: SampleJournalEntry,
  timestamp = Date.now()
): JournalRecord {
  return {
    ...sample,
    sampleId: sample.id,
    id: `sample-${sample.id}-${timestamp}`,
    timestamp,
    imageData: sample.image,
    isSample: true,
  };
}
