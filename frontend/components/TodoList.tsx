import type { ReactElement } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { styles, type AppTheme } from '../App.styles';
import { ActionButton } from './ActionButton';

// 할 일 객체
export type Todo = {
    id: number;
    title: string;
    completed: boolean;
    todoTime: string | null;
};

// TodoList가 화면을 그리기 위해 받아야 할 값과 함수의 정보를 정의
type TodoListProps = {
    theme: AppTheme;                        // 다크, 라이트모드
    header: ReactElement;                   // App.tsx에서 만든 목록 위쪽 화면
    todos: Todo[];                          // 화면에 표시할 할 일 목록
    isReady: boolean;                       // 조회 상태가 완료되었는지 여부
    isSaving: boolean;                      // 저장 요청이 진행 중인지 여부
    onToggleTodo: (todo: Todo) => void;     // 완료 변경 요청 함수
    onEditTodo: (todo: Todo) => void;       // 수정 요청 함수
    onDeleteTodo: (id: number) => void;     // 삭제 요청 함수
    emptyMessage: string;                   // 목록이 비어있을 때 표시할 메시지
    canPostpone: boolean;                   // 할 일을 내일로 미루는 기능 사용 가능 여부
    onPostponeTodo: (todo:Todo) => void;    // 할 일을 내일로 미루는 요청 함수
};

// 할 일 목록을 그리는 컴포넌트
export function TodoList({theme, header, todos, isReady, isSaving, onToggleTodo, onEditTodo, onDeleteTodo, emptyMessage, canPostpone, onPostponeTodo}: TodoListProps) {
    const themedStyles = theme.styles;

    return (
        // 배열을 받아 스크롤할 수 있는 목록을 그리는 리액트 컴포넌트
        <FlatList
            style={styles.viewport}
            contentContainerStyle={styles.pageContent}
            // 키보드가 열린 상태로 등록버튼을 클릭했을 때 키보드가 사라지도록 설정
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={header}
            // 할 일이 비어있을 때
            ListEmptyComponent={isReady ? (
                <View style={[styles.emptyState, themedStyles.surface]}>
                    <Text style={[styles.feedbackText, themedStyles.mutedText]}>{emptyMessage}</Text>
                </View>
            ) : undefined}
            // 조회가 완료된 경우 할 일 목록 데이터
            data={isReady ? todos : []}
            // 각 행에 고유한 id를 부여
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <View style={[styles.todoCard, themedStyles.surface]}>
                    <Pressable
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: item.completed, disabled: isSaving }}
                        style={({ pressed }) => [styles.todoToggle, pressed && styles.pressed,]}
                        onPress={() => onToggleTodo(item)}
                        disabled={isSaving}
                    >
                        <View style={[styles.checkbox, item.completed ? themedStyles.completedCheckbox : themedStyles.pendingCheckbox,]}>
                            {item.completed && (<Text style={[styles.checkmark, themedStyles.successText]}>✓</Text>)}
                        </View>
                        <View style={styles.grow}>
                            <Text
                                lineBreakStrategyIOS="hangul-word"
                                style={[styles.todoTitle, item.completed ? themedStyles.mutedText : themedStyles.text, item.completed && styles.completedTitle,]}
                            >
                                {item.title}
                            </Text>
                            <Text style={[styles.todoDetails, item.completed ? themedStyles.successText : themedStyles.mutedText,]}>
                                {item.todoTime ? `${item.todoTime} · ` : ''}
                                {item.completed ? '완료' : '미완료'}
                            </Text>
                        </View>
                    </Pressable>
                    {canPostpone && !item.completed && (
                        <ActionButton title="미루기" onPress={() => onPostponeTodo(item)} theme={theme} disabled={isSaving} style={styles.todoAction}/>
                    )}
                    <ActionButton title="수정" onPress={() => onEditTodo(item)} theme={theme} style={styles.todoAction}/>
                    <ActionButton title="삭제" onPress={() => onDeleteTodo(item.id)} theme={theme} tone="danger" style={styles.todoAction}/>
                </View>
            )}
        />
    );
}
