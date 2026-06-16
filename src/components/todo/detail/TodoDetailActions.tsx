import Button from "@/components/common/Button";

/*
 * 상세 페이지 하단의 수정 완료 / 삭제하기 버튼 영역입니다.
 */
interface TodoDetailActionsProps {
  isCompleted: boolean;
  disabled?: boolean;
  onUpdate: () => void;
  onDelete: () => void;
}

const TodoDetailActions = ({
  isCompleted,
  disabled = false,
  onUpdate,
  onDelete,
}: TodoDetailActionsProps) => {
  return (
    <div className="mt-6 flex justify-center gap-4 lg:justify-end">
      <Button
        variant="edit"
        tone={isCompleted ? "active" : "default"}
        disabled={disabled}
        onClick={onUpdate}
      />

      <Button variant="delete" disabled={disabled} onClick={onDelete} />
    </div>
  );
};

export default TodoDetailActions;