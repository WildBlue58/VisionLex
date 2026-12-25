import { memo, useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { ACCEPTED_IMAGE_FORMATS } from "../../lib/image";
import { Icon } from "../Icons";
import LoadingSpinner from "../LoadingSpinner";
import "./style.css";

/**
 * The viewfinder is one large native upload target. Dragging and clicking
 * reach the same callback, and the image keeps its own aspect ratio box.
 */
interface PictureCardProps {
  imagePreview?: string;
  imageAlt?: string;
  isLoading?: boolean;
  loadingText?: string;
  onImageUpload?: (file: File) => void | Promise<void>;
  onCancel?: () => void;
}

const PictureCard = memo(
  ({
    imagePreview,
    imageAlt,
    isLoading = false,
    loadingText = "正在处理…",
    onImageUpload,
    onCancel,
  }: PictureCardProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const dragDepthRef = useRef(0);
    const [isDragging, setIsDragging] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    useEffect(() => {
      setImageFailed(false);
    }, [imagePreview]);

    const openPicker = useCallback(() => {
      fileInputRef.current?.click();
    }, []);

    const handleInputChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) onImageUpload?.(file);
        event.target.value = "";
      },
      [onImageUpload]
    );

    const handleDragEnter = useCallback((event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      dragDepthRef.current += 1;
      if (event.dataTransfer?.types?.includes("Files")) setIsDragging(true);
    }, []);

    const handleDragOver = useCallback((event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    }, []);

    const handleDragLeave = useCallback((event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) setIsDragging(false);
    }, []);

    const handleDrop = useCallback(
      (event: DragEvent<HTMLElement>) => {
        event.preventDefault();
        dragDepthRef.current = 0;
        setIsDragging(false);
        const file = event.dataTransfer?.files?.[0];
        if (file) onImageUpload?.(file);
      },
      [onImageUpload]
    );

    const hasPhoto = Boolean(imagePreview) && !imageFailed;

    return (
      <section
        className={`viewfinder ${isDragging ? "viewfinder--dragging" : ""}`.trim()}
        aria-label="照片取景器"
        aria-busy={isLoading}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="viewfinder__bar">
          <span className="viewfinder__label">
            <Icon name="aperture" size={20} />
            <span>取景器</span>
            <span className="viewfinder__frame-no" aria-hidden="true">/ FRAME 01</span>
          </span>
          {hasPhoto && !isLoading ? (
            <button type="button" className="viewfinder__change" onClick={openPicker}>
              <Icon name="refresh" size={16} />
              换一张
            </button>
          ) : (
            <span className="viewfinder__meta">自动对焦</span>
          )}
        </div>

        <div className={`viewfinder__stage ${hasPhoto ? "viewfinder__stage--photo" : ""}`.trim()}>
          <input
            ref={fileInputRef}
            id="selectImage"
            type="file"
            accept={ACCEPTED_IMAGE_FORMATS.join(",")}
            onChange={handleInputChange}
            className="visually-hidden"
            tabIndex={-1}
            aria-label="选择一张照片"
          />

          {hasPhoto ? (
            <img
              src={imagePreview}
              alt={imageAlt || "当前选中的学习照片"}
              className="viewfinder__image"
              width="960"
              height="640"
              decoding="async"
              fetchPriority="high"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <>
              <div className="viewfinder__grid" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="viewfinder__empty">
              <span className="viewfinder__camera">
                <Icon name="camera" size={34} />
              </span>
              <h2 className="viewfinder__title">把这一刻，放进取景器</h2>
              <p className="viewfinder__hint">点击或拖拽一张照片到这里</p>
              <button type="button" className="button button--yellow viewfinder__choose" onClick={openPicker}>
                <Icon name="camera" size={20} />
                选择一张照片
              </button>
              <p className="viewfinder__formats">JPG · PNG · WebP · GIF <span>最大 10 MB</span></p>
              </div>
            </>
          )}

          <div className="viewfinder__focus-marks" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          {isLoading && (
            <div className="viewfinder__loading">
              <LoadingSpinner text={loadingText} />
              {onCancel && (
                <button type="button" className="viewfinder__cancel" onClick={onCancel}>
                  取消识别
                </button>
              )}
            </div>
          )}

          {isDragging && (
            <div className="viewfinder__drop" aria-hidden="true">
              <Icon name="camera" size={38} />
              <span>松手，留影</span>
            </div>
          )}
        </div>
      </section>
    );
  }
);

PictureCard.displayName = "PictureCard";

export default PictureCard;
