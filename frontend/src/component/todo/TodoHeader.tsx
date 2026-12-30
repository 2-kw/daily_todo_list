import {type ScreenStyles} from "../../styles/appStyles";
import {Switch, Text, View} from "react-native";

type DarkModeProps = {
    styles: ScreenStyles;
    isDarkMode: boolean
    onChangeTheme: (enabled: boolean) => void
};

type TodoHeader = {
    selectedDate: string;
}

// 할 일 헤더
export default function TodoHeader({styles, isDarkMode, onChangeTheme, selectedDate}: DarkModeProps & TodoHeader) {
  return (
      <View style={styles.heading}>
          <Text style={styles.date}>{selectedDate}</Text>
          <Text style={styles.title}>DAILY TODO</Text>
          <Text style={styles.modeLabel}>다크 모드</Text>
          <Switch style={styles.toggle} {...styles.switchColors}
            onValueChange={onChangeTheme}
            value={isDarkMode}
          />
      </View>
  )
}