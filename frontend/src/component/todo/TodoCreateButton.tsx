import {View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {useTheme} from "../../context/ThemeContext";

type TodoCreateButtonProps = {
    onOpenCreateModal: () => void
}

// 할 일 생성 버튼
export default function TodoCreateButton({onOpenCreateModal}: TodoCreateButtonProps) {

    const {styles} = useTheme();

    return (
        <View style={styles.create}>
            <ActionButton style={styles.buttons.primary} title="TODO 추가" onPress={onOpenCreateModal}/>
        </View>
    )
}