import {FlatList, Text, TextInput, View} from "react-native";
import TodoItem from "./TodoItem";
import {TodoResponse, UpdateTodoCompletionRequest} from "../../types/TodoResponse";
import {useState} from "react";
import {useTheme} from "../../context/ThemeContext";

type TodoListSectionProps = {
    todos: TodoResponse[];
    onEdit: (todo: TodoResponse) => void;
    onUpdateCompletion: (todoId: number, data: UpdateTodoCompletionRequest) => void;
    onDelete: (todoId: number) => void;
    onPostpone: (todo: TodoResponse) => void;
}

// 할 일 목록 섹션
export default function TodoListSection({todos, onEdit, onUpdateCompletion, onDelete, onPostpone}: TodoListSectionProps) {
    // 검색어 상태 관리
    const [searchText, setSearchText] = useState<string>('');
    // 검색어 키워드(공백 제거, 소문자 변환)
    // 계산 할 수 있는 값으므로 state 관리를 하지 않음
    const keyword = searchText.trim().toLowerCase();
    // 검색어에 해당하는 할 일 목록
    const searchedTodos = todos.filter((todo) => todo.title.toLocaleLowerCase().includes(keyword))

    const {styles} = useTheme();

    return (
        <View style={styles.list}>
            <FlatList
                // 목록 상단
                ListHeaderComponent={
                    <>
                        <TextInput
                            style={styles.input} placeholderTextColor={styles.placeholder}
                            placeholder="할 일 검색하기"
                            value={searchText}
                            onChangeText={setSearchText}
                        />
                        <Text style={styles.section}>할 일 목록</Text>
                    </>
                }
                contentContainerStyle={styles.listContent}
                keyExtractor={(item) => item.id.toString()}
                // 빈 목록인 경우
                ListEmptyComponent={<Text style={styles.empty}>할 일 목록이 없습니다.</Text>}
                data={searchedTodos}
                // 렌더링할 할 일 항목들
                renderItem={({item}) =>
                    <TodoItem
                        todo={item}
                        onEdit={onEdit}
                        onUpdateCompletion={onUpdateCompletion}
                        onDelete={onDelete}
                        onPostpone={onPostpone}
                    />
                }
                // 목록의 하단에 표시할 텍스트
                ListFooterComponent={<Text>할 일을 더 추가해보세요</Text>}
            />
        </View>
    )
}