// 할 일
export type Todo = {
    id: number;
    title: string;
    completed: boolean;
    todoDate: string;
    todoTime: string | null;
};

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

// 할 일 요약
export type CalendarSummary = {
    todoDate: string;
    totalCount: number;
    completedCount: number;
};