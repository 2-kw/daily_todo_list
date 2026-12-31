// 할 일 생성 요청
export type CreateTodoRequest = {
    title: string;
    todoDate: string;
    todoTime: string | null;
};

// 할 일 수정 요청
export type UpdateTodoRequest = {
    title: string;
    todoTime: string | null;
};

// 할 일 완료 수정 요청
export type UpdateTodoCompletionRequest = {
    completed: boolean;
};

// 할 일 연기 요청
export type PostponeTodoRequest = {
    todoDate: string;
}

// 할 일
export type TodoResponse = {
    id: number;
    title: string;
    completed: boolean;
    todoDate: string;
    todoTime: string | null;
};

// 할 일 요약
export type FindCalendarSummaryResponse = {
    todoDate: string;
    totalCount: number;
    completedCount: number;
};