"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUpdateTodo } from "@/features/todo/hooks/useUpdateTodo";
import { useDeleteTodo } from "@/features/todo/hooks/useDeleteTodo";
import { useUploadTodoImage } from "@/features/todo/hooks/useUploadTodoImage";
import type { TodoDetail } from "@/features/todo/types/todo";
import TodoDetailTitle from "./TodoDetailTitle";
import TodoImageUploader from "./TodoImageUploader";
import TodoMemoEditor from "./TodoMemoEditor";
import TodoDetailActions from "./TodoDetailActions";

interface TodoDetailFormProps {
  todoDetail: TodoDetail;
}

const TodoDetailForm = ({ todoDetail }: TodoDetailFormProps) => {
  const router = useRouter();

  /*
   * todoDetail이 준비된 뒤에 Form 컴포넌트를 렌더링하므로,
   * useEffect로 서버 데이터를 state에 복사하지 않고 초기값으로 바로 사용합니다.
   */
  const [todoName, setTodoName] = useState(todoDetail.name);
  const [memo, setMemo] = useState(todoDetail.memo ?? "");
  const [imageUrl, setImageUrl] = useState<string | null>(
    todoDetail.imageUrl ?? null,
  );
  const [isCompleted, setIsCompleted] = useState(todoDetail.isCompleted);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);

  const updateTodoMutation = useUpdateTodo();
  const deleteTodoMutation = useDeleteTodo();
  const uploadTodoImageMutation = useUploadTodoImage();

  const isSubmitting =
    updateTodoMutation.isPending ||
    deleteTodoMutation.isPending ||
    uploadTodoImageMutation.isPending;

  const handleToggleCompleted = () => {
    if (isSubmitting) return;

    setIsCompleted((prev) => !prev);
  };

  const handleImageChange = (file: File) => {
    setSelectedImageFile(file);
  };

  const handleUpdateTodo = async () => {
    const trimmedTodoName = todoName.trim();

    if (!trimmedTodoName) {
      alert("할 일 이름을 입력해주세요.");
      return;
    }

    /*
     * 수정 완료 버튼 연타로 이미지 업로드/PATCH 요청이 중복되는 것을 방지합니다.
     */
    if (isSubmitting) return;

    try {
      let nextImageUrl = imageUrl ?? "";

      /*
       * 새 이미지 파일이 선택된 경우에만 이미지 업로드를 먼저 수행합니다.
       * 업로드 응답의 url을 PATCH body의 imageUrl로 사용합니다.
       */
      if (selectedImageFile) {
        const uploadResponse =
          await uploadTodoImageMutation.mutateAsync(selectedImageFile);

        nextImageUrl = uploadResponse.url;
        setImageUrl(uploadResponse.url);
      }

      await updateTodoMutation.mutateAsync({
        itemId: todoDetail.id,
        requestBody: {
          name: trimmedTodoName,
          memo,
          imageUrl: nextImageUrl,
          isCompleted,
        },
      });

      router.push("/");
    } catch {
      alert("할 일 수정에 실패했습니다.");
    }
  };

  const handleDeleteTodo = async () => {
    /*
     * 삭제 버튼 연타로 DELETE 요청이 중복되는 것을 방지합니다.
     */
    if (isSubmitting) return;

    const isConfirmed = confirm("정말 삭제하시겠습니까?");

    if (!isConfirmed) return;

    try {
      await deleteTodoMutation.mutateAsync(todoDetail.id);

      router.push("/");
    } catch {
      alert("할 일 삭제에 실패했습니다.");
    }
  };

  return (
    <>
      <TodoDetailTitle
        value={todoName}
        isCompleted={isCompleted}
        disabled={isSubmitting}
        onChange={setTodoName}
        onToggleCompleted={handleToggleCompleted}
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TodoImageUploader
          imageUrl={imageUrl}
          disabled={isSubmitting}
          onImageChange={handleImageChange}
        />

        <TodoMemoEditor
          value={memo}
          disabled={isSubmitting}
          onChange={setMemo}
        />
      </div>

      <TodoDetailActions
        isCompleted={isCompleted}
        disabled={isSubmitting}
        onUpdate={handleUpdateTodo}
        onDelete={handleDeleteTodo}
      />
    </>
  );
};

export default TodoDetailForm;
