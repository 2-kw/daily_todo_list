import {ScreenStyles} from "../styles/appStyles";
import {Text, View} from "react-native";
import TodoHeader from "../component/todo/TodoHeader";
import DateNavigator from "../component/todo/DateNavigator";
import ProgressCard from "../component/todo/ProgressCard";
import TodoListSection from "../component/todo/TodoListSection";
import TodoFormModal from "../component/todo/TodoFormModal";
import {useEffect, useState} from "react";
import {Todo} from "../types/Todo";
import {createTodo, deleteTodoById, getTodos, postponeTodo, updateCompletion, updateTodo} from "../api/todoApi";
import TodoCreateButton from "../component/todo/TodoCreateButton";
import {formatDate} from "../utils/DateUtils";

type ScreenProps = {
    styles: ScreenStyles;
    isDarkTheme: boolean;
    onChangeTheme: (enabled: boolean) => void;
    selectedDate: string;
    onGoToPreviousDay: () => void;
    onGoToNextDay: () => void;
    onGoToToday: () => void;
    onOpenCalendar: () => void;
};

export default function TodoScreen({styles, isDarkTheme, onChangeTheme, selectedDate, onGoToPreviousDay, onGoToNextDay, onGoToToday, onOpenCalendar}: ScreenProps) {

    // 할 일 목록 상태 관리
    const [todos, setTodos] = useState<Todo[]>([]);
    // 수정 중인 할 일 상태 관리
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
    // 폼이 열리는 시점을 관리
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    // 목록 조회 상태 관리
    const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    // 할 일 등록 및 수정 실패 상태 관리
    const [formError, setFormError] = useState<string | null>(null);
    // 삭제, 완료 변경, 미루기 실패 상태 관리
    const [actionError, setActionError] = useState<string | null>(null);

    // 할 일 총 개수
    const totalCount = todos.length;
    // 완료된 할 일 개수
    const completedCount = todos.filter(todo => todo.completed).length;
    // 달성률
    const completedRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

    // 할 일 목록 렌더링 시점 관리
    useEffect(() => {
        setLoadStatus('loading');
        const fetchTodo = async () => {
            try {
                const response = await getTodos(selectedDate);
                setTodos(response);
                setLoadStatus('ready');
            } catch (error) {
                console.error(error);
                setLoadStatus('error');
            }
        };

        fetchTodo();
    }, [selectedDate]);

    // 할 일 저장 및 수정 함수
    const saveTodo = async (title: string, todoTime: string | null)=> {
        try {
            if(editingTodo === null) {
                // 저장
                await createTodo({title, todoDate: selectedDate, todoTime});
            } else {
                // 수정
                await updateTodo(editingTodo.id, {title, todoTime});
            }
        } catch (error) {
            console.error(error);

            setFormError(editingTodo === null ? '할 일을 등록하지 못했습니다.' : '할 일을 수정하지 못했습니다.');
            // 등록 또는 수정에 실패했을 때 모달이 닫히지 않고 입력 값을 유지
            return;
        }
        closeModal();

        // 할 일 불러오기
        const data = await getTodos(selectedDate);
        setTodos(data);
    };

    // 할 일 완료 상태 업데이트 함수
    const updateTodoCompletion = async (
        todoId: number,
        completed: boolean
    ) => {
        try{
            await updateCompletion(todoId, completed);

            const data = await getTodos(selectedDate);
            setTodos(data);
        } catch (error) {
            console.error(error);
            setActionError('할 일 완료 상태를 변경하지 못했어요.')
        }
    }

    // 할 일 삭제 함수
    const deleteTodo = async (todoId: number) => {
        try {
            await deleteTodoById(todoId);

            const data = await getTodos(selectedDate);
            setTodos(data);
        } catch (error) {
            console.error(error);
            setActionError('할 일을 삭제하지 못했어요.')
        }
    }

    // 할 일 미루기 함수
    const handlePostponeTodo = async (todo: Todo) => {

        // 완료된 할 일인지 검사
        if(todo.completed) {
            return;
        }

        try {
            const todoDate = new Date(todo.todoDate);
            todoDate.setDate(todoDate.getDate()+1);

            await postponeTodo(todo.id, formatDate(todoDate));
            // 성공 시 목록에서 제거
            setTodos(prevTodos => prevTodos.filter(t => t.id !== todo.id));
        } catch (error) {
            console.error(error);
            setActionError('할 일을 미루지 못했습니다.');
        }

    };

    // 할 일 추가 모달 열기 함수
    const openCreateModal = () => {
        setIsModalOpen(true);
        setEditingTodo(null);
    }

    // 할 일 수정 모달 열기 함수
    const openEditModal = (todo: Todo) => {
        setIsModalOpen(true);
        setEditingTodo(todo);
    }

    // 모달 닫기 함수
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTodo(null);
    }
  return (
      <View style={styles.screen}>
        <TodoHeader
            styles={styles}
            isDarkMode={isDarkTheme}
            onChangeTheme={onChangeTheme}
            selectedDate={selectedDate}
        />
        <DateNavigator
            styles={styles}
            onGoToPreviousDay={onGoToPreviousDay}
            onGoToNextDay={onGoToNextDay}
            onGoToToday={onGoToToday}
            onOpenCalendar={onOpenCalendar}
        />
        <ProgressCard
            styles={styles}
            totalCount={totalCount}
            completedCount={completedCount}
            completedRate={completedRate}
        />
        <TodoCreateButton
            styles={styles}
            onOpenCreateModal={openCreateModal}
        />
        {actionError && <Text style={styles.error}>{actionError}</Text>}
        <TodoFormModal
            styles={styles}
            visible={isModalOpen}
            editingTodo={editingTodo}
            onClose={closeModal}
            onSaveTodo={saveTodo}
            formError={formError}
        />
          {loadStatus === 'loading' && (
              <Text style={styles.loading}>할 일을 불러오는 중입니다.</Text>
          )}

          {loadStatus === 'error' && (
              <Text style={styles.error}>할 일을 불러오지 못했습니다.</Text>
          )}

          {loadStatus === 'ready' && (
              <TodoListSection
                  styles={styles}
                  todos={todos}
                  onEdit={openEditModal}
                  onUpdateCompletion={updateTodoCompletion}
                  onDelete={deleteTodo}
                  onPostpone={handlePostponeTodo}
              />
          )}
      </View>
  )
}