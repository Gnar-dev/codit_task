import Image from "next/image";
import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

/*
 * 프로젝트 공통 버튼 컴포넌트입니다.
 * 추가하기, 수정 완료, 삭제하기 variant와 default/active tone을 지원합니다.
 */
type ButtonVariant = "add" | "edit" | "delete";
type ButtonSize = "large" | "small";
type ButtonTone = "default" | "active";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
  iconOnly?: boolean;
}

const BUTTON_TEXT = {
  add: "추가하기",
  edit: "수정 완료",
  delete: "삭제하기",
} as const;

const BUTTON_ICON_PATH = {
  add: {
    default: "/assets/icons/plus2.png",
    active: "/assets/icons/plus.png",
  },
  edit: {
    default: "/assets/icons/check.png",
    active: "/assets/icons/check.png",
  },
  delete: {
    default: "/assets/icons/delete.png",
    active: "/assets/icons/delete.png",
  },
} as const;

function getButtonColorClass(variant: ButtonVariant, tone: ButtonTone) {
  if (variant === "delete") {
    return "bg-[var(--color-rose-500)] text-white";
  }

  if (variant === "edit" && tone === "active") {
    return "bg-[var(--color-lime-300)] text-[var(--color-slate-900)]";
  }

  if (variant === "add" && tone === "active") {
    return "bg-[var(--color-violet-600)] text-white";
  }

  return "bg-[var(--color-slate-200)] text-[var(--color-slate-900)]";
}

function getIconSize(size: ButtonSize) {
  return size === "small" ? 24 : 16;
}

export default function Button({
  variant,
  size = "large",
  tone = "default",
  iconOnly = false,
  children,
  className,
  disabled,
  ...buttonProps
}: ButtonProps) {
  const isSmall = size === "small";
  const iconSize = getIconSize(size);
  const iconPath = BUTTON_ICON_PATH[variant][tone];
  const buttonText = children ?? BUTTON_TEXT[variant];

  return (
    <button
      type="button"
      disabled={disabled}
      className={clsx(
        "inline-flex shrink-0 items-center justify-center border-2 border-[var(--color-slate-900)] font-bold",
        "shadow-[3px_3px_0_0_var(--color-slate-900)] transition-transform",
        "active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--color-slate-900)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        getButtonColorClass(variant, tone),
        isSmall
          ? "h-[52px] w-[52px] rounded-full"
          : "h-[52px] min-w-[162px] gap-1 rounded-[26px] px-6 text-[16px]",
        className,
      )}
      aria-label={iconOnly ? BUTTON_TEXT[variant] : undefined}
      {...buttonProps}
    >
      <Image
        src={iconPath}
        alt=""
        width={iconSize}
        height={iconSize}
        aria-hidden="true"
      />

      {!iconOnly && <span>{buttonText}</span>}
    </button>
  );
}
