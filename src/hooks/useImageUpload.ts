import { useState, useCallback } from "react";
import {
  ERROR_MESSAGES,
} from "../constants/index";
import { validateImageFile } from "../lib/image";
export interface ImageUploadState {
  imagePreview: string;
  uploadError: string | null;
  isUploading: boolean;
  handleImageUpload: (file: File | null | undefined) => Promise<string | null>;
  resetUpload: () => void;
}

/**
 * 图片上传 Hook
 * 处理图片选择、验证和转换为 base64
 */
export function useImageUpload(): ImageUploadState {
  const [imagePreview, setImagePreview] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  /**
   * 压缩图片
   */
  const compressImage = useCallback((file: File, maxWidth = 1920, quality = 0.8): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          // 计算新尺寸
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("无法读取图片画布"));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);

          // 转换为 base64
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error("无法压缩图片"));
                return;
              }
              const reader = new FileReader();
              reader.onload = () => {
                if (typeof reader.result === "string") resolve(reader.result);
                else reject(new Error("无法读取压缩结果"));
              };
              reader.onerror = reject;
              reader.readAsDataURL(blob);
            },
            "image/jpeg",
            quality
          );
        };
        img.onerror = reject;
        if (typeof reader.result === "string") img.src = reader.result;
        else reject(new Error("无法读取图片数据"));
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }, []);

  /**
   * 验证图片
   */
  /**
   * 处理图片上传
   */
  const handleImageUpload = useCallback(
    async (file: File | null | undefined) => {
      if (!file) {
        setUploadError(null);
        return null;
      }

      setIsUploading(true);
      setUploadError(null);

      try {
        // 验证图片
        const validation = validateImageFile(file);
        if (!validation.valid) {
          setUploadError(validation.error ?? ERROR_MESSAGES.INVALID_IMAGE_FORMAT);
          setIsUploading(false);
          return null;
        }

        // 压缩图片（如果大于 2MB）
        let imageData;
        if (file.size > 2 * 1024 * 1024) {
          imageData = await compressImage(file);
        } else {
          // 直接转换为 base64
          imageData = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result === "string") resolve(reader.result);
              else reject(new Error("无法读取图片数据"));
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        }

        setImagePreview(imageData);
        setIsUploading(false);
        return imageData;
      } catch (error) {
        console.error("图片上传错误:", error);
        setUploadError(error instanceof Error ? error.message : ERROR_MESSAGES.UNKNOWN_ERROR);
        setIsUploading(false);
        return null;
      }
    },
    [compressImage]
  );

  /**
   * 重置上传状态
   */
  const resetUpload = useCallback(() => {
    setImagePreview("");
    setUploadError(null);
    setIsUploading(false);
  }, []);

  return {
    imagePreview,
    uploadError,
    isUploading,
    handleImageUpload,
    resetUpload,
  };
}
