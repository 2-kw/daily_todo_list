import * as Notifications from 'expo-notifications';
import {Platform} from 'react-native';

const CHANNEL_ID = 'todo-reminders';
const REMINDER_PREFIX = 'daily-todo';

// 알림이 필요한 할 일 객체
type ReminderTodo = {
    id: number;         // 할 일 id
    title: string;      // 할 일 제목
    todoDate: string;   // 할 일 날짜
    todoTime: string;   // 할 일 시간
}

/**
 * 알림 설정
 */
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

/**
 * 알림이 필요한 할 일의 알림 시간을 반환
 */
function getReminderTimestamp(todo: ReminderTodo): number {
    const [year, month, day] = todo.todoDate.split('-').map(Number);
    const [hour, minute] = todo.todoTime.split(':').map(Number);

    return new Date(year, month - 1, day, hour, minute).getTime();
}

/**
 * 서버의 할 일을 기준으로 휴대폰에 알림 예약을 맞춰주는 함수
 * @param apiBaseUrl    백엔드 서버 주소
 * @param askPermission 알림 권한이 필요할 때 사용자에게 요청할지 여부
 */
async function updateReminders(apiBaseUrl: string, askPermission: boolean): Promise<boolean> {
    // android는 알림 채널이라는 설정 단위가 있기 때문에 설정을 해줘야 함
    if(Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
            name: 'TODO 알림',
            // 알림을 높은 중요도로 설정
            importance: Notifications.AndroidImportance.HIGH,
        });
    }

    // 설정 앱에서 현재 앱의 알림 권한 상태를 확인
    let permission = await Notifications.getPermissionsAsync();

    // 설정 앱에서 알림 권한이 없을 경우 사용자에게 요청
    if(!permission.granted && askPermission) {
        permission = await Notifications.requestPermissionsAsync();
    }

    // 할 일 목록 중 알림이 필요한 할 일 목록을 가져옴
    const response = await fetch(`${apiBaseUrl}/api/todos/reminders`);

    if(!permission.granted) {
        return false;
    }

    const todos: ReminderTodo[] = await response.json();
    const targets = new Map<string, {title: string; timestamp:number}>();

    // 서버에서 조회한 할 일 목록을 이용하여 알림을 설정
    for(const todo of todos) {
        const timestamp = getReminderTimestamp(todo);

        // 현재 시간보다 미래라면 target에 추가
        if(timestamp > Date.now()) {
            targets.set(`${REMINDER_PREFIX}${todo.id}`, { title: todo.title, timestamp });
        }
    }

    // 앱에서 이전에 예약해 둔 알림 목록을 조회
    // 시간 변경이나 삭제의 경우에 어떤 예약을 취소해야 하는지 알기 위해
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();

    // 예약된 알림 목록을 순회하면서 현재 목록에 없는 경우 취소
    for (const item of scheduled) {
        if(!item.identifier.startsWith(REMINDER_PREFIX)) {
            continue;
        }

        // 현재 알림이 필요한 할 일
        const target = targets.get(item.identifier);
        // 예약된 알림과 현재 목록의 일치 여부를 확인
        // data가 null이거나 undefined이면 그 자리에서 undefined를 반환
        const matches = target !== undefined && item.content.body === target.title && item.content.data?.scheduledAt === target.timestamp;

        // 일치하면 추가 목록에서 제거
        if(matches) {
            targets.delete(item.identifier);
        }
        // 일치하지 않으면 앱 알림에서 제거
        else {
            await Notifications.cancelScheduledNotificationAsync(item.identifier);
        }
    }

    // 새로운 알림이 있는 경우 추가
    for (const [identifier, target] of targets) {
        if (target.timestamp <= Date.now()) {
            continue;
        }

        // 알림 추가
        await Notifications.scheduleNotificationAsync({
            identifier,
            content: {
                title: 'TODO 알림',
                body: target.title,
                sound: 'default',
                data: { scheduledAt: target.timestamp },
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: target.timestamp,
                channelId: CHANNEL_ID,
            },
        });
    }

    return true;
}

let syncQueue: Promise<void> = Promise.resolve();

/**
 * 할 일 알림 갱신
 *  - 할 일 추가
 *  - 할 일 수정
 *  - 할 일 삭제
 *  - 완료 상태 변경
 *
 * @param apiBaseUrl    백엔드 서버 주소
 * @param askPermission 알림 권한이 필요할 때 사용자에게 요청할지 여부
 */
export function syncTodoReminders(apiBaseUrl: string, askPermission = false): Promise<boolean> {
    // 직전 작업이 끝난 경우 updateReminders 함수를 실행
    const sync = syncQueue.then(() => updateReminders(apiBaseUrl, askPermission));
    syncQueue = sync.then(() => undefined, () => undefined);
    return sync;
}