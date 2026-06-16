import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import type { TodoItem } from "./types";

/*
 * 목록의 개별 Todo 카드입니다.
 * 왼쪽 버튼은 완료 상태 토글, 제목 클릭 시 상세 페이지로 이동합니다.
 */
interface TodoCardProps {
  item: TodoItem;
  disabled?: boolean;
  onToggle: () => void;
}

const TodoCard = ({ item, disabled = false, onToggle }: TodoCardProps) => {
  return (
    <li
      className={clsx(
        "flex h-[50px] w-full items-center gap-3 rounded-[27px] border-2 border-[var(--color-slate-900)] px-3",
        "transition-colors",
        item.isCompleted ? "bg-[var(--color-violet-100)]" : "bg-white",
      )}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={onToggle}
        aria-label={item.isCompleted ? "진행 중으로 변경" : "완료로 변경"}
        className={clsx(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          "disabled:cursor-not-allowed disabled:opacity-60",
        )}
      >
        {item.isCompleted ? (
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

      <Link
        href={`/items/${item.id}`}
        className={clsx(
          "flex min-w-0 flex-1 items-center self-stretch",
          disabled && "pointer-events-none opacity-60",
        )}
        aria-disabled={disabled}
      >
        <span
          className={clsx(
            "min-w-0 truncate text-[16px] font-normal text-[var(--color-slate-900)]",
            item.isCompleted && "line-through",
          )}
        >
          {item.name}
        </span>
      </Link>
    </li>
  );
};

export default TodoCard;
