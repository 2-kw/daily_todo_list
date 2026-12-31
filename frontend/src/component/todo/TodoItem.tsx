import {Text, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {TodoResponse, UpdateTodoCompletionRequest} from "../../types/TodoResponse";
import {Checkbox} from "expo-checkbox";
import {useTheme} from "../../context/ThemeContext";

type TodoItemProps = {
    todo: TodoResponse;
    onEdit: (todo: TodoResponse) => void;
    onUpdateCompletion: (todoId: number, data: UpdateTodoCompletionRequest) => void;
    onDelete: (todoId: number) => void;
    onPostpone: (todo: TodoResponse) => void;
}

// 할 일 아이템
export default function TodoItem({todo, onEdit, onUpdateCompletion, onDelete, onPostpone}: TodoItemProps) {

    const {styles} = useTheme();

    return (
        <View style={styles.card}>
            <Checkbox style={styles.checkbox} color={todo.completed ? styles.checkColor : undefined} value={todo.completed} onValueChange={(completed) => onUpdateCompletion(todo.id, {completed})}/>
            <Text style={[styles.task, !!todo.todoTime && styles.timedTask, todo.completed && styles.completed]}>{todo.title}</Text>
            <Text style={[styles.time, todo.completed && styles.doneTime]}>{todo.todoTime}</Text>
            {!todo.completed && <ActionButton style={styles.buttons.task} title="미루기" onPress={()=>onPostpone(todo)}/>}
            <ActionButton style={styles.buttons.task} title="수정" onPress={() => onEdit(todo)}/>
            <ActionButton style={styles.buttons.delete} title="삭제" onPress={() => onDelete(todo.id)}/>
        </View>
    )
}