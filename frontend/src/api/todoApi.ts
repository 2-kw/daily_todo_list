import {CalendarSummary, CreateTodoRequest, Todo, UpdateTodoRequest} from "../types/Todo";


export const BASE_URL = "http://192.168.11.17:8080/api/todos";

// 할 일 조회
export async function getTodos(date: string): Promise<Todo[]> {
    const response = await fetch(`${BASE_URL}?date=${date}`);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// 할 일 저장
export async function createTodo(data: CreateTodoRequest) : Promise<Todo> {
    const response = await fetch(`${BASE_URL}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// 할 일 수정
export async function updateTodo(id: number, data: UpdateTodoRequest) : Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
}

// 할 일 완료 여부 업데이트
export async function updateCompletion(id:number, completed: boolean): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}/completed`,  {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({completed}),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
}

// 할 일 삭제
export async function deleteTodoById(id: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
}

// 월별 할 일 개수 조회
export async function findCalendarSummary(month: string): Promise<CalendarSummary[]> {
    const response = await fetch(`${BASE_URL}/calendar-summary?month=${month}`, {
        method: 'GET',
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// 할 일 미루기
export async function postponeTodo(id: number, todoDate: string): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}/date`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({todoDate}),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
}