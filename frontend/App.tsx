import {useCallback, useEffect, useMemo, useState} from "react";
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Modal,
    Platform, Pressable, ScrollView,
    Switch,
    Text,
    TextInput,
    View
} from 'react-native';
import {StatusBar} from "expo-status-bar";
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import {syncTodoReminders} from './todoReminders';
import { appThemes, progressWidth, styles } from './App.styles';
import { ActionButton } from './components/ActionButton';
import { TodoCalendar } from './components/TodoCalendar';
import { TodoForm } from './components/TodoForm';
// 타입이 선언되어 있을 경우 type을 선언 + Javascript 변환 시 제거 됨
import { TodoList, type Todo } from './components/TodoList';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://192.168.11.17:8080';
// 핸드폰 스토리지 key 추가
const THEME_STORAGE_KEY = 'daily-todo.theme';

function formatLocalDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function getTomorrowDate(): string {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatLocalDate(tomorrow);
}

function formatLocalTime(date: Date): string {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours}:${minutes}`;
}

export default function App() {

    // 할 일 상태
    const [todos, setTodos] = useState<Todo[]>([]);
    // 수정하고 있는 할 일 제목 상태
    const [draftTitle, setDraftTitle] = useState('');
    // 수정하고 있는 할 일 id 상태
    const [editingId, setEditingId] = useState<number | null>(null);
    // 할 일 수정 중인지 여부
    const isEditing = editingId !== null;
    // 백엔드 응답 상태
    const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    // 저장 중 여부 상태
    const [isSaving, setIsSaving] = useState(false);
    // 저장 중 발생한 에러 상태
    const [saveError, setSaveError] = useState('');
    // 선택된 날짜 상태
    const [selectedDate, setSelectedDate] = useState(() => formatLocalDate(new Date()));
    // 할 일 목록 총 개수
    const totalCount = todos.length;
    // 완료된 할 일 개수
    const completedCount = todos.filter((todo) => todo.completed).length;
    // 완료율
    const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
    // 현재 페이지가 할 일 목록인지 달력인지의 상태
    const [screen, setScreen] = useState<'list' | 'calendar'>('list');
    // 다크모드 여부 상태
    const [isDarkMode, setIsDarkMode] = useState(false);
    // 수정하고 있는 할 일 시간 상태
    const [draftTime, setDraftTime] = useState<string | null>(null);
    const [pickerTime, setPickerTime] = useState<Date | null>(null);
    // 알림 메시지 상태
    const [reminderMessage, setReminderMessage] = useState('');
    // 알림 기능 활성화 중 여부 상태
    const [isEnablingReminders, setIsEnablingReminders] = useState(false);
    // 검색어
    const [searchText, setSearchText] = useState('');
    // 검색어(소문자변환)
    const keyword = searchText.trim().toLowerCase();
    // 테마 상태
    const [isThemeBusy, setIsThemeBusy] = useState(true);
    // 하단 폼 열고 닫기 상태
    const [isFormOpen, setIsFormOpen] = useState(false);

    const theme = isDarkMode ? appThemes.dark : appThemes.light;
    const themedStyles = theme.styles;

    /**
     * 할 일 목록을 검색하는 훅
     *  - 계산한 배열을 기억
     *  - todos나 keyword가 변경될 경우 다시 계산
     */
    const visibleTodos = useMemo(() => {
        if(keyword === '') {
            return todos;
        }
        return todos.filter((todo) => todo.title.toLowerCase().includes(keyword))
    }, [todos, keyword])

    /**
     * 할 일 알림을 갱신하는 함수
     *  - useCallback: 같은 함수를 꺼내 쓰게 해줌
     *  - React가 [refreshReminders]를 비교하고, 값이 같으니 그 useEffect의 재실행을 건너뛰어요.
     */
    const refreshReminders = useCallback(() => {
        syncTodoReminders(API_BASE_URL)
            .then((enabled) => {
                if(enabled) {
                    setReminderMessage('');
                }
            })
            .catch(() => {
                setReminderMessage('할 일 알림을 갱신하지 못했어요.');
            });
    }, []);

    useEffect(() => {
        refreshReminders();
    }, [refreshReminders])

    /**
     * 할일을 불러오는 훅
     */
    useEffect(() => {
        // 시작한 요청을 취소할 때 쓰는 객체
        const controller = new AbortController();
        // 할일 목록 로드
        async function loadTodos() {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/todos?date=${selectedDate}`,
                    {signal: controller.signal}
                );

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const data: Todo[] = await response.json();

                // 취소 요청이 없다면 todo 세팅
                if (!controller.signal.aborted) {
                    setTodos(data);
                    setLoadStatus('ready');
                }
            } catch {
                if (!controller.signal.aborted) {
                    setLoadStatus('error');
                }
            }
        }
        loadTodos();
        return () => controller.abort();
    }, [selectedDate]);

    useEffect(() => {
        let active = true;

        async function restoreTheme() {
            try {
                const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);

                if(active) {
                    setIsDarkMode(savedTheme === 'dark');
                }
            }catch (error) {
                console.error('테마 설정을 불러오지 못했어요.', error);
            }finally {
                if (active) {
                    setIsThemeBusy(false);
                }
            }
        }
        restoreTheme();

        return () => {
            active = false;
        }
    }, []);

    /**
     * 할 일 저장 및 수정
     */
    async function saveTodo() {
        // 변경된 제목
        const title = draftTitle.trim();

        // 제목이 없거나 저장 중일 경우 return
        if(title === '' || isSaving) {
            return;
        }

        const todoTime = draftTime;
        const id = editingId;
        // id의 존재여부를 기준으로 저장인지 수정인지 결정
        const endpoint = id === null ? '/api/todos' : `/api/todos/${id}`;
        // id의 존재여부를 기준으로 백엔드에 전송할 데이터를 결정
        const payload = id === null ? { title, todoDate: selectedDate, todoTime } : { title, todoTime };

        setSaveError('');
        setIsSaving(true);

        try {
            // 백엔드 요청
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: id === null ? 'POST' : 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if(!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            // 저장인 경우
            if (id === null) {
                const savedTodo: Todo = await response.json();
                // 저장한 할 일를 할 일 목록에 추가
                // 암시적 반환(implicit return) 표현식을 바로 쓰면 return 생략하고 그 결과를 반환 가능
                setTodos((currentTodos) => [...currentTodos, savedTodo]);
            }
            // 수정인 경우
            else {
                setTodos((currentTodos) => {
                    return currentTodos.map((todo) => {
                        if (todo.id === id) {
                            // 기존에 할 일 목록 중에 수정한 id가 일치하는 것을 찾아서 제목과 시간을 수정
                            // 암시적 반환(implicit return) {}로 함수 본문을 열면 return으로 결과를 반환해야 함
                            return { ...todo, title, todoTime };
                        }
                        // 수정된 최종 전체 할 일를 반환
                        return todo;
                    });
                });
            }

            closeForm();
            // 할 일 추가 및 수정 후 할 일 알림 갱신
            refreshReminders();
        } catch {
            setSaveError('할 일의 저장 결과를 확인하지 못했어요.');
        } finally {
            setIsSaving(false);
        }

    }

    /**
     * 할 일의 완료 상태를 변경하는 함수
     * @param todo {@link Todo}
     */
    async function toggleTodo(todo: Todo) {
        // 현재 저장 중이면 return
        if(isSaving) {
            return;
        }

        // 완료여부 변환
        const completed = !todo.completed;
        setSaveError('');
        setIsSaving(true);

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/todos/${todo.id}/completed`,
                {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json',},
                    body: JSON.stringify({completed}),
                }
            );

            if(!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            // 변경된 할 일의 완료여부를 반영하고 반영된 할 일 목록을 return
            setTodos((currentTodos) => {
                return currentTodos.map((currentTodo) => {
                    if(currentTodo.id === todo.id) {
                        // 기존 할 일 목록에서 완료여부만 변환해서 반환
                        // completed: completed가 completed로 생략된 표현
                        return {...currentTodo, completed};
                    }
                    return currentTodo;
                });
            });
            // 완료 상태 업데이트 이후 할 일 알림 갱신
            refreshReminders();
        } catch {
            setSaveError('완료 상태의 저장 결과를 확인하지 못했어요.');
        } finally {
            setIsSaving(false);
        }
    }

    /**
     * 할 일 삭제
     * @param id 할 일 id
     */
    async function deleteTodo(id: number) {
        if(isSaving) {
            return;
        }

        setSaveError('');
        setIsSaving(true);

        try {
            // 삭제 요청
            const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
                method: 'DELETE',
            });

            if(!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            // 기존 할 일 목록에서 삭제된 할 일를 제외한 새로운 할 일 목록으로 갱신
            setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));

            if(id === editingId) {
                resetForm();
            }
            // 할 일 삭제 후 할 일 알림 갱신
            refreshReminders();
        } catch {
            setSaveError('할 일의 삭제 결과를 확인하지 못했어요.');
        } finally {
            setIsSaving(false);
        }
    }

    /**
     * 할 일 내일로 미루기
     */
    async function postponeTodo(todo: Todo) {
        const todoDate = getTomorrowDate();

        if(isSaving || todo.completed || selectedDate >= todoDate) {
            return;
        }

        setSaveError('');
        setIsSaving(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/todos/${todo.id}/date`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ todoDate }),
            });

            if(!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            setTodos((currentTodos) =>currentTodos.filter((item) => item.id !== todo.id));
            refreshReminders();
        } catch {
            setSaveError('할 일을 내일로 미루지 못했어요.');
        } finally {
            setIsSaving(false);
        }
    }

    /**
     * 할 일를 수정 모드로 전환
     * @param todo Todo 객체
     */
    function startEditing(todo: Todo) {
        // 수정 모드로 변환 시 해당 할 일 정보를 수정 폼에 세팅
        setEditingId(todo.id);
        setDraftTitle(todo.title);
        setDraftTime(todo.todoTime ?? null);
        setPickerTime(null);
        setSaveError('');
        setIsFormOpen(true);
    }

    /**
     * 수정 모드에서 사용할 폼을 초기화
     */
    function resetForm() {
        setEditingId(null);
        setDraftTitle('');
        setDraftTime(null);
        setPickerTime(null);
    }

    /**
     * 폼이 열릴 때 입력 폼을 비우는 함수
     */
    function startCreating() {
        resetForm();
        setSaveError('');
        setIsFormOpen(true);
    }

    /**
     * 하단 폼 영역 닫기 함수
     */
    function closeForm() {
        Keyboard.dismiss();
        resetForm();
        setSaveError('');
        setIsFormOpen(false);
    }

    /**
     * 수정 모드에서 사용할 폼의 값을 선택한 날짜로 설정
     * @param date 선택한 날짜
     */
    function selectDate(date: string) {
        if(isSaving || date === selectedDate) {
            return;
        }

        // 날짜가 변경되면 폼 초기화, 에러 초기화, 로딩 상태 설정, 선택된 날짜 초기화
        resetForm();
        setSaveError('');
        setLoadStatus('loading');
        setSelectedDate(date);
    }

    /**
     * 선택한 날짜를 이동
     * @param offset 이동할 날짜 수
     */
    function moveDate(offset: -1 | 1) { // 리터럴 타입
        const [year, month, day] = selectedDate.split('-').map(Number);
        const nextDate = new Date(year, month - 1, day + offset);

        selectDate(formatLocalDate(nextDate));
    }

    // 달력 화면인 경우
    if (screen === 'calendar') {
        return (
            <TodoCalendar
                selectedDate={selectedDate}
                theme={theme}
                onBack={() => setScreen('list')}
                onDayPress={(day) => {
                    selectDate(day.dateString);
                    setScreen('list');
                }}
                apiBaseUrl={API_BASE_URL}
            />
        );
    }

    /**
     * 시간 선택 팝업을 열고, 선택한 시간을 폼에 세팅
     */
    function openTimePicker() {
        // 제목을 쓰다가 시간 선택을 할경우 키보드를 내림
        Keyboard.dismiss();

        const initialTime = new Date();

        // 기존에 선택된 시간이 있다면 그 시간을 보여줌(수정의 경우)
        if(draftTime !== null) {
            const [hours, minutes] = draftTime.split(":").map(Number);
            initialTime.setHours(hours, minutes, 0, 0);
        }

        // android의 경우
        if(Platform.OS === 'android') {
            DateTimePickerAndroid.open({
                value: initialTime,
                mode: 'time',
                display: 'spinner',
                onValueChange: (_event, date) => {
                    setDraftTime(formatLocalTime(date));
                }
            });
            return;
        }
        // iOS의 경우
        setPickerTime(initialTime);
    }

    /**
     * 할 일 알림 켜기
     */
    async function enableTodoReminders() {
        setIsEnablingReminders(true);

        try {
            // 현재 앱 설정에서 알림이 허용되있는지 확인하고 알림을 켬
            const enabled = await syncTodoReminders(API_BASE_URL, true);
            setReminderMessage(enabled ? '할 일 알림을 켰어요.' : '휴대폰 설정에서 앱의 알림을 허용해 주세요.');
        } catch {
            setReminderMessage('할 일 알림을 예약하지 못했어요.');
        } finally {
            setIsEnablingReminders(false);
        }
    }

    async function changeTheme(enabled: boolean) {
        if(isThemeBusy) {
            return;
        }

        setIsThemeBusy(true);

        try {
            const themeName = enabled ? 'dark' : 'light';
            await AsyncStorage.setItem(THEME_STORAGE_KEY, themeName);
            setIsDarkMode(enabled);
        }catch (error) {
            console.warn('테마 설정을 저장하지 못했어요.', error);
        }finally {
            setIsThemeBusy(false);
        }
    }

    const listHeader = (
        <View>
            <View style={styles.heading}>
                <View style={styles.grow}>
                    <Text style={[styles.dateLabel, themedStyles.accentText]}>{selectedDate}</Text>
                    <Text style={[styles.pageTitle, themedStyles.text]}>DAILY TODO</Text>
                </View>
                <View style={[styles.appearance, themedStyles.surface]}>
                    <Text style={[styles.controlLabel, themedStyles.mutedText]}>다크 모드</Text>
                    <Switch accessibilityLabel="다크 모드" value={isDarkMode} onValueChange={changeTheme} disabled={isThemeBusy}{...theme.switchColors}/>
                </View>
            </View>

            <View style={[styles.dateNavigation, themedStyles.surface]}>
                <ActionButton title="이전 날" onPress={() => moveDate(-1)} disabled={isSaving} theme={theme} style={styles.dateButton}/>
                <ActionButton title="오늘" onPress={() => selectDate(formatLocalDate(new Date()))} disabled={isSaving} theme={theme} style={styles.dateButton}/>
                <ActionButton title="다음 날" onPress={() => moveDate(1)} disabled={isSaving} theme={theme} style={styles.dateButton}/>
                <ActionButton title="달력" onPress={() => setScreen('calendar')} disabled={isSaving} theme={theme} tone="accent" style={styles.dateButton}/>
            </View>

            {loadStatus === 'ready' && (
                <>
                    <View style={[styles.progressCard, themedStyles.progressCard]}>
                        <View pointerEvents="none" style={[styles.progressHalo, themedStyles.progressHalo]}/>
                        <View style={styles.progressHeadline}>
                            <View style={styles.grow}>
                                <Text style={[styles.progressLabel, themedStyles.progressText]}>달성률</Text>
                                <Text style={[styles.progressDetail, themedStyles.progressMutedText]}>{totalCount}개 중 {completedCount}개 완료</Text>
                            </View>
                            <Text style={[styles.progressNumber, themedStyles.progressText]}>
                                {completionRate}<Text style={styles.progressUnit}>%</Text>
                            </Text>
                        </View>
                        <View
                            accessibilityRole="progressbar"
                            accessibilityLabel="할 일 달성률"
                            accessibilityValue={{ min: 0, max: 100, now: completionRate }}
                            style={[styles.progressTrack, themedStyles.progressTrack]}
                        >
                            <View style={[styles.progressValue, themedStyles.progressFill, progressWidth(completionRate),]}/>
                        </View>
                    </View>

                    <ActionButton title={"TODO 추가"} onPress={startCreating} theme={theme} disabled={isSaving} tone="primary"></ActionButton>

                </>
            )}
            {loadStatus === 'ready' && (
                <TextInput
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder="제목 검색"
                    placeholderTextColor={theme.inputPlaceholderColor}
                    style={[styles.titleInput, themedStyles.titleInput]}
                />
            )}

            <View style={styles.listHeading}>
                <Text style={[styles.sectionTitle, themedStyles.text]}>할 일 목록</Text>
                {!isFormOpen && saveError !== '' && (
                    <Text style={[styles.formStatus, themedStyles.errorText]}>{saveError}</Text>
                )}
                <ActionButton title="할 일 알림 켜기" onPress={enableTodoReminders} disabled={isEnablingReminders} theme={theme} tone="accent"/>
            </View>
            {reminderMessage !== '' && (
                <View style={[styles.feedback, themedStyles.reminderNotice]}>
                    <Text style={[styles.feedbackText, themedStyles.text]}>{reminderMessage}</Text>
                </View>
            )}
            {loadStatus === 'loading' && (
                <View style={[styles.feedback, styles.actionRow, themedStyles.surface]}>
                    <ActivityIndicator color={theme.activityIndicatorColor} />
                    <Text style={[styles.feedbackText, styles.grow, themedStyles.mutedText]}>
                        할 일을 불러오는 중…
                    </Text>
                </View>
            )}
            {loadStatus === 'error' && (
                <View style={[styles.feedback, themedStyles.errorNotice]}>
                    <Text style={[styles.feedbackText, themedStyles.errorText]}>
                        할 일을 불러오지 못했어요.
                    </Text>
                </View>
            )}
        </View>
    );

    return (
        <View style={[styles.screen, themedStyles.screen]}>
            <StatusBar style={theme.statusBarStyle} />
            <TodoList
                theme={theme}
                header={listHeader}
                todos={visibleTodos}
                isReady={loadStatus === 'ready'}
                isSaving={isSaving}
                onToggleTodo={toggleTodo}
                onEditTodo={startEditing}
                onDeleteTodo={deleteTodo}
                emptyMessage={keyword === '' ? '이 날짜에 등록된 할 일이 없어요.' : '검색 결과가 없어요'}
                canPostpone={selectedDate < getTomorrowDate()}
                onPostponeTodo={postponeTodo}
            />
            <Modal
                visible={isFormOpen}
                transparent
                animationType="slide"
                onRequestClose={() => {
                    if(!isSaving) {
                        closeForm();
                    }
                }}
            >
                {/*키보드가 올라와도 입력폼이 안보이는 것을 막아줌*/}
                <KeyboardAvoidingView style={styles.formOverlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    {/*모달 외부 클릭 시 모달 닫힘*/}
                    <Pressable
                        style={styles.formBackdrop}
                        accessibilityRole="button"
                        accessibilityLabel="입력 폼 닫기"
                        onPress={closeForm}
                        disabled={isSaving}
                    />
                    <ScrollView
                        style={[styles.formSheet, themedStyles.surface]}
                        contentContainerStyle={styles.formSheetContent}
                        keyboardShouldPersistTaps="handled"
                    >
                        <TodoForm
                            theme={theme}
                            draftTitle={draftTitle}
                            draftTime={draftTime}
                            pickerTime={pickerTime}
                            isEditing={isEditing}
                            isSaving={isSaving}
                            saveError={saveError}
                            onChangeTodo={setDraftTitle}
                            onOpenTimePicker={openTimePicker}
                            onClearTime={() => setDraftTime(null)}
                            onPickerChange={setPickerTime}
                            onConfirmTime={(date) => {
                                setDraftTime(formatLocalTime(date));
                                setPickerTime(null);
                            }}
                            onCancelTime={() => setPickerTime(null)}
                            onSave={saveTodo}
                            onCancelEdit={closeForm}
                        />
                    </ScrollView>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
}
