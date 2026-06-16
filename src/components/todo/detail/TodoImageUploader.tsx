"use client";

import Image from "next/image";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { validateImageFile } from "@/utils/validateImageFile";

/*
 * 상세 페이지의 이미지 업로드 영역입니다.
 * 파일 선택 시 validateImageFile로 검증한 뒤 미리보기를 표시합니다.
 */
interface TodoImageUploaderProps {
  imageUrl?: string | null;
  disabled?: boolean;
  onImageChange: (file: File) => void;
}

const TodoImageUploader = ({
  imageUrl,
  disabled = false,
  onImageChange,
}: TodoImageUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(
    imageUrl ?? null,
  );

  const handleOpenFilePicker = () => {
    if (disabled) return;

    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const validationResult = validateImageFile(selectedFile);

    if (!validationResult.isValid) {
      alert(validationResult.errorMessage ?? "이미지 파일이 유효하지 않습니다.");
      event.target.value = "";
      return;
    }

    const nextPreviewImageUrl = URL.createObjectURL(selectedFile);

    setPreviewImageUrl(nextPreviewImageUrl);
    onImageChange(selectedFile);
  };

  useEffect(() => {
    return () => {
      if (previewImageUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewImageUrl);
      }
    };
  }, [previewImageUrl]);

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      onClick={handleOpenFilePicker}
      onKeyDown={(event) => {
        if (disabled) return;

        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpenFilePicker();
        }
      }}
      aria-label="이미지 업로드"
      aria-disabled={disabled}
      className="
        relative
        flex
        h-[311px]
        w-full
        cursor-pointer
        items-center
        justify-center
        overflow-hidden
        rounded-[24px]
        border-2
        border-dashed
        border-[var(--color-slate-300)]
        bg-white
        outline-none
        focus:border-[var(--color-violet-600)]
        aria-disabled:cursor-not-allowed
        aria-disabled:opacity-60
      "
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        disabled={disabled}
        className="hidden"
        onChange={handleFileChange}
      />

      {previewImageUrl ? (
        <Image
          src={previewImageUrl}
          alt="업로드한 이미지 미리보기"
          fill
          className="object-cover"
          unoptimized
        />
      ) : (
        <Image
          src="/assets/icons/img.png"
          alt=""
          width={64}
          height={64}
          aria-hidden="true"
        />
      )}

      <Image
        src="/assets/btn/btn_addImg.png"
        alt=""
        width={64}
        height={64}
        aria-hidden="true"
        className="absolute bottom-4 right-4 z-10"
      />
    </div>
  );
};

export default TodoImageUploader;
