import { getTenantApiUrl } from "@/constants/api";
import type {
  CreateTodoRequest,
  TodoDetail,
  TodoListItem,
  UpdateTodoRequest,
  UploadTodoImageResponse,
} from "../types/todo";

async function handleApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text().catch(() => "");

    throw new Error(
      errorText || `API 요청에 실패했습니다. status: ${response.status}`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function getTodos() {
  const response = await fetch(getTenantApiUrl("/items"), {
    method: "GET",
  });

  return handleApiResponse<TodoListItem[]>(response);
}

export async function createTodo(requestBody: CreateTodoRequest) {
  const response = await fetch(getTenantApiUrl("/items"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  return handleApiResponse<TodoDetail>(response);
}

export async function getTodoDetail(itemId: number) {
  const response = await fetch(getTenantApiUrl(`/items/${itemId}`), {
    method: "GET",
  });

  return handleApiResponse<TodoDetail>(response);
}

export async function updateTodo(
  itemId: number,
  requestBody: UpdateTodoRequest,
) {
  const response = await fetch(getTenantApiUrl(`/items/${itemId}`), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  return handleApiResponse<TodoDetail>(response);
}

export async function deleteTodo(itemId: number) {
  const response = await fetch(getTenantApiUrl(`/items/${itemId}`), {
    method: "DELETE",
  });

  return handleApiResponse<void>(response);
}

export async function uploadTodoImage(file: File) {
  const formData = new FormData();

  formData.append("image", file);

  const response = await fetch(getTenantApiUrl("/images/upload"), {
    method: "POST",
    body: formData,
  });

  return handleApiResponse<UploadTodoImageResponse>(response);
}
