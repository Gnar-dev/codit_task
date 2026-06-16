import TodoDetailPageClient from "@/components/todo/detail/TodoDetailPage";

interface TodoDetailPageProps {
  params: Promise<{
    itemId: string;
  }>;
}

export default async function TodoDetailPage({ params }: TodoDetailPageProps) {
  const { itemId } = await params;

  return <TodoDetailPageClient itemId={itemId} />;
}
