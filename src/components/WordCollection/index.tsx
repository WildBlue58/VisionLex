import { memo, useId } from "react";
import { useWordCollection } from "../../hooks/useLocalStorage";
import { useNativeDialog } from "../../hooks/useNativeDialog";
import { Icon } from "../Icons";
import type { JournalRecord } from "../../types";
import "./style.css";

interface CollectButtonProps {
  wordData?: JournalRecord | null;
  size?: "sm" | "md";
  onToggle?: (collected: boolean) => void;
}

const CollectButton = memo(({ wordData, size = "md", onToggle }: CollectButtonProps) => {
  const { isCollected, toggleCollection } = useWordCollection();
  if (!wordData?.representative_word) return null;
  const collected = isCollected(wordData.representative_word);

  const handleClick = () => {
    const nextValue = toggleCollection(wordData);
    onToggle?.(nextValue);
  };

  return (
    <button
      type="button"
      className={`collect-button collect-button--${size} ${collected ? "collect-button--active" : ""}`.trim()}
      onClick={handleClick}
      aria-pressed={collected}
    >
      <Icon name="star" size={19} filled={collected} />
      <span>{collected ? "已收藏" : "收藏这个词"}</span>
    </button>
  );
});

CollectButton.displayName = "CollectButton";

export const CollectionList = memo(() => {
  const { collection, removeFromCollection } = useWordCollection();

  if (collection.length === 0) {
    return (
      <div className="dialog-empty">
        <span className="dialog-empty__icon">
          <Icon name="star" size={30} />
        </span>
        <h3>还没有收藏的单词</h3>
        <p>读完一张学习便笺，点一下“收藏这个词”，它就会留在这里。</p>
      </div>
    );
  }

  return (
    <ul className="saved-list">
      {collection.map((item) => (
        <li key={item.representative_word} className="saved-row">
          <div className="saved-row__body">
            <h3 lang="en" className="saved-row__word">{item.representative_word}</h3>
            {item.example_sentence && (
              <p lang="en" className="saved-row__sentence">{item.example_sentence}</p>
            )}
            {item.isSample && <span className="tag tag--quiet">来自示例便笺</span>}
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={() => removeFromCollection(item.representative_word)}
            aria-label={`从生词本移除 ${item.representative_word}`}
          >
            <Icon name="trash" size={19} />
          </button>
        </li>
      ))}
    </ul>
  );
});

CollectionList.displayName = "CollectionList";

interface CollectionDialogProps {
  open: boolean;
  onClose: () => void;
}

export const CollectionDialog = memo(({ open, onClose }: CollectionDialogProps) => {
  const { collection } = useWordCollection();
  const titleId = useId();
  const descriptionId = useId();
  const { dialogRef, closeDialog, handleBackdropClick } = useNativeDialog(open, onClose);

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
          <h2 id={titleId} className="journal-dialog__title">我的生词本</h2>
          <p id={descriptionId} className="journal-dialog__subtitle">
            {collection.length > 0
              ? `已经收好 ${collection.length} 个词，偶尔回来读一遍。`
              : "把想记住的词，单独贴在手账的这一页。"}
          </p>
        </div>
        <button type="button" className="icon-button" onClick={closeDialog} aria-label="关闭生词本">
          <Icon name="close" size={22} />
        </button>
      </div>
      <div className="journal-dialog__body">
        <CollectionList />
      </div>
    </dialog>
  );
});

CollectionDialog.displayName = "CollectionDialog";

export default CollectButton;
