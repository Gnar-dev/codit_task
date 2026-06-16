"use client";

import Gnb from "@/components/common/Gnb";
import { useTodoDetail } from "@/features/todo/hooks/useTodoDetail";
import TodoDetailForm from "@/components/todo/detail/TodoDetailForm";

/*
 * 할 일 상세 페이지의 클라이언트 컨테이너입니다.
 * itemId로 상세 데이터를 조회하고, 로딩/에러/폼 UI를 분기합니다.
 */
interface TodoDetailPageClientProps {
  itemId: string;
}

const TodoDetailPageClient = ({ itemId }: TodoDetailPageClientProps) => {
  const parsedItemId = Number(itemId);

  const { data: todoDetail, isLoading, isError } = useTodoDetail(parsedItemId);

  if (!Number.isFinite(parsedItemId)) {
    return (
      <>
        <Gnb />

        <main className="min-h-screen bg-[var(--color-slate-100)] px-4 py-6 md:px-6 lg:px-0">
          <section className="mx-auto w-full max-w-[996px] text-center text-[var(--color-rose-500)]">
            잘못된 할 일 ID입니다.
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <Gnb />

      <main className="min-h-screen bg-[var(--color-slate-100)] px-4 py-6 md:px-6 lg:px-0">
        <section className="mx-auto w-full max-w-[996px]">
          {isLoading && (
            <div className="text-center text-[var(--color-slate-500)]">
              할 일 정보를 불러오는 중입니다.
            </div>
          )}

          {isError && (
            <div className="text-center text-[var(--color-rose-500)]">
              할 일 정보를 불러오지 못했습니다.
            </div>
          )}

          {!isLoading && !isError && todoDetail && (
            <TodoDetailForm key={todoDetail.id} todoDetail={todoDetail} />
          )}
        </section>
      </main>
    </>
  );
};

export default TodoDetailPageClient;
