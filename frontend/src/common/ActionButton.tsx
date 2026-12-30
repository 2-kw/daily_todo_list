import {light, type ButtonStyle} from "../styles/appStyles";
import {Pressable, Text} from "react-native";

type ActionButtonProps = {
    title: string;
    style?: ButtonStyle;
    onPress: () => void;
    disabled?: boolean;
}
export function ActionButton({title, onPress, disabled, style = light.buttons.neutral} : ActionButtonProps) {
    return (
        <Pressable
            style={({pressed}) => [style.container, pressed && light.pressed, disabled && light.disabled]}
            accessibilityRole="button"
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={style.label}>{title}</Text>
        </Pressable>
    )
}