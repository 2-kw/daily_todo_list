import {type ScreenStyles} from "../../styles/appStyles";
import {Text, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {Todo} from "../../types/Todo";
import {Checkbox} from "expo-checkbox";

type TodoItemProps = {
    styles: ScreenStyles;
    todo: Todo;
    onEdit: (todo: Todo) => void;
    onUpdateCompletion: (todoId: number, completed: boolean) => void;
    onDelete: (todoId: number) => void;
    onPostpone: (todo: Todo) => void;
}

// 할 일 아이템
export default function TodoItem({styles, todo, onEdit, onUpdateCompletion, onDelete, onPostpone}: TodoItemProps) {

    return (
        <View style={styles.card}>
            <Checkbox style={styles.checkbox} color={todo.completed ? styles.checkColor : undefined} value={todo.completed} onValueChange={(completed) => onUpdateCompletion(todo.id, completed)}/>
            <Text style={[styles.task, !!todo.todoTime && styles.timedTask, todo.completed && styles.completed]}>{todo.title}</Text>
            <Text style={[styles.time, todo.completed && styles.doneTime]}>{todo.todoTime}</Text>
            {!todo.completed && <ActionButton style={styles.buttons.task} title="미루기" onPress={()=>onPostpone(todo)}/>}
            <ActionButton style={styles.buttons.task} title="수정" onPress={() => onEdit(todo)}/>
            <ActionButton style={styles.buttons.delete} title="삭제" onPress={() => onDelete(todo.id)}/>
        </View>
    )
}