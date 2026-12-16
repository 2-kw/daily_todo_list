import { ScrollView, Text, View } from 'react-native';
import { Calendar, type DateData } from 'react-native-calendars';
import { StatusBar } from 'expo-status-bar';
import { styles, type AppTheme } from '../App.styles';
import { ActionButton } from './ActionButton';

// 달력을 그리기 위한 props
type TodoCalendarProps = {
    selectedDate: string;                   // 선택된 날짜
    theme: AppTheme;                        // 다크, 라이트모드
    onBack: () => void;                     // 목록으로 버튼을 눌렀을 때 실행할 함수
    onDayPress: (day: DateData) => void;    // 선택한 날짜를 눌렀을 때 실행할 함수
};

// 달력을 그리는 컴포넌트
export function TodoCalendar({ selectedDate, theme, onBack, onDayPress }: TodoCalendarProps) {
    const themedStyles = theme.styles;

    return (
        <View style={[styles.screen, themedStyles.screen]}>
            <StatusBar style={theme.statusBarStyle} />
            <ScrollView style={styles.viewport} contentContainerStyle={styles.pageContent}>
                <View style={styles.heading}>
                    <View style={styles.grow}>
                        <Text style={[styles.dateLabel, themedStyles.accentText]}>{selectedDate}</Text>
                        <Text style={[styles.pageTitle, themedStyles.text]}>달력</Text>
                    </View>
                    <ActionButton title="목록으로" onPress={onBack} theme={theme} tone="accent"/>
                </View>

                <View style={[styles.calendarCard, themedStyles.surface]}>
                    <Calendar
                        // 초기 날짜
                        initialDate={selectedDate}
                        // 이동버튼
                        renderArrow={(direction) => (<Text style={[styles.calendarArrow, themedStyles.accentText]}>{direction === 'left' ? '‹' : '›'}</Text>)}
                        markedDates={{[selectedDate]: { selected: true, selectedColor: theme.calendarSelectedColor },}}
                        // 날짜를 선택했을 때 실행할 함수
                        onDayPress={onDayPress}
                        theme={theme.calendarTheme}
                    />
                </View>
            </ScrollView>
        </View>
    );
}
