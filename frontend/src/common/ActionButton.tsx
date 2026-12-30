import {type ButtonStyle, light} from "../styles/appStyles";
import {Pressable, Text} from "react-native";
import {useTheme} from "../context/ThemeContext";

type ActionButtonProps = {
    title: string;
    style?: ButtonStyle;
    onPress: () => void;
    disabled?: boolean;
};

export function ActionButton({title, onPress, disabled, style} : ActionButtonProps) {
    const {styles} = useTheme();

    const buttonStyle = style ?? styles.buttons.neutral;

    return (
        <Pressable
            style={({pressed}) => [buttonStyle.container, pressed && light.pressed, disabled && light.disabled]}
            accessibilityRole="button"
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={buttonStyle.label}>{title}</Text>
        </Pressable>
    )
}