import {ScreenStyles} from "../../styles/appStyles";
import {Text, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";

type CalendarHeaderProps = {
    styles: ScreenStyles;
    selectedDate: string;
    onOpenTodo: () => void;
};

// 달력 헤더
export function CalendarHeader({styles, selectedDate, onOpenTodo} : CalendarHeaderProps) {
    return (
        <View style={styles.heading}>
            <Text style={styles.date}>{selectedDate}</Text>
            <Text style={styles.title}>달력</Text>
            <ActionButton style={styles.buttons.accent}
                title="목록으로"
                onPress={onOpenTodo}
            />
        </View>
    )

}