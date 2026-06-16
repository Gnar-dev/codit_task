export interface TodoListItem {
  id: number;
  name: string;
  isCompleted: boolean;
}

export interface TodoDetail {
  id: number;
  tenantId: string;
  name: string;
  memo: string | null;
  imageUrl: string | null;
  isCompleted: boolean;
}

export interface CreateTodoRequest {
  name: string;
}

export interface UpdateTodoRequest {
  name: string;
  memo: string;
  imageUrl: string;
  isCompleted: boolean;
}

export interface UploadTodoImageResponse {
  url: string;
}
