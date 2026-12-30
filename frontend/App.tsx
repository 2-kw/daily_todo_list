import {useState} from "react";
import TodoScreen from "./src/screens/TodoScreen";
import CalendarScreen from "./src/screens/CalendarScreen";
import {getToday, moveDate} from "./src/utils/DateUtils";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {StatusBar} from "expo-status-bar";
import {ThemeProvider, useTheme} from "./src/context/ThemeContext";

// 화면 타입
type Screen = 'todoScreen' | 'calendarScreen';

export default function App() {
  const {isDarkTheme, styles} = useTheme();
  // 현재 화면을 표시(할 일 목록, 달력)
  const [currentScreen, setCurrentScreen] = useState<Screen>('todoScreen');
  // getToday 지연 초기화
  // 리액트가 상태를 초기화할 때 함수를 호출
  const [selectedDate, setSelectedDate] = useState<string>(getToday);

  // 화면 전환
  const changeScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  }

  // 날짜 이동
  const changeDate = (value: -1 | 1 | string) => {
      if(typeof value === 'number') {
          setSelectedDate(prevDate => moveDate(prevDate, value));
      } else {
          setSelectedDate(value);
      }
  }

  return (
    <SafeAreaProvider>
        <StatusBar style={isDarkTheme ? 'light' : 'dark'} />
        <SafeAreaView style={styles.safeArea}>
            {currentScreen === 'todoScreen' ? (
                <TodoScreen
                    selectedDate={selectedDate}
                    onChangeDate={changeDate}
                    onOpenCalendar={() => changeScreen('calendarScreen')}
                />
            ) : (
                <CalendarScreen
                    selectedDate={selectedDate}
                    onChangeDate={(date) => {
                        changeDate(date);
                        changeScreen('todoScreen');
                    }}
                    onOpenTodo={() => changeScreen('todoScreen')}
                />
            )}
        </SafeAreaView>
    </SafeAreaProvider>
  );
}
