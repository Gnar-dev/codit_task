"use client";

import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import Gnb from "@/components/common/Gnb";
import TodoCreateSection from "@/components/todo/TodoCreateSection";
import TodoBoard from "@/components/todo/TodoBoard";
import { getTodoDetail } from "@/features/todo/api/todoApi";
import { useTodos } from "@/features/todo/hooks/useTodos";
import { useCreateTodo } from "@/features/todo/hooks/useCreateTodo";
import { useUpdateTodo } from "@/features/todo/hooks/useUpdateTodo";
import type { TodoDetail, TodoListItem } from "@/features/todo/types/todo";

export default function HomePage() {
  const queryClient = useQueryClient();

  const [todoName, setTodoName] = useState("");

  /*
   * 체크 토글 요청이 중복으로 쌓이는 것을 막기 위한 상태입니다.
   * 여러 Todo 중 특정 Todo만 처리 중인지 구분하기 위해 Set<number>로 관리합니다.
   */
  const [pendingToggleTodoIds, setPendingToggleTodoIds] = useState<Set<number>>(
    () => new Set(),
  );

  const { data: todos = [], isLoading, isError } = useTodos();

  const createTodoMutation = useCreateTodo();
  const updateTodoMutation = useUpdateTodo();

  const todoItems = useMemo(
    () => todos.filter((todo) => !todo.isCompleted),
    [todos],
  );

  const doneItems = useMemo(
    () => todos.filter((todo) => todo.isCompleted),
    [todos],
  );

  const handleCreateTodo = () => {
    const trimmedTodoName = todoName.trim();

    if (!trimmedTodoName) return;

    /*
     * Enter 연타 또는 추가 버튼 연타로 POST 요청이 중복 생성되는 것을 방지합니다.
     * 버튼 disabled만으로도 막을 수 있지만, 함수 내부에서도 한 번 더 방어합니다.
     */
    if (createTodoMutation.isPending) return;

    createTodoMutation.mutate(
      {
        name: trimmedTodoName,
      },
      {
        onSuccess: () => {
          setTodoName("");
        },
        onError: () => {
          alert("할 일 추가에 실패했습니다.");
        },
      },
    );
  };

  const handleToggleTodo = async (todoId: number) => {
    /*
     * 같은 Todo의 체크 버튼을 빠르게 여러 번 누를 경우
     * GET 상세 + PATCH 요청이 중복으로 쌓이는 것을 방지합니다.
     */
    if (pendingToggleTodoIds.has(todoId)) return;

    const previousTodos =
      queryClient.getQueryData<TodoListItem[]>(["todos"]) ?? [];

    const targetTodo = previousTodos.find((todo) => todo.id === todoId);

    if (!targetTodo) return;

    setPendingToggleTodoIds((prevIds) => {
      const nextIds = new Set(prevIds);
      nextIds.add(todoId);
      return nextIds;
    });

    /*
     * 낙관적 업데이트:
     * 서버 응답을 기다리기 전에 목록 캐시를 먼저 바꿔서
     * 사용자가 체크했을 때 화면이 즉시 TODO ↔ DONE으로 이동해 보이게 합니다.
     */
    queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) =>
      currentTodos.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              isCompleted: !todo.isCompleted,
            }
          : todo,
      ),
    );

    try {
      /*
       * 이미 상세 페이지를 방문한 Todo라면 상세 캐시가 있을 수 있습니다.
       * 상세 캐시가 있으면 GET /items/{itemId} 요청을 생략합니다.
       */
      const cachedTodoDetail = queryClient.getQueryData<TodoDetail>([
        "todo",
        todoId,
      ]);

      /*
       * 상세 캐시가 없을 때만 상세 GET을 호출합니다.
       * 목록 GET 응답에는 memo, imageUrl이 없고,
       * PATCH 요청에는 memo, imageUrl이 필요하기 때문입니다.
       */
      const todoDetail = cachedTodoDetail ?? (await getTodoDetail(todoId));

      await updateTodoMutation.mutateAsync({
        itemId: todoDetail.id,
        requestBody: {
          name: todoDetail.name,
          memo: todoDetail.memo ?? "",
          imageUrl: todoDetail.imageUrl ?? "",
          isCompleted: !todoDetail.isCompleted,
        },
      });
    } catch {
      /*
       * 낙관적 업데이트 후 API 요청이 실패하면
       * 이전 목록 캐시로 되돌려 화면과 서버 상태가 어긋나지 않게 합니다.
       */
      queryClient.setQueryData(["todos"], previousTodos);
      alert("할 일 상태 변경에 실패했습니다.");
    } finally {
      /*
       * 요청 성공/실패와 관계없이 처리 중 상태를 해제합니다.
       * 그래야 실패 후에도 다시 토글을 시도할 수 있습니다.
       */
      setPendingToggleTodoIds((prevIds) => {
        const nextIds = new Set(prevIds);
        nextIds.delete(todoId);
        return nextIds;
      });
    }
  };

  const hasTodos = todos.length > 0;
  const isCreatingTodo = createTodoMutation.isPending;

  return (
    <>
      <Gnb />

      <main className="min-h-screen bg-[var(--color-slate-100)] px-4 py-6 md:px-6 lg:px-0">
        <TodoCreateSection
          todoName={todoName}
          hasTodos={hasTodos}
          disabled={isCreatingTodo}
          onTodoNameChange={setTodoName}
          onCreateTodo={handleCreateTodo}
        />

        {isLoading && (
          <section className="mx-auto mt-10 w-full max-w-[1200px] text-center text-[var(--color-slate-500)]">
            할 일을 불러오는 중입니다.
          </section>
        )}

        {isError && (
          <section className="mx-auto mt-10 w-full max-w-[1200px] text-center text-[var(--color-rose-500)]">
            할 일 목록을 불러오지 못했습니다.
          </section>
        )}

        {!isLoading && !isError && (
          <TodoBoard
            todoItems={todoItems}
            doneItems={doneItems}
            pendingToggleTodoIds={pendingToggleTodoIds}
            onToggleTodo={handleToggleTodo}
          />
        )}
      </main>
    </>
  );
}
