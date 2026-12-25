import { useCallback, useEffect, useState } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import HistoryPanel from "./components/HistoryPanel";
import { Icon } from "./components/Icons";
import PictureCard from "./components/PictureCard";
import { ToastContainer } from "./components/Toast";
import { CollectionDialog } from "./components/WordCollection";
import WordNote from "./components/WordNote";
import { SAMPLE_JOURNAL } from "./data/sampleJournal";
import { AppProvider } from "./contexts/AppContext";
import { useAIAnalysis } from "./hooks/useAIAnalysis";
import { useAudio } from "./hooks/useAudio";
import { useImageUpload } from "./hooks/useImageUpload";
import { useLearningHistory, useWordCollection } from "./hooks/useLocalStorage";
import {
  createHistoryRecord,
  createSampleRecord,
  getJournalStats,
  getStudyPhase,
  getStudySteps,
} from "./lib/journal";
import type {
  JournalRecord,
  SampleJournalEntry,
  ShowToast,
  ToastMessage,
} from "./types";
import "./App.css";

const SERVICES = {
  analysis: Boolean(import.meta.env.VITE_KIMI_API_KEY),
  audio: Boolean(
    import.meta.env.VITE_AUDIO_ACCESS_TOKEN &&
      import.meta.env.VITE_AUDIO_APP_ID &&
      import.meta.env.VITE_AUDIO_CLUSTER_ID &&
      import.meta.env.VITE_AUDIO_VOICE_NAME
  ),
};

const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function AppContent({ showToast }: { showToast: ShowToast }) {
  const [wordData, setWordData] = useState<JournalRecord | null>(null);
  const [detailExpand, setDetailExpand] = useState(false);
  const [setupNotice, setSetupNotice] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);

  const {
    imagePreview,
    uploadError,
    isUploading,
    handleImageUpload,
    resetUpload,
  } = useImageUpload();
  const {
    isAnalyzing,
    analysisError,
    analyzeImage,
    cancelAnalysis,
    resetAnalysis,
  } = useAIAnalysis();
  const {
    audioUrl,
    isGenerating: isGeneratingAudio,
    audioError,
    generateAudioUrl,
    playAudio,
    stopAudio,
    isPlaying,
    cleanup: cleanupAudio,
  } = useAudio();
  const { history, addHistory } = useLearningHistory();
  const { collection } = useWordCollection();

  useEffect(() => () => cleanupAudio(), [cleanupAudio]);

  const analyzeAndKeep = useCallback(
    async (imageData: string) => {
      const result = await analyzeImage(imageData);
      if (!result) return;

      const record = createHistoryRecord(result, imageData);
      setWordData(record);
      setDetailExpand(false);
      addHistory(record);
      showToast("已经认出这个词，读一读例句吧。", "success", 2600);

      if (record.example_sentence && SERVICES.audio) {
        const url = await generateAudioUrl(record.example_sentence);
        if (!url) {
          showToast("语音这次没有准备好，文字仍可正常学习。", "warning", 3200);
        }
      }
    },
    [addHistory, analyzeImage, generateAudioUrl, showToast]
  );

  const handleUpload = useCallback(
    async (file: File) => {
      setSetupNotice("");
      const imageData = await handleImageUpload(file);
      if (!imageData) return;

      cleanupAudio();
      resetAnalysis();
      setWordData(null);
      setDetailExpand(false);

      if (!SERVICES.analysis) {
        setSetupNotice(
          "照片已经放进取景器。本机还没有配置识图服务，添加 VITE_KIMI_API_KEY 并重启后就能分析，也可以先挑一张示例照片体验完整手账。"
        );
        return;
      }
      await analyzeAndKeep(imageData);
    },
    [analyzeAndKeep, cleanupAudio, handleImageUpload, resetAnalysis]
  );

  const handleRetryAnalysis = useCallback(async () => {
    if (!imagePreview) return;
    cleanupAudio();
    resetAnalysis();
    setWordData(null);
    setDetailExpand(false);
    if (!SERVICES.analysis) {
      setSetupNotice("请先配置 VITE_KIMI_API_KEY，再重新识别这张照片。");
      return;
    }
    await analyzeAndKeep(imagePreview);
  }, [analyzeAndKeep, cleanupAudio, imagePreview, resetAnalysis]);

  const handleUseSample = useCallback(
    (sample: SampleJournalEntry) => {
      cleanupAudio();
      resetAnalysis();
      resetUpload();
      setSetupNotice("");
      const record = createSampleRecord(sample);
      setWordData(record);
      setDetailExpand(false);
      addHistory(record);
      showToast("翻到一页示例手账，跟着例句读一遍。", "success", 2600);
    },
    [addHistory, cleanupAudio, resetAnalysis, resetUpload, showToast]
  );

  const handleSelectHistoryItem = useCallback(
    (item: JournalRecord) => {
      cleanupAudio();
      resetAnalysis();
      resetUpload();
      setSetupNotice("");
      setWordData(item);
      setDetailExpand(false);
      showToast("已翻到这一页学习记录。", "info", 2200);
    },
    [cleanupAudio, resetAnalysis, resetUpload, showToast]
  );

  const handlePlayAudio = useCallback(() => {
    if (isPlaying) stopAudio();
    else playAudio();
  }, [isPlaying, playAudio, stopAudio]);

  const handleCollectToggle = useCallback(
    (collected: boolean) => {
      showToast(
        collected ? "这个词已经收进生词本。" : "已从生词本移除。",
        "success",
        2200
      );
    },
    [showToast]
  );

  const closeHistory = useCallback(() => setHistoryOpen(false), []);
  const closeCollection = useCallback(() => setCollectionOpen(false), []);

  const photoBusy = isUploading || isAnalyzing;
  const currentImagePreview = wordData?.imageData || imagePreview || "";
  const hasPhoto = Boolean(currentImagePreview);
  const hasWord = Boolean(wordData) && !photoBusy;
  const phase = getStudyPhase({ hasPhoto, hasWord });
  const studySteps = getStudySteps(phase);
  const stats = getJournalStats(history);
  const now = new Date();
  const dateLabel = `${now.getMonth() + 1}月${now.getDate()}日 · ${WEEKDAYS[now.getDay()]}`;
  const loadingText = isUploading
    ? "正在把照片放进取景器…"
    : isAnalyzing
      ? "正在替画面找一个英文词…"
      : "正在准备…";
  const activeError = uploadError || analysisError;
  const imageAlt = wordData
    ? wordData.imageAlt || `用于学习 ${wordData.representative_word} 的照片`
    : "已选择、等待学习的照片";

  return (
    <>
      <a className="skip-link" href="#journal-main">跳到学习内容</a>
      <div className="app-shell">
        <header className="site-header">
          <a className="brand" href="#journal-main" aria-label="VisionLex 图词，回到学习页面">
            <span className="brand__mark" aria-hidden="true">
              <Icon name="camera" size={25} strokeWidth={1.9} />
            </span>
            <span className="brand__name">
              VisionLex
              <span className="brand__cn">图词</span>
            </span>
          </a>
          <p className="site-header__line">把日常，拍成一本英文手账。</p>
          <div className="date-chip">
            <span className="date-chip__dot" aria-hidden="true" />
            <span>{dateLabel}</span>
            <span className="date-chip__page" aria-hidden="true">PAGE 01</span>
          </div>
        </header>

        <main className="workspace" id="journal-main">
          <div className="journal-column">
            <section className="hero" aria-labelledby="hero-title">
              <div className="hero__title-wrap">
                <h1 id="hero-title" className="hero__title">
                  <span>一张照片，</span>
                  <span>学一个词。</span>
                </h1>
                <span className="hero__note" aria-hidden="true">take a closer look.</span>
              </div>
              <p className="hero__copy">
                拍下眼前的风景、咖啡或小猫。让 VisionLex 从画面里挑出一个好记的英文词，配上例句，留在你的学习手账里。
              </p>
            </section>

            <PictureCard
              imagePreview={currentImagePreview}
              imageAlt={imageAlt}
              isLoading={photoBusy}
              loadingText={loadingText}
              onImageUpload={handleUpload}
              onCancel={isAnalyzing ? cancelAnalysis : undefined}
            />

            {activeError && !photoBusy && (
              <div className="journal-notice journal-notice--error" role="alert">
                <span className="journal-notice__icon">
                  <Icon name="alert" size={21} />
                </span>
                <p>{activeError}</p>
                {analysisError && imagePreview && SERVICES.analysis && (
                  <button type="button" className="button button--small button--outline" onClick={handleRetryAnalysis}>
                    <Icon name="refresh" size={17} />
                    重新分析
                  </button>
                )}
              </div>
            )}

            {setupNotice && !photoBusy && (
              <div className="journal-notice journal-notice--setup" role="status">
                <span className="journal-notice__icon">
                  <Icon name="spark" size={21} />
                </span>
                <p>{setupNotice}</p>
              </div>
            )}

            {wordData && !photoBusy && (
              <WordNote
                record={wordData}
                expanded={detailExpand}
                onToggleDetails={() => setDetailExpand((expanded) => !expanded)}
                onPlayAudio={handlePlayAudio}
                isPlaying={isPlaying}
                audioReady={Boolean(audioUrl)}
                isAudioLoading={isGeneratingAudio}
                audioError={audioError}
                audioConfigured={SERVICES.audio}
                onCollectToggle={handleCollectToggle}
              />
            )}

            <section className="film-strip" aria-labelledby="film-title">
              <div className="film-strip__intro">
                <h2 id="film-title" className="film-strip__title">
                  手边没有照片？<span>从示例胶卷挑一张。</span>
                </h2>
                <p>内置示例 · 不调用在线服务</p>
              </div>
              <ul className="film-strip__roll">
                {SAMPLE_JOURNAL.map((sample, index) => (
                  <li key={sample.id}>
                    <button
                      type="button"
                      className={`film-frame ${wordData?.sampleId === sample.id && hasWord ? "film-frame--active" : ""}`.trim()}
                      onClick={() => handleUseSample(sample)}
                      aria-pressed={wordData?.sampleId === sample.id && hasWord}
                    >
                      <img src={sample.image} alt="" width="960" height="640" loading="lazy" decoding="async" />
                      <span className="film-frame__label">
                        <span className="film-frame__no" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{sample.name}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <footer className="paper-footer">
              <span>VisionLex 图词</span>
              <span>把日常拍成英文手账</span>
            </footer>
          </div>

          <aside className="ledger" aria-labelledby="ledger-title">
            <div className="ledger__heading">
              <div className="ledger__title-row">
                <span className="ledger__star" aria-hidden="true">
                  <Icon name="aperture" size={23} />
                </span>
                <h2 id="ledger-title">这一页，怎么学？</h2>
              </div>
              <p>跟着取景器走三步，每次只记住眼前的一个词。</p>
            </div>

            <ol className="study-path" aria-label="学习步骤">
              {studySteps.map((step, index) => (
                <li key={step.id} className={`study-step study-step--${step.status}`}>
                  {index < studySteps.length - 1 && (
                    <span className="study-step__line" aria-hidden="true" />
                  )}
                  <span className="study-step__node" aria-hidden="true">
                    {step.status === "done" ? (
                      <Icon name="check" size={20} strokeWidth={2.2} />
                    ) : (
                      step.number
                    )}
                  </span>
                  <div className="study-step__body">
                    <div className="study-step__heading">
                      <h3>{step.title}</h3>
                      {step.status === "current" && <span className="study-step__state">正在进行</span>}
                      {step.status === "done" && <span className="study-step__state study-step__state--done">已完成</span>}
                    </div>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <section className="ledger-stats" aria-labelledby="stats-title">
              <div className="ledger-stats__heading">
                <h3 id="stats-title">手账进度</h3>
                <span>每一页都算数</span>
              </div>
              <dl className="stat-grid">
                <div className="stat">
                  <dt>今日新词</dt>
                  <dd>{stats.today}</dd>
                </div>
                <div className="stat">
                  <dt>累计学习</dt>
                  <dd>{stats.total}</dd>
                </div>
                <div className="stat">
                  <dt>收藏生词</dt>
                  <dd>{collection.length}</dd>
                </div>
              </dl>
            </section>

            <div className="ledger__actions">
              <button
                type="button"
                className="button button--yellow ledger__action"
                onClick={() => setHistoryOpen(true)}
              >
                <span className="ledger__action-label">
                  <Icon name="book" size={20} />
                  翻开学习手账
                </span>
                <span className="ledger__count">{stats.total}</span>
              </button>
              <button
                type="button"
                className="button button--on-dark ledger__action"
                onClick={() => setCollectionOpen(true)}
              >
                <span className="ledger__action-label">
                  <Icon name="star" size={19} />
                  我的生词本
                </span>
                <span className="ledger__count">{collection.length}</span>
              </button>
            </div>

            <p className="ledger__footnote">
              <Icon name="lock" size={15} />
              学习记录与收藏只保存在这台设备
            </p>
          </aside>
        </main>
      </div>

      <HistoryPanel
        open={historyOpen}
        onClose={closeHistory}
        onSelectItem={handleSelectHistoryItem}
        onNotify={showToast}
      />
      <CollectionDialog open={collectionOpen} onClose={closeCollection} />
    </>
  );
}

function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast: ShowToast = useCallback((message, type = "info", duration = 3000) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((previous) => [...previous, { id, message, type, duration }]);
  }, []);

  const hideToast = useCallback((id: string) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ErrorBoundary>
      <AppProvider>
        <AppToastBridge showToast={showToast} hideToast={hideToast} toasts={toasts} />
      </AppProvider>
    </ErrorBoundary>
  );
}

interface AppToastBridgeProps {
  showToast: ShowToast;
  hideToast: (id: string) => void;
  toasts: ToastMessage[];
}

function AppToastBridge({ showToast, hideToast, toasts }: AppToastBridgeProps) {
  return (
    <>
      <AppContent showToast={showToast} />
      <ToastContainer toasts={toasts} onClose={hideToast} />
    </>
  );
}

export default App;
