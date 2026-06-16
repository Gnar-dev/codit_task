import { useQuery } from "@tanstack/react-query";
import { getTodoDetail } from "@/features/todo/api/todoApi";

export function useTodoDetail(itemId: number) {
  return useQuery({
    queryKey: ["todo", itemId],
    queryFn: () => getTodoDetail(itemId),
    enabled: Number.isFinite(itemId),
  });
}
