import { ScrollView, Text, View } from 'react-native';
import { Calendar, type DateData } from 'react-native-calendars';
import { StatusBar } from 'expo-status-bar';
import { styles, type AppTheme } from '../App.styles';
import { ActionButton } from './ActionButton';
import {useEffect, useState} from "react";
import {type CalendarProps} from "react-native-calendars";

// 달력을 그리기 위한 props
type TodoCalendarProps = {
    selectedDate: string;                   // 선택된 날짜
    theme: AppTheme;                        // 다크, 라이트모드
    onBack: () => void;                     // 목록으로 버튼을 눌렀을 때 실행할 함수
    onDayPress: (day: DateData) => void;    // 선택한 날짜를 눌렀을 때 실행할 함수
    apiBaseUrl: string;                     // API 서버의 주소
};

// 할 일 요약 정보
type TodoDaySummary = {
    todoDate: string;       // 할 일의 날짜
    totalCount: number;     // 할 일의 총 개수
    completedCount: number; // 완료된 할 일의 개수
}

// 달력에 표시할 요약 정보
type MonthSummary = {
    month: string;          // 표시할 달
    days: TodoDaySummary[]; // 해당 달의 할 일 요약 정보
    error?: string;         // 에러 메시지
}

// 달력을 그리는 컴포넌트
export function TodoCalendar({ selectedDate, theme, onBack, onDayPress, apiBaseUrl }: TodoCalendarProps) {
    const themedStyles = theme.styles;
    // 보이는 달 상태 관리
    const [visibleMonth, setVisibleMonth] = useState(() => selectedDate.slice(0, 7));
    // 할 일 요약 상태 관리
    const [summary, setSummary] = useState<MonthSummary | null>(null);
    // 현재 달력 요약 정보
    const currentSummary = summary?.month === visibleMonth ? summary : null;
    // 날짜의 할 일 유무 정보
    const markedDates: NonNullable<CalendarProps['markedDates']> = {};

    /**
     * 달력 요약 정보를 로드하는 함수
     */
    useEffect(() => {
        const controller = new AbortController();

        async function loadSummary() {
            try {
                const response = await fetch(
                    `${apiBaseUrl}/api/todos/calendar-summary?month=${visibleMonth}`,
                    {signal: controller.signal}
                );

                if(!response.ok) {
                    throw new Error(`HTTP ${response.status}`)
                }

                const days: TodoDaySummary[] = await response.json();

                if(!controller.signal.aborted) {
                    setSummary({month: visibleMonth, days});
                }
            }catch {
                if(!controller.signal.aborted) {
                    setSummary({month: visibleMonth, days: [], error: '달력 정보를 가져오지 못했어요.'});
                }
            }
        }
        loadSummary();
        return () => controller.abort();
    }, [apiBaseUrl, visibleMonth]);

    /**
     * 현재 달력 요약 정보를 기반으로 날짜의 할 일 유무 정보를 설정
     */
    for(const day of currentSummary?.days ?? []) {
        const allCompleted = day.completedCount === day.totalCount;

        // 표시된 날짜
        markedDates[day.todoDate] = {
            marked: true,
            // 전체 완료 여부에 따라 점의 색상을 결정
            dotColor: allCompleted ? theme.calendarDotColors.completed : theme.calendarDotColors.pending,
        };
    }

    // 선택된 날짜에 대한 할 일 유무 정보 설정
    markedDates[selectedDate] = {
        ...markedDates[selectedDate],
        selected: true,
        selectedColor: theme.calendarSelectedColor,
        dotColor: theme.calendarTheme.selectedDayTextColor,
    };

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
                        markedDates={markedDates}
                        // 날짜를 선택했을 때 실행할 함수
                        onDayPress={onDayPress}
                        theme={theme.calendarTheme}
                        // 달을 변경했을 때 실행할 함수
                        onMonthChange={(day) => setVisibleMonth(day.dateString.slice(0, 7))}
                    />
                    {currentSummary?.error && (
                        <Text style={[styles.feedbackText, themedStyles.errorText]}>
                            {currentSummary.error}
                        </Text>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}
