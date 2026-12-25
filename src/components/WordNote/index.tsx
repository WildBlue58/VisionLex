import { memo, useId, useState } from "react";
import { Icon } from "../Icons";
import CollectButton from "../WordCollection";
import type { JournalRecord } from "../../types";
import "./style.css";

/**
 * The learning note sits directly beneath the photo it describes.
 */
interface WordNoteProps {
  record: JournalRecord;
  expanded: boolean;
  onToggleDetails: () => void;
  onPlayAudio: () => void;
  isPlaying: boolean;
  audioReady: boolean;
  isAudioLoading: boolean;
  audioError: string | null;
  audioConfigured: boolean;
  onCollectToggle?: (collected: boolean) => void;
}

const WordNote = memo(
  ({
    record,
    expanded,
    onToggleDetails,
    onPlayAudio,
    isPlaying,
    audioReady,
    isAudioLoading,
    audioError,
    audioConfigured,
    onCollectToggle,
  }: WordNoteProps) => {
    const titleId = useId();
    const detailsId = useId();
    const [recallActive, setRecallActive] = useState(false);
    const explanations = Array.isArray(record.explanations) ? record.explanations : [];
    const replies = Array.isArray(record.explanation_replys) ? record.explanation_replys : [];
    const hasDetails = explanations.length > 0 || replies.length > 0;
    const word = record.representative_word;
    const audioHelp = isAudioLoading
      ? "正在准备语音…"
      : audioReady
        ? isPlaying
          ? "正在播放，跟着读一遍。"
          : "点击播放整句。"
        : audioError
          ? "音频暂不可用，文字仍可正常学习。"
          : audioConfigured
            ? "这一页还没有生成音频。"
            : "本机未配置语音。";

    return (
      <article className="word-note" aria-labelledby={titleId}>
        <div className="word-note__main">
          <div className="word-note__word-block">
            <div className="word-note__tags">
              <span className="tag tag--yellow">入门词 · A1–A2</span>
              {record.isSample && (
                <span className="tag tag--outline">示例便笺 · 内置照片</span>
              )}
            </div>
            <h2 id={titleId} className="word-note__word" lang="en">{word}</h2>
            <div className="word-note__listen">
              <button
                type="button"
                className="word-note__audio"
                onClick={onPlayAudio}
                disabled={!audioReady || isAudioLoading}
              >
                <Icon name="volume" size={19} />
                {isAudioLoading ? "正在准备…" : isPlaying ? "停止朗读" : "听一遍例句"}
              </button>
              <span className="word-note__audio-help" aria-live="polite">{audioHelp}</span>
            </div>
          </div>

          <div className="word-note__example-area">
            {recallActive ? (
              <div className="word-note__recall-prompt" role="status">
                <p>
                  先不看例句。看着照片，试着用
                  <strong lang="en"> {word} </strong>
                  说一句完整的话。
                </p>
              </div>
            ) : (
              <blockquote className="word-note__example">
                <p lang="en">{record.example_sentence}</p>
              </blockquote>
            )}
            <button
              type="button"
              className="word-note__recall-toggle"
              aria-pressed={recallActive}
              onClick={() => setRecallActive((active) => !active)}
            >
              <Icon name={recallActive ? "eye" : "eyeOff"} size={17} />
              {recallActive ? "揭晓例句" : "遮住例句，试着自己说"}
            </button>
          </div>
        </div>

        {record.image_discription && (
          <p className="word-note__caption">
            <span>镜头里</span>
            <span lang="en">{record.image_discription}</span>
          </p>
        )}

        <div className="word-note__footer">
          {hasDetails ? (
            <button
              type="button"
              className="word-note__toggle"
              onClick={onToggleDetails}
              aria-expanded={expanded}
              aria-controls={detailsId}
            >
              <Icon name="book" size={19} />
              {expanded ? "收起这一页" : "再读一点"}
              <Icon name="arrowDown" size={17} className="word-note__toggle-arrow" />
            </button>
          ) : (
            <span />
          )}
          <CollectButton wordData={record} onToggle={onCollectToggle} />
        </div>

        {hasDetails && expanded && (
          <div id={detailsId} className="word-note__details">
            {explanations.length > 0 && (
              <div className="word-note__explanation">
                <h3>照片里的线索</h3>
                {explanations.map((line, index) => (
                  <p key={`${index}-${line.slice(0, 12)}`} lang="en">{line}</p>
                ))}
              </div>
            )}
            {replies.length > 0 && (
              <div className="word-note__replies">
                <h3>也可以这样回答</h3>
                <ul>
                  {replies.map((reply, index) => (
                    <li key={`${index}-${reply.slice(0, 12)}`} lang="en">
                      <span aria-hidden="true">“</span>{reply}<span aria-hidden="true">”</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </article>
    );
  }
);

WordNote.displayName = "WordNote";

export default WordNote;
