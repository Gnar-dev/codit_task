import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodo } from "../api/todoApi";
import type { TodoListItem } from "../types/todo";

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,

    onSuccess: (createdTodo) => {
      /*
       * 생성 성공 응답을 목록 캐시에 바로 추가합니다.
       * POST 후 GET /items를 다시 기다리지 않아도 화면에 즉시 반영됩니다.
       */
      queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) => [
        ...currentTodos,
        {
          id: createdTodo.id,
          name: createdTodo.name,
          isCompleted: createdTodo.isCompleted,
        },
      ]);

      /*
       * 상세 캐시도 같이 저장해두면,
       * 생성 직후 상세로 이동하거나 토글할 때 재조회 비용을 줄일 수 있습니다.
       */
      queryClient.setQueryData(["todo", createdTodo.id], createdTodo);
    },
  });
}