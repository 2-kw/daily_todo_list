import {dark, light} from "./src/styles/appStyles";
import {useEffect, useState} from "react";
import TodoScreen from "./src/screens/TodoScreen";
import CalendarScreen from "./src/screens/CalendarScreen";
import {getToday, moveDate} from "./src/utils/DateUtils";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {StatusBar} from "expo-status-bar";

// 화면 타입
type Screen = 'todoScreen' | 'calendarScreen';
// 저장소 key 정의
const THEME_STORAGE_KEY = 'daily-todo-prac.theme';

export default function App() {
  // 다크 테마 상태 관리
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);
  const styles = isDarkTheme ? dark : light;
  // 현재 화면을 표시(할 일 목록, 달력)
  const [currentScreen, setCurrentScreen] = useState<Screen>('todoScreen');
  // getToday 지연 초기화
  // 리액트가 상태를 초기화할 때 함수를 호출
  const [selectedDate, setSelectedDate] = useState<string>(getToday);

  // 달력 화면 전환
  const openCalendar = () => {
      setCurrentScreen("calendarScreen");
  };

  // 할 일 목록 화면 전환
  const openTodo = () => {
      setCurrentScreen("todoScreen");
  };

  // 이전 날짜 이동
  const goToPreviousDay = () => {
      setSelectedDate(prevDate => moveDate(prevDate, -1));
  }

  // 다음 날짜 이동
  const goToNextDay = () => {
      setSelectedDate(prevDate => moveDate(prevDate, 1));
  }

  // 오늘 날짜 이동
  const goToToday = () => {
      setSelectedDate(getToday);
  }

  // 선택한 날짜 이동
  const handleSelectedDate = (date: string) => {
      setSelectedDate(date);
      openTodo();
  }

  // 초기 화면 진입 시 저장소에 설정되어 있는 테마 불러오기
  useEffect(() => {
      const getThemeFromAsyncStorage = async () => {
          const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
          setIsDarkTheme(savedTheme === 'dark');
      }
      getThemeFromAsyncStorage();
  }, [])

  // 테마 변경
  const changeTheme = async (enabled: boolean) => {
      const themeName = enabled ? 'dark' : 'light';
      // AsyncStorage에 저장
      await AsyncStorage.setItem(THEME_STORAGE_KEY, themeName);
      // 테마 적용
      setIsDarkTheme(enabled);
  }

  return (
    <SafeAreaProvider>
        <StatusBar style={isDarkTheme ? 'light' : 'dark'} />
        <SafeAreaView style={styles.safeArea}>
            {currentScreen === 'todoScreen' ? (
                <TodoScreen
                    styles={styles}
                    isDarkTheme={isDarkTheme}
                    onChangeTheme={changeTheme}
                    selectedDate={selectedDate}
                    onGoToPreviousDay={goToPreviousDay}
                    onGoToNextDay={goToNextDay}
                    onGoToToday={goToToday}
                    onOpenCalendar={openCalendar}
                />
            ) : (
                <CalendarScreen
                    styles={styles}
                    selectedDate={selectedDate}
                    onHandleSelectedDate={handleSelectedDate}
                    onOpenTodo={openTodo}
                />
            )}
        </SafeAreaView>
    </SafeAreaProvider>
  );
}
