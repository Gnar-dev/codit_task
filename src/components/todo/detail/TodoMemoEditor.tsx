/*
 * 상세 페이지의 메모 입력 영역입니다.
 * 배경 이미지 위 textarea로 memo 값을 편집합니다.
 */
interface TodoMemoEditorProps {
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

const TodoMemoEditor = ({
  value,
  disabled = false,
  onChange,
}: TodoMemoEditorProps) => {
  return (
    <div className="relative h-[311px] w-full overflow-hidden rounded-[24px] bg-[url('/assets/blank/memo.png')] bg-cover bg-center bg-no-repeat">
      <label
        htmlFor="todo-memo"
        className="absolute left-1/2 top-5 -translate-x-1/2 text-[14px] font-black text-[var(--color-amber-800)]"
      >
        Memo
      </label>

      <textarea
        id="todo-memo"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder="메모를 입력해주세요"
        className="
          absolute
          left-0
          top-[58px]
          h-[220px]
          w-full
          resize-none
          bg-transparent
          px-8
          text-center
          text-[16px]
          font-normal
          leading-[32px]
          text-[var(--color-slate-800)]
          outline-none
          placeholder:text-[var(--color-slate-400)]
          disabled:cursor-not-allowed
        "
      />
    </div>
  );
};

export default TodoMemoEditor;
