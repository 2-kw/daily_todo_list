import {ScreenStyles} from "../styles/appStyles";
import {Text, View} from "react-native";
import {CalendarHeader} from "../component/calendar/CalendarHeader";
import CalendarView from "../component/calendar/CalendarView";
import {useEffect, useState} from "react";
import {CalendarSummary} from "../types/Todo";
import {findCalendarSummary} from "../api/todoApi";

type CalendarScreenProps = {
    styles: ScreenStyles;
    selectedDate: string;
    onHandleSelectedDate: (date: string) => void;
    onOpenTodo: () => void;
}

export default function CalendarScreen({styles, selectedDate, onHandleSelectedDate, onOpenTodo}: CalendarScreenProps) {
    // 현재 선택된 달의 상태를 관리
    const [visibleMonth, setVisibleMonth] = useState<string>(selectedDate.slice(0, 7));
    // 현재 선택된 달의 일정 요약을 관리
    const [calendarSummary, setCalendarSummary] = useState<CalendarSummary[] | null>(null);
    // 현재 선택된 달의 일정 요약을 불러오지 못했을 때의 에러 메시지를 관리
    const [calendarError, setCalendarError] = useState<string | null>(null);

    // 일정 요약 불러오기
    useEffect(() => {
        const fetchCalendarSummary = async () => {
            try {
                const response = await findCalendarSummary(visibleMonth);
                setCalendarSummary(response);
            }catch(error) {
                console.error(error);
                setCalendarError('일별 일정 요약을 불러오지 못했어요.')
            }
        };

        fetchCalendarSummary();
    }, [visibleMonth]);

  return (
    <View style={styles.screen}>
      <CalendarHeader
          styles={styles}
          selectedDate={selectedDate}
          onOpenTodo={onOpenTodo}
      />
      {calendarError && <Text style={styles.error}>{calendarError}</Text>}
      <CalendarView
          styles={styles}
          selectedDate={selectedDate}
          calendarSummary={calendarSummary}
          onHandleSelectedDate={onHandleSelectedDate}
          onChangeMonth={setVisibleMonth}
      />
    </View>
  );
}