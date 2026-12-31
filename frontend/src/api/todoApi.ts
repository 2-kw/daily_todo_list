import {FindCalendarSummaryResponse, CreateTodoRequest, TodoResponse, UpdateTodoRequest, UpdateTodoCompletionRequest, PostponeTodoRequest} from "../types/TodoResponse";
import {apiClient} from "./apiClient";

// 할 일 조회
export async function getTodos(date: string): Promise<TodoResponse[]> {
    const response = await apiClient.get<TodoResponse[]>("/todos", {
        params: {date}
    });
    return response.data;
}

// 할 일 저장
export async function createTodo(data: CreateTodoRequest) : Promise<TodoResponse> {
    const response = await apiClient.post<TodoResponse>("/todos", data);
    return response.data;
}

// 할 일 수정
export async function updateTodo(id: number, data: UpdateTodoRequest) : Promise<void> {
    await apiClient.patch<void>(`/todos/${id}`, data);
}

// 할 일 완료 여부 업데이트
export async function updateCompletion(id:number, data: UpdateTodoCompletionRequest): Promise<void> {
    await apiClient.post<void>(`/todos/${id}/completed`, data);
}

// 할 일 삭제
export async function deleteTodoById(id: number): Promise<void> {
    await apiClient.delete<void>(`/todos/${id}`);
}

// 월별 할 일 개수 조회
export async function findCalendarSummary(month: string): Promise<FindCalendarSummaryResponse[]> {
    const response = await apiClient.get<FindCalendarSummaryResponse[]>(
        "/todos/calendar-summary",
        {params: {month}}
    )
    return response.data;
}

// 할 일 미루기
export async function postponeTodo(id: number, data: PostponeTodoRequest): Promise<void> {
    await apiClient.patch<void>(`/todos/${id}/date`, data);
}