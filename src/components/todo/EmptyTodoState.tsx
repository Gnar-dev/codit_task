import type { ReactNode } from "react";
import Image from "next/image";

/*
 * Todo 목록이 비어 있을 때 보여주는 일러스트와 안내 문구 영역입니다.
 */
interface EmptyTodoStateProps {
  imageSrc: string;
  text: ReactNode;
}

const EmptyTodoState = ({ imageSrc, text }: EmptyTodoStateProps) => {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center">
      <Image
        src={imageSrc}
        alt=""
        aria-hidden="true"
        className="opacity-70"
        style={{ width: "240px", height: "auto" }}
        width={240}
        height={240}
        priority
      />

      <p className="mt-6 text-center text-[16px] font-bold leading-[1.4] text-[var(--color-slate-400)]">
        {text}
      </p>
    </div>
  );
};

export default EmptyTodoState;
