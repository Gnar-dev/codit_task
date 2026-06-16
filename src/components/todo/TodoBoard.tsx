import TodoSection from "./TodoSection";
import type { TodoItem } from "./types";

/*
 * 홈 화면의 TO DO / DONE 두 컬럼 보드를 렌더링합니다.
 * 반응형으로 모바일에서는 1열, 데스크탑에서는 2열 그리드로 표시됩니다.
 */
interface TodoBoardProps {
  todoItems: TodoItem[];
  doneItems: TodoItem[];
  pendingToggleTodoIds: Set<number>;
  onToggleTodo: (todoId: number) => void | Promise<void>;
}

const TodoBoard = ({
  todoItems,
  doneItems,
  pendingToggleTodoIds,
  onToggleTodo,
}: TodoBoardProps) => {
  return (
    <section className="mx-auto mt-10 grid w-full max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-6">
      <TodoSection
        title="TO DO"
        type="todo"
        items={todoItems}
        pendingToggleTodoIds={pendingToggleTodoIds}
        emptyImageSrc="/assets/blank/todo.png"
        emptyText={
          <>
            할 일이 없어요.
            <br />
            TODO를 새롭게 추가해주세요!
          </>
        }
        onToggleTodo={onToggleTodo}
      />

      <TodoSection
        title="DONE"
        type="done"
        items={doneItems}
        pendingToggleTodoIds={pendingToggleTodoIds}
        emptyImageSrc="/assets/blank/done.png"
        emptyText={
          <>
            아직 다 한 일이 없어요.
            <br />
            해야 할 일을 체크해보세요!
          </>
        }
        onToggleTodo={onToggleTodo}
      />
    </section>
  );
};

export default TodoBoard;