// 날짜 포맷팅
export function formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// 오늘 날짜
export function getToday(): string {
    return formatDate(new Date());
}

// 날짜 이동
export function moveDate(date: string, amount: number): string {
    const target = new Date(`${date}T00:00:00`);
    target.setDate(target.getDate() + amount);
    return formatDate(target);
}

// 시간 포맷팅
export function formatTime(date: Date): string {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours}:${minutes}`;
}