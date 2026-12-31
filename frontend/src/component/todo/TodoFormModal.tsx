import {Keyboard, KeyboardAvoidingView, Modal, Platform, Text, TextInput, View} from "react-native";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {ActionButton} from "../../common/ActionButton";
import {TodoResponse} from "../../types/TodoResponse";
import {useEffect, useState} from "react";
import DateTimePicker from '@react-native-community/datetimepicker';
import {formatTime} from "../../utils/DateUtils";
import {useTheme} from "../../context/ThemeContext";

type TodoFormModalProps = {
    visible: boolean;
    editingTodo: TodoResponse | null;
    onClose: () => void;
    onSaveTodo: (title: string, todoTime: string | null) => Promise<void>;
    formError: string | null;
}

// 할 일 생성 및 수정 모달
export default function TodoFormModal({visible, editingTodo, onClose, onSaveTodo, formError}: TodoFormModalProps) {
    // 이미 등록된 할 일의 제목
    const [editingTitle, setEditingTitle] = useState<string>('');
    // 이미 등록된 할 일의 시간
    const [editingTime, setEditingTime] = useState<string>('');
    // 현재 시간 선택기에서 선택 중인 시간
    const [pickerTime, setPickerTime] = useState<Date | null>(null);
    // 제목이 빈값인지 여부 확인
    const isValidTitle = editingTitle.trim().length> 0;

    const {styles} = useTheme();

    // 모달이 열리거나 수정 대상이 변경될 때 입력값 초기화
    useEffect(() => {
        // 추가 모달을 열 때와 수정 모달을 열 때 입력값을 어떻게 초기화할 것인지 정의
        if (visible) {
            setEditingTitle(editingTodo?.title ?? '');
            setEditingTime(editingTodo?.todoTime ?? '');
            setPickerTime(null);
        }
    }, [visible, editingTodo]);

    // 시간 선택기 spinner를 오픈
    const openTimePicker = () => {
        Keyboard.dismiss();

        if(pickerTime !== null) {
            setPickerTime(null);
            return;
        }

        const initialTime = new Date();

        // 수정 시 기존에 있는 시간을 세팅
        if (editingTime !== '') {
            const [hours, minutes] = editingTime.split(':').map(Number);
            initialTime.setHours(hours, minutes, 0, 0);
        }

        setPickerTime(initialTime);
    }

    return (
        <View>
            {visible &&
            <Modal transparent>
                <SafeAreaProvider style={styles.backdrop}>
                    {/*iOS에서는 키보드가 입력창을 가리지 않도록 하기 위해서 사용*/}
                    <KeyboardAvoidingView
                        style={styles.backdrop}
                        behavior="padding"
                        enabled={Platform.OS === 'ios'}
                    >
                        <SafeAreaView style={styles.sheet}>
                            <Text style={styles.formTitle}>{editingTodo === null ? '할 일 추가' : '할 일 수정'}</Text>
                            <TextInput style={styles.input} placeholderTextColor={styles.placeholder}
                                placeholder="제목"
                                value={editingTitle}
                                onChangeText={setEditingTitle}
                                maxLength={200}
                            ></TextInput>
                            <ActionButton style={styles.buttons.accent}
                                title={editingTime !== '' ? `시간 변경 · ${editingTime}` : '시간 선택'}
                                onPress={openTimePicker}
                            />
                            {pickerTime !== null && (
                                <View style={styles.picker}>
                                    <DateTimePicker textColor={styles.task.color}
                                        value={pickerTime}
                                        mode="time"
                                        display="spinner"
                                        onValueChange={(_event, date) => {
                                            setEditingTime(formatTime(date));
                                            setPickerTime(Platform.OS === 'android' ? null : date);
                                        }}
                                        onDismiss={() => {
                                            setPickerTime(null);
                                        }}
                                    />
                                </View>
                            )}
                            {editingTime !== '' && (
                                <ActionButton style={styles.buttons.quiet} title="시간 비우기" onPress={() => setEditingTime('')}/>
                            )}
                            {formError !== null && (
                                <Text style={styles.error}>{formError}</Text>
                            )}
                            <ActionButton style={styles.buttons.primary}
                                title={editingTodo ? '수정' : '저장'}
                                onPress={() => onSaveTodo(editingTitle.trim(), editingTime || null)}
                                disabled={!isValidTitle}
                            />
                            <ActionButton style={styles.buttons.quiet} title={editingTodo ? '수정 취소' : '등록 취소'} onPress={() => onClose()} />
                        </SafeAreaView>
                    </KeyboardAvoidingView>
                </SafeAreaProvider>
            </Modal>
            }
        </View>
    )
}