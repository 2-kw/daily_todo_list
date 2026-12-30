import {type ScreenStyles} from "../../styles/appStyles";
import {View} from "react-native";
import {ActionButton} from "../../common/ActionButton";

type NavigatorButtonProps = {
    styles: ScreenStyles;
    onGoToPreviousDay: () => void;
    onGoToToday: () => void;
    onGoToNextDay: () => void;
    onOpenCalendar: () => void;
}

// 날짜 이동 버튼
export default function DateNavigator({styles, onGoToPreviousDay, onGoToToday, onGoToNextDay, onOpenCalendar}: NavigatorButtonProps) {
  return (
    <View style={styles.navigation}>
        <ActionButton style={styles.buttons.date}
            title="이전 날"
            onPress={onGoToPreviousDay}
        />
        <ActionButton style={styles.buttons.date}
            title="오늘"
            onPress={onGoToToday}
        />
        <ActionButton style={styles.buttons.date}
            title="다음 날"
            onPress={onGoToNextDay}
        />
        <ActionButton style={styles.buttons.calendar}
            title="달력"
            onPress={onOpenCalendar}
        />
    </View>
  )
}