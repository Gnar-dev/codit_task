import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodo } from "../api/todoApi";
import type { TodoListItem } from "../types/todo";

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,

    onSuccess: (_, deletedTodoId) => {
      /*
       * 삭제 성공 후 목록 캐시에서 해당 Todo를 즉시 제거합니다.
       * 홈으로 이동했을 때 삭제 전 데이터가 잠깐 보이는 것을 방지합니다.
       */
      queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) =>
        currentTodos.filter((todo) => todo.id !== deletedTodoId),
      );

      /*
       * 삭제된 상세 캐시는 더 이상 필요 없으므로 제거합니다.
       */
      queryClient.removeQueries({ queryKey: ["todo", deletedTodoId] });

      /*
       * 서버와 최종 동기화합니다.
       */
      void queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}
  