import { Text, TextInput, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { styles, type AppTheme } from '../App.styles';
import { ActionButton } from './ActionButton';

// 할 일 입력 폼을 그리기 위한 값과 함수 props
type TodoFormProps = {
    theme: AppTheme;                        // 다크, 라이트모드
    draftTitle: string;                     // 입력창에 표시할 현재 제목
    draftTime: string | null;               // 폼에서 선택을 마친 시간
    pickerTime: Date | null;                // iPhone 휠에서 고르는 중인 시간
    isEditing: boolean;                     // 폼이 수정 모드인지 여부
    isSaving: boolean;                      // 폼이 저장 중인지 여부
    saveError: string;                      // 오류 문구
    onChangeTodo: (title: string) => void;  // 제목 입력창 글자가 바뀔 때
    onOpenTimePicker: () => void;           // 시간 선택 버튼을 눌렀을 때
    onClearTime: () => void;                // 시간 비우기 버튼을 눌렀을 때
    onPickerChange: (date: Date) => void;   // iPhone 휠에서 시간을 고를 때
    onConfirmTime: (date: Date) => void;    // iPhone 휠에서 시간을 고르고 확인 버튼을 눌렀을 때
    onCancelTime: () => void;               // iPhone 휠에서 시간 선택을 취소했을 때
    onSave: () => void;                     // 폼을 저장했을 때
    onCancelEdit: () => void;               // 폼을 취소했을 때
};

// 입력 폼 컴포넌트
export function TodoForm({theme, draftTitle, draftTime, pickerTime, isEditing, isSaving, saveError, onChangeTodo, onOpenTimePicker, onClearTime, onPickerChange, onConfirmTime, onCancelTime, onSave, onCancelEdit,}: TodoFormProps) {
    const themedStyles = theme.styles;

    return (
        <View style={[styles.composer, themedStyles.surface]}>
            <Text style={[styles.composerTitle, themedStyles.text]}>
                {isEditing ? '할 일 수정' : '할 일 추가'}
            </Text>
            <TextInput
                value={draftTitle}
                // 글자가 바뀔 때 실행할 함수
                onChangeText={onChangeTodo}
                placeholder="할 일 입력"
                placeholderTextColor={theme.inputPlaceholderColor}
                style={[styles.titleInput, themedStyles.titleInput,]}
                // 수정할 수 있는지 여부 저장중인 경우 불가능
                editable={!isSaving}
                maxLength={200}
            />
            <View style={styles.actionRow}>
                <ActionButton
                    title={draftTime === null ? '시간 선택' : `시간 변경 · ${draftTime}`}
                    onPress={onOpenTimePicker}
                    disabled={isSaving || pickerTime !== null}
                    theme={theme}
                    tone="neutral"
                    style={styles.grow}
                />
                <ActionButton
                    title={isEditing ? '수정 저장' : '등록'}
                    onPress={onSave}
                    disabled={isSaving || draftTitle.trim() === ''}
                    theme={theme}
                    tone="primary"
                    style={styles.submit}
                />
            </View>

            {draftTime !== null && pickerTime === null && (
                <ActionButton
                    title="시간 지우기"
                    onPress={onClearTime}
                    disabled={isSaving}
                    theme={theme}
                    style={styles.inlineAction}
                />
            )}

            {pickerTime !== null && (
                <View style={[styles.pickerPanel, themedStyles.pickerPanel]}>
                    {/* 시간 선택 패널 */}
                    {/*스피너 형식의 시간만 설정할 수 있게*/}
                    <DateTimePicker
                        value={pickerTime}
                        mode="time"
                        display="spinner"
                        themeVariant={theme.mode}
                        onValueChange={(_event, date) => onPickerChange(date)}
                    />
                    <View style={styles.actionRow}>
                        <ActionButton title="선택 완료" onPress={() => onConfirmTime(pickerTime)} theme={theme} tone="accent" style={styles.grow}/>
                        <ActionButton title="취소" onPress={onCancelTime} theme={theme} style={styles.grow}/>
                    </View>
                </View>
            )}

            {/* 조건부 렌더링*/}
            {isSaving && (<Text style={[styles.formStatus, themedStyles.mutedText]}>저장 중...</Text>)}
            {saveError !== '' && (<Text style={[styles.formStatus, themedStyles.errorText]}>{saveError}</Text>)}
            <ActionButton
                title={isEditing ? '수정 취소' : '등록 취소'}
                onPress={onCancelEdit}
                disabled={isSaving}
                theme={theme}
                style={styles.inlineAction}
            />
        </View>
    );
}
