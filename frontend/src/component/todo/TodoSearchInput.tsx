import {TextInput, View} from "react-native";
import {useTheme} from "../../context/ThemeContext";

type TodoSearchInputProps = {
    searchText: string;
    onChangeSearchText: (text: string) => void;
}

// 할 일 검색 입력
export default function TodoSearchInput({searchText, onChangeSearchText}: TodoSearchInputProps) {

    const {styles} = useTheme();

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