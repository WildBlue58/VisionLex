import { useState, useCallback, useRef, useEffect } from "react";
import { generateAudio } from "../lib/audio";
import { ERROR_MESSAGES } from "../constants/index";

interface UseAudioResult {
  audioUrl: string;
  isGenerating: boolean;
  audioError: string | null;
  isPlaying: boolean;
  generateAudioUrl: (text: string) => Promise<string | null>;
  playAudio: () => void;
  stopAudio: () => void;
  cleanup: () => void;
}

export function useAudio(): UseAudioResult {
  const [audioUrl, setAudioUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef("");

  const generateAudioUrl = useCallback(async (text: string) => {
    if (!text.trim()) {
      setAudioError("文本不能为空");
      return null;
    }

    setIsGenerating(true);
    setAudioError(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    try {
      const url = await generateAudio(text);
      if (!url) throw new Error(ERROR_MESSAGES.AUDIO_GENERATION_FAILED);
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = url;
      setAudioUrl(url);
      setIsGenerating(false);
      return url;
    } catch (error: unknown) {
      console.error("音频生成错误:", error);
      setAudioError(error instanceof Error ? error.message : ERROR_MESSAGES.AUDIO_GENERATION_FAILED);
      setIsGenerating(false);
      return null;
    }
  }, []);

  const playAudio = useCallback(() => {
    if (!audioUrl) {
      setAudioError("音频未准备好");
      return;
    }

    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onplay = () => setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setAudioError("音频播放失败");
        setIsPlaying(false);
      };
      audio.play().catch(() => {
        setAudioError("无法播放音频");
        setIsPlaying(false);
      });
    } catch (error: unknown) {
      console.error("播放音频错误:", error);
      setAudioError("音频播放失败");
    }
  }, [audioUrl]);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, []);

  const cleanup = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = "";
    setAudioUrl("");
    setIsPlaying(false);
    setAudioError(null);
  }, []);

  useEffect(() => () => {
    audioRef.current?.pause();
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
  }, []);

  return {
    audioUrl,
    isGenerating,
    audioError,
    isPlaying,
    generateAudioUrl,
    playAudio,
    stopAudio,
    cleanup,
  };
}
