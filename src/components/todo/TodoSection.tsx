import type { ReactNode } from "react";
import EmptyTodoState from "./EmptyTodoState";
import TodoCard from "./TodoCard";
import type { TodoItem } from "./types";

/*
 * TO DO 또는 DONE 단일 컬럼을 렌더링합니다.
 * 항목이 없으면 EmptyTodoState를, 있으면 TodoCard 목록을 보여줍니다.
 */
interface TodoSectionProps {
  title: string;
  type: "todo" | "done";
  items: TodoItem[];
  pendingToggleTodoIds: Set<number>;
  emptyImageSrc: string;
  emptyText: ReactNode;
  onToggleTodo: (todoId: number) => void | Promise<void>;
}

const TodoSection = ({
  title,
  type,
  items,
  pendingToggleTodoIds,
  emptyImageSrc,
  emptyText,
  onToggleTodo,
}: TodoSectionProps) => {
  const titleColorClass =
    type === "todo"
      ? "bg-[var(--color-lime-300)] text-[var(--color-green-700)]"
      : "bg-[var(--color-green-700)] text-[var(--color-yellow-300)]";

  return (
    <div>
      <div
        className={`inline-flex h-[36px] min-w-[97px] items-center justify-center rounded-full px-4 leading-none ${titleColorClass}`}
      >
        <span className="translate-y-[1px] text-[16px] font-black tracking-[-0.02em]">
          {title}
        </span>
      </div>

      {items.length === 0 ? (
        <EmptyTodoState imageSrc={emptyImageSrc} text={emptyText} />
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {items.map((item) => (
            <TodoCard
              key={item.id}
              item={item}
              disabled={pendingToggleTodoIds.has(item.id)}
              onToggle={() => onToggleTodo(item.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoSection;
