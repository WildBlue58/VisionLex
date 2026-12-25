import { API_CONFIG, ERROR_MESSAGES } from "../constants/index";
import type { AnalysisResult } from "../types";

interface APIErrorPayload {
  error?: { message?: string };
  message?: string;
}

interface MoonshotAPIResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  try {
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
      const errorData = (await response.json().catch(() => ({}))) as APIErrorPayload;
      throw new Error(
        errorData.error?.message ||
          errorData.message ||
          `HTTP ${response.status}: ${response.statusText}`
      );
    }
    return (await response.json()) as T;
  } catch (error: unknown) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
    throw error;
  }
}

export async function callMoonshotAPI(
  imageData: string,
  prompt: string
): Promise<MoonshotAPIResponse> {
  const apiKey = import.meta.env.VITE_KIMI_API_KEY;
  if (!apiKey) {
    throw new Error("API Key 未配置，请检查环境变量 VITE_KIMI_API_KEY");
  }
  return request<MoonshotAPIResponse>(API_CONFIG.MOONSHOT_BASE_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: API_CONFIG.MOONSHOT_MODEL,
      messages: [
        {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: imageData } },
            { type: "text", text: prompt },
          ],
        },
      ],
      stream: false,
    }),
  });
}

export { generateAudio } from "./audio";
export type { AnalysisResult };
