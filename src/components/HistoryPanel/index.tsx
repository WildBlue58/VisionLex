import { memo, useId, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useLearningHistory, useWordCollection } from "../../hooks/useLocalStorage";
import { useNativeDialog } from "../../hooks/useNativeDialog";
import {
  parseJournalBackup,
  serializeJournalBackup,
} from "../../lib/backup";
import { downloadFile, formatRelativeTime } from "../../lib/utils";
import { Icon } from "../Icons";
import type { JournalRecord, ShowToast } from "../../types";
import "./style.css";

interface HistoryPanelProps {
  open: boolean;
  onClose: () => void;
  onSelectItem?: (item: JournalRecord) => void;
  onNotify?: ShowToast;
}

const HistoryPanel = memo(({ open, onClose, onSelectItem, onNotify }: HistoryPanelProps) => {
  const { history, removeHistory, clearHistory, replaceHistory } = useLearningHistory();
  const { collection, replaceCollection } = useWordCollection();
  const backupInputRef = useRef<HTMLInputElement>(null);
  const [backupStatus, setBackupStatus] = useState("");
  const titleId = useId();
  const descriptionId = useId();
  const { dialogRef, closeDialog, handleBackdropClick } = useNativeDialog(open, onClose);

  const handleClearAll = () => {
    if (history.length === 0) return;
    const confirmed = window.confirm("确定要清空全部学习手账吗？收藏的生词不会受影响。");
    if (confirmed) clearHistory();
  };

  const handleSelect = (item: JournalRecord) => {
    onSelectItem?.(item);
    closeDialog();
  };

  const handleExport = () => {
    try {
      const content = serializeJournalBackup(history, collection);
      const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
      const date = new Date().toISOString().slice(0, 10);
      downloadFile(url, `visionlex-journal-${date}.json`);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setBackupStatus("备份已导出，包含手账与生词本。");
      onNotify?.("备份已导出，可以把它收在你的文件里。", "success", 2800);
    } catch {
      const message = "这次没有导出成功，请稍后再试。";
      setBackupStatus(message);
      onNotify?.(message, "error", 4000);
    }
  };

  const handleRestoreFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 8 * 1024 * 1024) {
        throw new Error("备份文件超过 8 MB，无法在这台设备上恢复。");
      }
      const backup = parseJournalBackup(await file.text());
      const confirmed = window.confirm(
        `将用备份替换当前的 ${history.length} 条手账记录和 ${collection.length} 个生词，确定继续吗？`
      );
      if (!confirmed) {
        setBackupStatus("已取消恢复，现有手账没有改变。");
        return;
      }
      replaceHistory(backup.history);
      replaceCollection(backup.collection);
      const message = `已恢复 ${backup.history.length} 条手账记录和 ${backup.collection.length} 个生词。`;
      setBackupStatus(message);
      onNotify?.(message, "success", 3200);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "备份文件无法读取。";
      setBackupStatus(message);
      onNotify?.(message, "error", 4500);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="journal-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClick={handleBackdropClick}
    >
      <div className="journal-dialog__header">
        <div>
          <h2 id={titleId} className="journal-dialog__title">学习手账</h2>
          <p id={descriptionId} className="journal-dialog__subtitle">
            {history.length > 0
              ? `一共留下 ${history.length} 页学习记录，选一页就能重新翻看。`
              : "每读懂一张照片，这里就多一页可以回看的笔记。"}
          </p>
        </div>
        <button type="button" className="icon-button" onClick={closeDialog} aria-label="关闭学习手账">
          <Icon name="close" size={22} />
        </button>
      </div>

      <div className="journal-dialog__body">
        {history.length === 0 ? (
          <div className="dialog-empty">
            <span className="dialog-empty__icon">
              <Icon name="book" size={32} />
            </span>
            <h3>手账还是空白的</h3>
            <p>选一张照片，认出第一个单词。学习过的内容会留在这里，明天也还能翻到。</p>
          </div>
        ) : (
          <ul className="history-list">
            {history.map((item) => {
              const word = item.representative_word || "未命名单词";
              return (
                <li key={item.id} className="history-row">
                  <button
                    type="button"
                    className="history-row__select"
                    onClick={() => handleSelect(item)}
                  >
                    <span className="history-row__thumb" aria-hidden="true">
                      {item.imageData ? (
                        <img src={item.imageData} alt="" width="64" height="64" loading="lazy" decoding="async" />
                      ) : (
                        <Icon name="camera" size={24} />
                      )}
                    </span>
                    <span className="history-row__body">
                      <span className="history-row__word-line">
                        <span lang="en" className="history-row__word">{word}</span>
                        {item.isSample && <span className="tag tag--quiet">示例</span>}
                      </span>
                      {item.example_sentence && (
                        <span lang="en" className="history-row__sentence">{item.example_sentence}</span>
                      )}
                      <span className="history-row__time">
                        <Icon name="clock" size={14} />
                        {formatRelativeTime(item.timestamp)}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="icon-button history-row__remove"
                    onClick={() => removeHistory(item.id)}
                    aria-label={`删除 ${word} 的记录`}
                  >
                    <Icon name="trash" size={18} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="journal-dialog__footer">
        <div className="journal-dialog__backup">
          <button
            type="button"
            className="button button--small button--outline"
            onClick={handleExport}
            disabled={history.length === 0 && collection.length === 0}
          >
            <Icon name="download" size={16} />
            导出备份
          </button>
          <button
            type="button"
            className="button button--small button--outline"
            onClick={() => backupInputRef.current?.click()}
          >
            <Icon name="upload" size={16} />
            恢复备份
          </button>
          <input
            ref={backupInputRef}
            type="file"
            accept=".json,application/json"
            className="visually-hidden"
            tabIndex={-1}
            aria-label="选择 VisionLex 备份文件"
            onChange={handleRestoreFile}
          />
        </div>
        {history.length > 0 && (
          <button type="button" className="button button--text-danger" onClick={handleClearAll}>
            清空全部记录
          </button>
        )}
      </div>
      {backupStatus && (
        <p className="journal-dialog__backup-status" role="status" aria-live="polite">
          {backupStatus}
        </p>
      )}
    </dialog>
  );
});

HistoryPanel.displayName = "HistoryPanel";

export default HistoryPanel;
