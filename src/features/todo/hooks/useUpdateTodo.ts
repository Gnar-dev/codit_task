import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTodo } from "../api/todoApi";
import type {
  TodoDetail,
  TodoListItem,
  UpdateTodoRequest,
} from "../types/todo";

interface UpdateTodoParams {
  itemId: number;
  requestBody: UpdateTodoRequest;
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ itemId, requestBody }: UpdateTodoParams) =>
      updateTodo(itemId, requestBody),

    onSuccess: (updatedTodo) => {
      /*
       * PATCH 응답으로 받은 최신 상세 데이터를 상세 캐시에 바로 반영합니다.
       */
      queryClient.setQueryData<TodoDetail>(
        ["todo", updatedTodo.id],
        updatedTodo,
      );

      /*
       * PATCH 응답으로 받은 최신 name/isCompleted를 목록 캐시에 바로 반영합니다.
       * 이 처리로 상세 수정 후 홈 이동 시 이전 데이터가 잠깐 보이는 현상을 줄입니다.
       */
      queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) =>
        currentTodos.map((todo) =>
          todo.id === updatedTodo.id
            ? {
                ...todo,
                name: updatedTodo.name,
                isCompleted: updatedTodo.isCompleted,
              }
            : todo,
        ),
      );
    },
  });
}
