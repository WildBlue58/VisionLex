export const API_CONFIG = {
  MOONSHOT_BASE_URL: "https://api.moonshot.cn/v1/chat/completions",
  TTS_BASE_URL: "/tts/api/v1/tts",
  MOONSHOT_MODEL: "moonshot-v1-8k-vision-preview",
} as const;

export const STORAGE_KEYS = {
  LEARNING_HISTORY: "visionlex_learning_history",
  WORD_COLLECTION: "visionlex_word_collection",
  USER_PREFERENCES: "visionlex_user_preferences",
  STATISTICS: "visionlex_statistics",
} as const;

export const AI_PROMPT = `分析图片内容，找出最能描述图片的一个英文单词，尽量选择更简单的A1~A2的词汇。

返回JSON数据：
{ 
  "image_discription": "图片描述", 
  "representative_word": "图片代表的英文单词", 
  "example_sentence": "结合英文单词和图片描述，给出一个简单的例句", 
  "explanation": "结合图片解释英文单词，段落以Look at...开头，将段落分句，每一句单独一行，解释的最后给一个日常生活有关的问句", 
  "explanation_replys": ["根据explanation给出的回复1", "根据explanation给出的回复2"]
}`;

export const SUPPORTED_IMAGE_FORMATS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
] as const;

export const IMAGE_LIMITS = {
  MAX_SIZE: 10 * 1024 * 1024,
  MAX_DIMENSION: 4096,
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: "网络连接失败，请检查网络后重试",
  API_ERROR: "AI 服务暂时不可用，请稍后再试",
  IMAGE_TOO_LARGE: "图片大小超过限制，请上传小于 10MB 的图片",
  INVALID_IMAGE_FORMAT: "不支持的图片格式，请上传 JPG、PNG、WebP 或 GIF 图片",
  JSON_PARSE_ERROR: "数据解析失败，请重试",
  AUDIO_GENERATION_FAILED: "音频生成失败，请重试",
  REQUEST_TIMEOUT: "分析超时（30秒），请检查网络或稍后重试",
  REQUEST_CANCELLED: "操作已取消",
  UNKNOWN_ERROR: "发生未知错误，请刷新页面重试",
} as const;

export const STORAGE_VERSION = "1.0.0";
export const HISTORY_LIMIT = 100;
