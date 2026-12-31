import {dark, light, ScreenStyles} from "../styles/appStyles";
import React, {createContext, ReactNode, useContext, useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 저장소 KEY
const THEME_STORAGE_KEY = 'daily-todo-prac.theme';

// 전역을 공유할 테마 정보
type ThemeContextType = {
    isDarkTheme: boolean;
    styles: ScreenStyles;
    changeTheme: (enabled: boolean) => Promise<void>;
}

// 테마 Context 객체 생성
const ThemeContext = createContext<ThemeContextType | null>(null);

// Provider Props
type ThemeProviderProps = {
    children: ReactNode;
}

// 테마 상태 관리 및 제공
export function ThemeProvider({children}: ThemeProviderProps) {
    // 다크 테마 상태 관리
    const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);
    const styles = isDarkTheme ? dark : light;

    // 앱 실행 시 저장된 테마 불러오기
    useEffect(() => {
        const loadTheme = async() => {
            try {
                const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
                setIsDarkTheme(savedTheme === 'dark');
            } catch(error) {
                // 실패했을 때 테마 불러오기 실패 토스트 팝업으로 구현
            }
        };
        void loadTheme();
    }, []);

    // 테마 변경 및 저장
    const changeTheme = async(enabled: boolean) => {
        const themeName = enabled ? 'dark' : 'light';

        try {
            await AsyncStorage.setItem(THEME_STORAGE_KEY, themeName);
            setIsDarkTheme(enabled);
        } catch(error) {
            // 실패했을 때 테마 저장 실패 토스트 팝업으로 구현
        }
    };

    return (
        <ThemeContext.Provider value={{isDarkTheme, styles, changeTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}

// 테마 정보를 가져오는 커스텀 Hook
export function useTheme() {
    const context = useContext(ThemeContext);

    if(context === null) {
        console.log(context);
        throw new Error("useTheme은 ThemeProvider 내부에서 사용해야 합니다.");
    }
    return context;
}
