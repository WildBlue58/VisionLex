interface AudioAPIResponse {
  data?: string;
  message?: string;
}

function getAudioUrl(base64Data: string): string {
  try {
    const binary = atob(base64Data);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    const blob = new Blob([bytes], { type: "audio/mp3" });
    return URL.createObjectURL(blob);
  } catch (error: unknown) {
    console.error("Base64 转音频 URL 失败:", error);
    throw new Error("音频数据转换失败");
  }
}

export const generateAudio = async (text: string): Promise<string> => {
  if (!text.trim()) throw new Error("文本不能为空");

  const token = import.meta.env.VITE_AUDIO_ACCESS_TOKEN;
  const appId = import.meta.env.VITE_AUDIO_APP_ID;
  const clusterId = import.meta.env.VITE_AUDIO_CLUSTER_ID;
  const voiceName = import.meta.env.VITE_AUDIO_VOICE_NAME;
  if (!token || !appId || !clusterId || !voiceName) {
    throw new Error("音频服务配置不完整，请检查环境变量");
  }

  try {
    const response = await fetch("/tts/api/v1/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer; ${token}`,
      },
      body: JSON.stringify({
        app: { appid: appId, token, cluster: clusterId },
        user: { uid: "visionlex_user" },
        audio: {
          voice_type: voiceName,
          encoding: "ogg_opus",
          compression_rate: 1,
          rate: 24000,
          speed_ratio: 1.0,
          volume_ratio: 1.0,
          pitch_ratio: 1.0,
          emotion: "happy",
        },
        request: {
          reqid: Math.random().toString(36).substring(7),
          text,
          text_type: "plain",
          operation: "query",
          silence_duration: "125",
          with_frontend: "1",
          frontend_type: "unitTson",
          pure_english_opt: "1",
        },
      }),
    });

    if (!response.ok) {
      const errorData = (await response.json().catch(() => ({}))) as AudioAPIResponse;
      throw new Error(errorData.message || `HTTP ${response.status}: 音频生成失败`);
    }
    const data = (await response.json()) as AudioAPIResponse;
    if (!data.data) {
      throw new Error(data.message || "音频生成失败，服务器未返回有效数据");
    }
    return getAudioUrl(data.data);
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error(`音频生成失败: ${String(error)}`);
  }
};
