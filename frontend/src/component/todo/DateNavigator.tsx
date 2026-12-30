import {type ScreenStyles} from "../../styles/appStyles";
import {View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {getToday} from "../../utils/DateUtils";

type NavigatorButtonProps = {
    styles: ScreenStyles;
    onChangeDate: (value: -1 | 1 | string) => void;
    onOpenCalendar: () => void;
}

// 날짜 이동 버튼
export default function DateNavigator({styles, onChangeDate, onOpenCalendar}: NavigatorButtonProps) {
  return (
    <View style={styles.navigation}>
        <ActionButton style={styles.buttons.date}
            title="이전 날"
            onPress={() => onChangeDate(-1)}
        />
        <ActionButton style={styles.buttons.date}
            title="오늘"
            onPress={() => onChangeDate(getToday())}
        />
        <ActionButton style={styles.buttons.date}
            title="다음 날"
            onPress={() => onChangeDate(1)}
        />
        <ActionButton style={styles.buttons.calendar}
            title="달력"
            onPress={onOpenCalendar}
        />
    </View>
  )
}