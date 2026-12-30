import {type ScreenStyles} from "../../styles/appStyles";
import {TextInput, View} from "react-native";

type TodoSearchInputProps = {
    styles: ScreenStyles;
    searchText: string;
    onChangeSearchText: (text: string) => void;
}

// 할 일 검색 입력
export default function TodoSearchInput({styles, searchText, onChangeSearchText}: TodoSearchInputProps) {
    return (
        <View>
            <TextInput style={styles.input} placeholderTextColor={styles.placeholder}
                placeholder="할 일 검색하기"
                value={searchText}
                onChangeText={onChangeSearchText}
            />
        </View>
    )
}