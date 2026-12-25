import type { JournalRecord } from "../types";

export interface JournalBackup {
  app: "VisionLex";
  version: 1;
  exportedAt: string;
  history: JournalRecord[];
  collection: JournalRecord[];
}

function isRecord(value: unknown): value is JournalRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.timestamp === "number" &&
    Number.isFinite(record.timestamp) &&
    typeof record.representative_word === "string" &&
    record.representative_word.trim().length > 0
  );
}

export function serializeJournalBackup(
  history: JournalRecord[],
  collection: JournalRecord[],
  exportedAt = new Date().toISOString()
): string {
  const backup: JournalBackup = {
    app: "VisionLex",
    version: 1,
    exportedAt,
    history,
    collection,
  };
  return JSON.stringify(backup, null, 2);
}

export function parseJournalBackup(text: string): {
  history: JournalRecord[];
  collection: JournalRecord[];
} {
  let raw: unknown;
  try {
    raw = JSON.parse(text) as unknown;
  } catch {
    throw new Error("备份文件不是有效的 JSON 文件。");
  }
  if (!raw || typeof raw !== "object") {
    throw new Error("这不是有效的 VisionLex 备份。");
  }
  const candidate = raw as Partial<JournalBackup>;
  if (candidate.app !== "VisionLex" || candidate.version !== 1) {
    throw new Error("这不是 VisionLex 当前支持的备份版本。");
  }
  if (
    !Array.isArray(candidate.history) ||
    !Array.isArray(candidate.collection) ||
    !candidate.history.every(isRecord) ||
    !candidate.collection.every(isRecord)
  ) {
    throw new Error("备份内容不完整，手账记录需要包含单词与时间。");
  }
  return { history: candidate.history, collection: candidate.collection };
}
