import {View} from "react-native";
import {Calendar} from "react-native-calendars";
import {FindCalendarSummaryResponse} from "../../types/TodoResponse";
import {useTheme} from "../../context/ThemeContext";

type CalendarViewProps = {
    selectedDate: string;
    calendarSummary: FindCalendarSummaryResponse[] | null;
    onChangeDate: (date: string) => void;
    onChangeMonth: (month: string) => void;
}

// 할 일 요약에 필요한 타입
type DayMark = {
    marked?: boolean;
    dotColor?: string;
    selected?: boolean;
    selectedColor?: string;
};

export default function CalendarView({selectedDate, calendarSummary, onChangeDate, onChangeMonth}: CalendarViewProps) {

    // key, value 타입의 객체
    // 월에 모든 일자에 할 일 요약을 가져와야 하기 때문에 Record 객체로 선언
    const markedDates: Record<string, DayMark> = {};

    const {styles} = useTheme();

    // 일 별 할 일이 있는 일에 전체 완료 및 미완료 여부를 표시
    for (const day of calendarSummary ?? []) {

        const allCompleted = day.totalCount === day.completedCount;

        // 날짜를 key로 사용해서 해당 날짜의 점 표시 여부와 색상을 저장
        markedDates[day.todoDate] = {marked: true, dotColor: styles.dotColor(allCompleted)};
    }

    markedDates[selectedDate] = {
        ...markedDates[selectedDate],
        selected: true,
        dotColor: styles.calendarTheme.selectedDayTextColor,
        selectedColor: styles.selectedColor
    };

    return (
        <View style={styles.calendar}>
            <Calendar theme={styles.calendarTheme}
                initialDate={selectedDate}
                onDayPress={(day) => onChangeDate(day.dateString)}
                markedDates={markedDates}
                onMonthChange={(day) => onChangeMonth(day.dateString.slice(0, 7))}
            />
        </View>
    )
}