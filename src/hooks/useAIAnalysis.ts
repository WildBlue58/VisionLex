import { useState, useCallback, useRef, useEffect } from "react";
import { API_CONFIG, AI_PROMPT, ERROR_MESSAGES } from "../constants/index";
import type { AnalysisResult } from "../types";

interface UseAIAnalysisResult {
  isAnalyzing: boolean;
  analysisError: string | null;
  analysisResult: AnalysisResult | null;
  analyzeImage: (imageData: string) => Promise<AnalysisResult | null>;
  cancelAnalysis: () => void;
  resetAnalysis: () => void;
}

interface MoonshotResponse {
  choices?: Array<{ message?: { content?: string } }>;
  error?: { message?: string };
}

export function useAIAnalysis(): UseAIAnalysisResult {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const cancelledByUserRef = useRef(false);
  const requestIdRef = useRef(0);

  const analyzeImage = useCallback(async (imageData: string) => {
    if (!imageData) {
      setAnalysisError("请先上传图片");
      return null;
    }

    const requestId = ++requestIdRef.current;
    const controller = new AbortController();
    abortControllerRef.current = controller;
    cancelledByUserRef.current = false;
    setIsAnalyzing(true);
    setAnalysisError(null);
    setAnalysisResult(null);

    const timeoutId = window.setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(API_CONFIG.MOONSHOT_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_KIMI_API_KEY}`,
        },
        body: JSON.stringify({
          model: API_CONFIG.MOONSHOT_MODEL,
          messages: [
            {
              role: "user",
              content: [
                { type: "image_url", image_url: { url: imageData } },
                { type: "text", text: AI_PROMPT },
              ],
            },
          ],
          response_format: { type: "json_object" },
          thinking: { type: "disabled" },
          stream: false,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => ({}))) as MoonshotResponse;
        console.error("AI API 错误:", errorData);
        throw new Error(errorData.error?.message || ERROR_MESSAGES.API_ERROR);
      }

      const data = (await response.json()) as MoonshotResponse;
      const content = data.choices?.[0]?.message?.content;
      if (!content) {
        console.error("AI 响应格式错误:", data);
        throw new Error(ERROR_MESSAGES.JSON_PARSE_ERROR);
      }

      let parsedData: Partial<AnalysisResult>;
      try {
        const normalizedContent = content
          .trim()
          .replace(/^```(?:json)?\s*/i, "")
          .replace(/\s*```$/, "")
          .trim();
        parsedData = JSON.parse(normalizedContent) as Partial<AnalysisResult>;
      } catch (parseError) {
        console.error("JSON 解析错误:", parseError);
        throw new Error(ERROR_MESSAGES.JSON_PARSE_ERROR);
      }

      if (typeof parsedData.representative_word !== "string" || !parsedData.representative_word) {
        console.error("AI 返回数据格式错误:", parsedData);
        throw new Error("AI 返回的数据格式不正确");
      }

      const explanations =
        typeof parsedData.explanation === "string"
          ? parsedData.explanation.split("\n").filter((line) => line.trim())
          : [];
      const result: AnalysisResult = {
        ...parsedData,
        representative_word: parsedData.representative_word,
        explanations,
      };

      if (requestId !== requestIdRef.current) return null;
      setAnalysisResult(result);
      setIsAnalyzing(false);
      return result;
    } catch (error: unknown) {
      if (requestId !== requestIdRef.current) return null;
      let errorMessage: string;
      if (cancelledByUserRef.current) {
        errorMessage = ERROR_MESSAGES.REQUEST_CANCELLED;
      } else if (error instanceof DOMException && error.name === "AbortError") {
        errorMessage = ERROR_MESSAGES.REQUEST_TIMEOUT;
      } else if (error instanceof Error) {
        errorMessage = error.message || ERROR_MESSAGES.API_ERROR;
      } else {
        errorMessage = ERROR_MESSAGES.API_ERROR;
      }
      setAnalysisError(errorMessage);
      setIsAnalyzing(false);
      return null;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  const cancelAnalysis = useCallback(() => {
    if (abortControllerRef.current) {
      cancelledByUserRef.current = true;
      abortControllerRef.current.abort();
      setIsAnalyzing(false);
      setAnalysisError(ERROR_MESSAGES.REQUEST_CANCELLED);
    }
  }, []);

  const resetAnalysis = useCallback(() => {
    requestIdRef.current += 1;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsAnalyzing(false);
    setAnalysisError(null);
    setAnalysisResult(null);
  }, []);

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      abortControllerRef.current?.abort();
    };
  }, []);

  return {
    isAnalyzing,
    analysisError,
    analysisResult,
    analyzeImage,
    cancelAnalysis,
    resetAnalysis,
  };
}
