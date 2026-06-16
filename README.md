# ✅ Todo List

Next.js와 TypeScript를 기반으로 구현한 Todo List 애플리케이션입니다.
사용자는 할 일을 생성하고, 진행 중인 할 일과 완료된 할 일을 구분하여 확인할 수 있습니다.
또한 상세 페이지에서 할 일의 이름, 완료 상태, 메모, 이미지를 수정하거나 삭제할 수 있습니다.

<br />

## 📌 프로젝트 소개

이 프로젝트는 제공된 Figma 디자인과 API 명세를 바탕으로 구현한 Todo List 서비스입니다.

주요 목표는 다음과 같습니다.

* Figma 디자인을 기준으로 한 반응형 UI 구현
* API 연동을 통한 Todo 생성, 조회, 수정, 삭제 기능 구현
* 진행 중인 Todo와 완료된 Todo의 상태 구분
* 상세 페이지에서 이름, 완료 여부, 메모, 이미지 수정 기능 구현
* 중복 요청 방지 및 캐시 최적화를 통한 사용자 경험 개선

<br />

## 🛠 기술 스택

| 구분           | 기술             |
| ------------ | -------------- |
| Framework    | Next.js        |
| Language     | TypeScript     |
| UI           | React          |
| Styling      | Tailwind CSS   |
| Server State | TanStack Query |
| Deploy       | Vercel         |

<br />

## ✨ 주요 기능

### 1. Todo 목록 조회

홈 화면에서 서버에 저장된 Todo 목록을 조회합니다.
조회된 Todo는 `isCompleted` 값을 기준으로 진행 중인 항목과 완료된 항목으로 구분하여 보여줍니다.

| 구분    | 조건                      |
| ----- | ----------------------- |
| TO DO | `isCompleted === false` |
| DONE  | `isCompleted === true`  |

<br />

### 2. Todo 생성

입력창에 할 일을 입력한 뒤 `Enter` 키 또는 추가 버튼을 통해 Todo를 생성할 수 있습니다.
공백만 입력된 경우에는 Todo가 생성되지 않도록 처리했습니다.

<br />

### 3. Todo 완료 상태 변경

목록 페이지에서 Todo 왼쪽의 체크 버튼을 클릭하면 완료 상태를 변경할 수 있습니다.

* 진행 중인 Todo를 클릭하면 DONE 영역으로 이동합니다.
* 완료된 Todo를 다시 클릭하면 TO DO 영역으로 이동합니다.

<br />

### 4. Todo 상세 조회

목록에서 Todo 제목을 클릭하면 상세 페이지로 이동합니다.
상세 페이지에서는 해당 Todo의 이름, 완료 상태, 메모, 이미지 정보를 확인할 수 있습니다.

<br />

### 5. Todo 수정

상세 페이지에서 Todo의 이름, 완료 상태, 메모, 이미지를 수정할 수 있습니다.
수정 완료 버튼을 클릭하면 변경된 내용이 서버에 반영되고 홈 화면으로 이동합니다.

<br />

### 6. Todo 삭제

상세 페이지에서 삭제 버튼을 클릭하면 해당 Todo를 삭제할 수 있습니다.
삭제 완료 후 홈 화면으로 이동합니다.

<br />

### 7. 이미지 업로드

상세 페이지에서 이미지를 업로드할 수 있습니다.
이미지 파일은 API 명세에 따라 아래 조건을 검사합니다.

* 파일 크기 5MB 이하
* 파일명은 영어, 숫자, 일부 특수문자 `._-` 만 허용

<br />

## 🚀 실행 방법

### 1. 프로젝트 설치

```bash
npm install
```

<br />

### 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 아래 값을 설정합니다.

```env
NEXT_PUBLIC_API_BASE_URL=https://assignment-todolist-api.vercel.app/api
NEXT_PUBLIC_TENANT_ID=본인 tenantId
```

예시:

```env
NEXT_PUBLIC_API_BASE_URL=https://assignment-todolist-api.vercel.app/api
NEXT_PUBLIC_TENANT_ID=gibeom-todo
```

<br />

### 3. 개발 서버 실행

```bash
npm run dev
```

개발 서버 실행 후 브라우저에서 아래 주소로 접속합니다.

```txt
http://localhost:3000
```

<br />

## 📁 폴더 구조

```txt
src/
  app/
    items/
      [itemId]/
        page.tsx
    globals.css
    layout.tsx
    page.tsx
    providers.tsx

  components/
    common/
      Button.tsx
      Gnb.tsx
      SearchInput.tsx

    todo/
      TodoCreateSection.tsx
      TodoBoard.tsx
      TodoSection.tsx
      TodoCard.tsx
      EmptyTodoState.tsx
      types.ts

      detail/
        TodoDetailPage.tsx
        TodoDetailForm.tsx
        TodoDetailTitle.tsx
        TodoImageUploader.tsx
        TodoMemoEditor.tsx
        TodoDetailActions.tsx

  constants/
    api.ts

  features/
    todo/
      api/
        todoApi.ts
      hooks/
        useTodos.ts
        useTodoDetail.ts
        useCreateTodo.ts
        useUpdateTodo.ts
        useDeleteTodo.ts
        useUploadTodoImage.ts
      types/
        todo.ts

  utils/
    validateImageFile.ts
```

<br />

## 🔗 API 연동 구조

서버 상태 관리는 TanStack Query를 사용했습니다.
API 요청 함수는 `features/todo/api/todoApi.ts`에 분리하고, 각 요청은 custom hook으로 감싸 컴포넌트에서 사용할 수 있도록 구성했습니다.

### API 함수

* `getTodos`
* `createTodo`
* `getTodoDetail`
* `updateTodo`
* `deleteTodo`
* `uploadTodoImage`

### React Query Hook

* `useTodos`
* `useCreateTodo`
* `useTodoDetail`
* `useUpdateTodo`
* `useDeleteTodo`
* `useUploadTodoImage`

API 호출 로직과 UI 로직을 분리하여 컴포넌트의 책임을 줄이고, 유지보수하기 쉬운 구조로 구성했습니다.

<br />

## ⚡ 성능 최적화 및 중복 요청 방지

### 1. 중복 요청 방지 처리

사용자가 입력창에서 `Enter` 키를 빠르게 여러 번 누르거나, 추가 버튼을 연속으로 클릭할 경우 동일한 Todo 생성 요청이 중복으로 발생할 수 있습니다.

이를 방지하기 위해 Todo 생성 요청 중에는 `createTodoMutation.isPending` 값을 기준으로 추가 요청을 막았습니다.

```ts
if (createTodoMutation.isPending) return;
```

또한 입력창과 추가 버튼에도 `disabled` 상태를 전달하여 요청이 진행 중일 때는 사용자가 다시 제출하지 못하도록 처리했습니다.

버튼의 `disabled` 처리만으로도 중복 요청을 줄일 수 있지만, 이벤트 함수 내부에서도 한 번 더 검사하여 예외적인 중복 실행을 방어했습니다.

<br />

### 2. Todo별 토글 중복 요청 방지

Todo 완료 상태를 변경하는 체크 버튼의 경우, 여러 Todo 중 특정 Todo만 처리 중인지 구분하기 위해 `Set<number>` 형태의 `pendingToggleTodoIds` 상태를 사용했습니다.

```ts
const [pendingToggleTodoIds, setPendingToggleTodoIds] = useState<Set<number>>(
  () => new Set(),
);
```

같은 Todo의 체크 버튼을 빠르게 여러 번 클릭하면 `GET 상세 + PATCH` 요청이 중복으로 쌓일 수 있습니다.
따라서 이미 처리 중인 Todo id가 `pendingToggleTodoIds`에 포함되어 있으면 추가 요청을 실행하지 않도록 했습니다.

```ts
if (pendingToggleTodoIds.has(todoId)) return;
```

이를 통해 A Todo가 토글 중일 때 전체 목록을 막지 않고, 현재 요청 중인 Todo의 체크 버튼만 중복 클릭을 방지했습니다.

<br />

### 3. 중복 요청 방지로 인한 체감 속도 문제

중복 요청 방지 처리를 적용하면 요청이 완료될 때까지 버튼이 비활성화되기 때문에, 사용자는 앱이 느리게 반응한다고 느낄 수 있습니다.

특히 Todo 완료 상태 변경은 사용자가 즉각적인 반응을 기대하는 기능이므로, 단순히 요청 완료 후 화면을 갱신하는 방식은 체감 속도가 떨어질 수 있습니다.

기존 흐름은 다음과 같습니다.

```txt
체크 버튼 클릭
→ 상세 GET
→ PATCH
→ 목록 GET
→ 화면 갱신
```

이 방식은 데이터 정합성은 안정적이지만, 토글 한 번에 여러 API 요청이 발생해 화면 반영이 느려질 수 있습니다.

<br />

### 4. 낙관적 업데이트 적용

체감 속도를 개선하기 위해 목록 페이지의 Todo 토글에는 낙관적 업데이트를 적용했습니다.

사용자가 체크 버튼을 클릭하면 서버 응답을 기다리기 전에 React Query의 `["todos"]` 캐시를 먼저 수정하여 화면에서 즉시 TODO ↔ DONE 이동이 일어나도록 했습니다.

```ts
queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) =>
  currentTodos.map((todo) =>
    todo.id === todoId
      ? {
          ...todo,
          isCompleted: !todo.isCompleted,
        }
      : todo,
  ),
);
```

이후 백그라운드에서 실제 API 요청을 수행하고, 요청이 실패하면 이전 목록 캐시로 되돌려 서버 상태와 화면 상태가 어긋나지 않도록 처리했습니다.

```ts
queryClient.setQueryData(["todos"], previousTodos);
```

이를 통해 API 요청이 완료되기 전에도 사용자는 즉각적인 화면 변화를 볼 수 있고, 실패 시에는 안전하게 이전 상태로 복구됩니다.

<br />

### 5. 상세 캐시 활용으로 불필요한 GET 요청 최소화

현재 목록 조회 API의 응답에는 `memo`, `imageUrl`이 포함되어 있지 않습니다.

```ts
{
  id: number;
  name: string;
  isCompleted: boolean;
}
```

반면 Todo 수정 API는 `name`, `memo`, `imageUrl`, `isCompleted` 값을 모두 요구합니다.

```ts
{
  name: string;
  memo: string;
  imageUrl: string;
  isCompleted: boolean;
}
```

따라서 목록에서 완료 상태만 변경하더라도 기존 `memo`, `imageUrl`을 보존하기 위해 상세 데이터를 확인해야 합니다.

다만 이미 상세 페이지를 방문한 Todo라면 React Query의 `["todo", todoId]` 캐시에 상세 데이터가 남아 있을 수 있으므로, 먼저 캐시를 확인하고 캐시가 없을 때만 상세 GET 요청을 수행하도록 했습니다.

```ts
const cachedTodoDetail = queryClient.getQueryData<TodoDetail>([
  "todo",
  todoId,
]);

const todoDetail = cachedTodoDetail ?? (await getTodoDetail(todoId));
```

이를 통해 이미 상세 데이터가 있는 경우에는 불필요한 상세 GET 요청을 줄일 수 있습니다.

<br />

### 6. PATCH 응답을 활용한 캐시 즉시 갱신

상세 페이지에서 Todo 이름이나 완료 상태를 수정한 뒤 홈으로 이동할 때, 기존 목록 캐시가 먼저 보이고 이후 재조회 결과로 바뀌는 현상이 발생할 수 있습니다.

이를 방지하기 위해 `PATCH` 성공 응답으로 받은 최신 Todo 데이터를 React Query 캐시에 즉시 반영했습니다.

상세 캐시는 `["todo", updatedTodo.id]` 키로 갱신했습니다.

```ts
queryClient.setQueryData<TodoDetail>(
  ["todo", updatedTodo.id],
  updatedTodo,
);
```

목록 캐시는 `["todos"]` 키에 저장된 배열에서 해당 Todo만 찾아 최신 `name`, `isCompleted` 값으로 교체했습니다.

```ts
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
```

이렇게 하면 상세 페이지에서 수정 후 홈으로 이동했을 때 이전 데이터가 잠깐 보이는 문제를 줄일 수 있습니다.

<br />

### 7. 생성 및 삭제 요청 최적화

Todo 생성의 경우에도 `POST` 성공 후 목록을 다시 GET하기보다, 생성 응답으로 받은 데이터를 `["todos"]` 캐시에 바로 추가하는 방식으로 최적화할 수 있습니다.

```ts
queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) => [
  ...currentTodos,
  {
    id: createdTodo.id,
    name: createdTodo.name,
    isCompleted: createdTodo.isCompleted,
  },
]);
```

삭제의 경우에도 `DELETE` 성공 후 목록 전체를 다시 조회하지 않고, 캐시에서 삭제된 Todo만 제거할 수 있습니다.

```ts
queryClient.setQueryData<TodoListItem[]>(["todos"], (currentTodos = []) =>
  currentTodos.filter((todo) => todo.id !== deletedTodoId),
);
```

이를 통해 생성, 수정, 삭제 이후 불필요한 목록 재조회 요청을 줄이고 화면 반영 속도를 개선했습니다.

<br />

## 🚧 API 구조상 발생하는 한계

현재 API 구조에서는 목록 조회 응답에 `memo`, `imageUrl`이 포함되어 있지 않고, 수정 API는 전체 데이터를 요구합니다.

이로 인해 목록에서 완료 상태만 변경하더라도 기존 `memo`, `imageUrl` 보존을 위해 상세 데이터 확인이 필요합니다.

더 효율적인 API 구조라면 다음과 같이 개선할 수 있습니다.

<br />

### 1. 부분 수정 PATCH 허용

```http
PATCH /items/{itemId}
```

```json
{
  "isCompleted": true
}
```

이 경우 목록에서 완료 상태를 변경할 때 상세 GET 없이 PATCH 요청 한 번으로 처리할 수 있습니다.

<br />

### 2. 목록 API에 상세 필드 포함

```json
[
  {
    "id": 1,
    "name": "할 일",
    "memo": "메모",
    "imageUrl": "https://...",
    "isCompleted": false
  }
]
```

이 경우 목록 데이터만으로도 기존 `memo`, `imageUrl`을 보존한 PATCH 요청을 보낼 수 있습니다.

<br />

### 3. 완료 상태 변경 전용 API 제공

```http
PATCH /items/{itemId}/completion
```

```json
{
  "isCompleted": true
}
```

또는 토글 전용 API가 제공된다면 완료 상태 변경은 단일 요청으로 처리할 수 있어 가장 효율적입니다.

<br />

## ✅ 최종 개선 결과

이번 구현에서는 안정성과 사용자 경험을 모두 고려하여 다음과 같이 처리했습니다.

* Enter 연타 및 버튼 연타로 인한 생성 중복 요청 방지
* Todo별 pending 상태 관리로 특정 Todo의 토글 중복 요청 방지
* 낙관적 업데이트로 토글 UI 즉시 반영
* 실패 시 이전 캐시로 롤백
* 상세 캐시를 활용해 불필요한 상세 GET 요청 최소화
* PATCH 응답으로 상세 캐시와 목록 캐시 즉시 갱신
* 생성, 수정, 삭제 후 불필요한 전체 목록 재조회 최소화

이를 통해 API 요청 중복을 방지하면서도, 사용자가 느끼는 화면 반응 속도를 개선했습니다.

<br />

## 🌐 배포

프로젝트는 Vercel을 통해 배포할 수 있습니다.

배포 시에는 Vercel 프로젝트 설정의 Environment Variables에 아래 환경 변수를 등록해야 합니다.

```env
NEXT_PUBLIC_API_BASE_URL=https://assignment-todolist-api.vercel.app/api
NEXT_PUBLIC_TENANT_ID=본인 tenantId
```

<br />

## 🧭 사용 방법 요약

1. 홈 화면에서 할 일을 입력합니다.
2. `Enter` 키 또는 추가 버튼을 눌러 Todo를 생성합니다.
3. Todo 왼쪽 체크 버튼을 눌러 완료 상태를 변경합니다.
4. Todo 제목을 클릭해 상세 페이지로 이동합니다.
5. 상세 페이지에서 이름, 완료 상태, 메모, 이미지를 수정합니다.
6. 수정 완료 버튼을 눌러 변경 사항을 저장합니다.
7. 삭제 버튼을 눌러 Todo를 삭제할 수 있습니다.
