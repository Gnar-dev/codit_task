import { KeyboardEvent } from "react";

/*
 * 홈 화면의 Todo 이름 입력창입니다.
 * Enter 키 입력 시 onSubmit을 호출해 Todo를 생성합니다.
 */
interface SearchInputProps {
  value: string;
  placeholder?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const SearchInput = ({
  value,
  placeholder = "할 일을 입력해주세요",
  disabled = false,
  onChange,
  onSubmit,
}: SearchInputProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;

    event.preventDefault();
    /*
     * Todo 생성 요청 중에는 Enter 연타로 POST 요청이 중복되는 것을 막습니다.
     */
    if (disabled) return;

    onSubmit();
  };

  return (
    <input
      type="text"
      value={value}
      disabled={disabled}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
      className="
        h-[52px]
        w-full
        rounded-[26px]
        border-2
        border-[var(--color-slate-900)]
        bg-[var(--color-slate-100)]
        px-6
        text-[16px]
        font-normal
        text-[var(--color-slate-900)]
        shadow-[4px_4px_0_0_var(--color-slate-900)]
        outline-none
        placeholder:text-[var(--color-slate-500)]
        focus:bg-white
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    />
  );
};

export default SearchInput;
