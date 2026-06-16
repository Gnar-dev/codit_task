const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];
const MAX_IMAGE_SIZE_MB = 5;
const ENGLISH_FILE_NAME_REGEX = /^[a-zA-Z0-9._-]+$/;

/*
 * 이미지 업로드 전 파일명, 형식, 용량을 검사합니다.
 * 상세 페이지 이미지 첨부 시 사용됩니다.
 */
export interface ImageValidationResult {
  isValid: boolean;
  errorMessage: string | null;
}

export function validateImageFile(
  file: File | null | undefined,
): ImageValidationResult {
  if (!file) {
    return { isValid: true, errorMessage: null };
  }
  if (!ENGLISH_FILE_NAME_REGEX.test(file.name)) {
    return {
      isValid: false,
      errorMessage:
        "이미지 파일 이름은 영어, 숫자, 특수문자(._-)만 사용할 수 있습니다.",
    };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      isValid: false,
      errorMessage: "JPEG, PNG, GIF, WEBP 형식만 업로드할 수 있습니다.",
    };
  }

  const maxSizeBytes = MAX_IMAGE_SIZE_MB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      isValid: false,
      errorMessage: `이미지 크기는 ${MAX_IMAGE_SIZE_MB}MB 이하여야 합니다.`,
    };
  }

  return { isValid: true, errorMessage: null };
}
