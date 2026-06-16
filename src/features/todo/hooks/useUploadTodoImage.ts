import { useMutation } from "@tanstack/react-query";
import { uploadTodoImage } from "../api/todoApi";

export function useUploadTodoImage() {
  return useMutation({
    mutationFn: uploadTodoImage,
  });
}
