import { ERROR_MESSAGES, IMAGE_LIMITS, SUPPORTED_IMAGE_FORMATS } from "../constants/index";

export const ACCEPTED_IMAGE_FORMATS: string[] = [...SUPPORTED_IMAGE_FORMATS];

/**
 * Validate the file before reading its contents.
 */
export function validateImageFile(file: Pick<File, "name" | "size"> | null | undefined): {
  valid: boolean;
  error?: string;
} {
  if (!file?.name) {
    return { valid: false, error: ERROR_MESSAGES.INVALID_IMAGE_FORMAT };
  }
  const dot = file.name.lastIndexOf(".");
  const extension = dot >= 0 ? file.name.slice(dot).toLowerCase() : "";
  const acceptedFormats: readonly string[] = SUPPORTED_IMAGE_FORMATS;
  if (!acceptedFormats.includes(extension)) {
    return { valid: false, error: ERROR_MESSAGES.INVALID_IMAGE_FORMAT };
  }
  if (Number(file.size) > IMAGE_LIMITS.MAX_SIZE) {
    return { valid: false, error: ERROR_MESSAGES.IMAGE_TOO_LARGE };
  }
  return { valid: true };
}
