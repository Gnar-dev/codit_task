import Image from "next/image";
import clsx from "clsx";

/*
 * 상세 페이지 상단의 Todo 제목 입력과 완료 상태 토글 영역입니다.
 */
interface TodoDetailTitleProps {
  value: string;
  isCompleted: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  onToggleCompleted: () => void;
}

const TodoDetailTitle = ({
  value,
  isCompleted,
  disabled = false,
  onChange,
  onToggleCompleted,
}: TodoDetailTitleProps) => {
  return (
    <div
      className={clsx(
        "flex h-[50px] w-full items-center gap-3 rounded-[27px] border-2 border-[var(--color-slate-900)] px-4",
        isCompleted ? "bg-[var(--color-violet-100)]" : "bg-white",
      )}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={onToggleCompleted}
        aria-label={isCompleted ? "진행 중으로 변경" : "완료로 변경"}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isCompleted ? (
          <Image
            src="/assets/icons/active.png"
            alt=""
            width={32}
            height={32}
            aria-hidden="true"
          />
        ) : (
          <span
            aria-hidden="true"
            className="h-8 w-8 rounded-full border-2 border-[var(--color-slate-900)] bg-[var(--color-slate-100)]"
          />
        )}
      </button>

      <input
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className={clsx(
          "min-w-0 flex-1 bg-transparent text-center text-[16px] font-bold underline decoration-1 underline-offset-2 outline-none disabled:cursor-not-allowed",
          "text-[var(--color-slate-900)] decoration-[var(--color-slate-900)]",
          isCompleted && "line-through",
        )}
      />
    </div>
  );
};

export default TodoDetailTitle;