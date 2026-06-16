import Button from "@/components/common/Button";
import SearchInput from "@/components/common/SearchInput";

/*
 * 홈 화면 상단의 Todo 생성 영역입니다.
 * 입력창과 추가 버튼을 제공하며, 모바일에서는 아이콘 버튼만 노출됩니다.
 */
interface TodoCreateSectionProps {
  todoName: string;
  hasTodos: boolean;
  disabled?: boolean;
  onTodoNameChange: (value: string) => void;
  onCreateTodo: () => void;
}

const TodoCreateSection = ({
  todoName,
  hasTodos,
  disabled = false,
  onTodoNameChange,
  onCreateTodo,
}: TodoCreateSectionProps) => {
  const buttonTone = hasTodos ? "default" : "active";

  return (
    <section className="mx-auto flex w-full max-w-[1200px] gap-4">
      <div className="min-w-0 flex-1">
        <SearchInput
          value={todoName}
          disabled={disabled}
          onChange={onTodoNameChange}
          onSubmit={onCreateTodo}
        />
      </div>

      <div className="hidden md:block">
        <Button
          variant="add"
          tone={buttonTone}
          disabled={disabled}
          onClick={onCreateTodo}
        />
      </div>

      <div className="block md:hidden">
        <Button
          variant="add"
          size="small"
          tone={buttonTone}
          iconOnly
          disabled={disabled}
          onClick={onCreateTodo}
        />
      </div>
    </section>
  );
};

export default TodoCreateSection;
