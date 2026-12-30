import {Switch, Text, View} from "react-native";
import {useTheme} from "../../context/ThemeContext";

type TodoHeader = {
    selectedDate: string;
}

// 할 일 헤더
export default function TodoHeader({selectedDate}: & TodoHeader) {
  const {styles, isDarkTheme, changeTheme} = useTheme();

  return (
      <View style={styles.heading}>
          <Text style={styles.date}>{selectedDate}</Text>
          <Text style={styles.title}>DAILY TODO</Text>
          <Text style={styles.modeLabel}>다크 모드</Text>
          <Switch
              style={styles.toggle} {...styles.switchColors}
              onValueChange={changeTheme}
              value={isDarkTheme}
          />
      </View>
  )
}