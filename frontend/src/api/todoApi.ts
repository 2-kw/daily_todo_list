import {CalendarSummary, CreateTodoRequest, Todo, UpdateTodoRequest} from "../types/Todo";
import {apiClient} from "./apiClient";

// 할 일 조회
export async function getTodos(date: string): Promise<Todo[]> {
    const response = await apiClient.get<Todo[]>("/todos", {
        params: {date}
    });
    return response.data;
}

// 할 일 저장
export async function createTodo(data: CreateTodoRequest) : Promise<Todo> {
    const response = await apiClient.post<Todo>("/todos", data);
    return response.data;
}

// 할 일 수정
export async function updateTodo(id: number, data: UpdateTodoRequest) : Promise<void> {
    await apiClient.patch<void>(`/todos/${id}`, data);
}

// 할 일 완료 여부 업데이트
export async function updateCompletion(id:number, completed: boolean): Promise<void> {
    await apiClient.post<void>(`/todos/${id}/completed`, {completed});
}

// 할 일 삭제
export async function deleteTodoById(id: number): Promise<void> {
    await apiClient.delete<void>(`/todos/${id}`);
}

// 월별 할 일 개수 조회
export async function findCalendarSummary(month: string): Promise<CalendarSummary[]> {
    const response = await apiClient.get<CalendarSummary[]>(
        "/todos/calendar-summary",
        {params: {month}}
    )
    return response.data;
}

// 할 일 미루기
export async function postponeTodo(id: number, todoDate: string): Promise<void> {
    await apiClient.patch<void>(`/todos/${id}/date`, {todoDate});
}