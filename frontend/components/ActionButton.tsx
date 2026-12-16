import { Pressable, Text, type StyleProp, type ViewStyle } from 'react-native';
import { styles, type ActionTone, type AppTheme } from '../App.styles';

// 버튼을 그리기 위한 값 정의
type ActionButtonProps = {
    title: string;                  // 버튼에 표시할 글자
    onPress: () => void;            // 버튼을 눌렀을 때 실행할 행동(함수)
    theme: AppTheme;                // 다크, 라이트모드
    tone?: ActionTone;              // 버튼의 색상(필수X)
    disabled?: boolean;             // 버튼을 누를 수 있는 상태를 표시(필수X)
    style?: StyleProp<ViewStyle>;   // 버튼의 스타일(필수X)
};

// 누를 수 있는 버튼 컴포넌트
export function ActionButton({title, onPress, theme, tone = 'quiet', disabled, style,}: ActionButtonProps) {
    // 변수 값을 객체의 속성 이름으로 씀
    // 자바의 map.get(tone)과 비슷
    // container에는 버튼의 배경생, label에는 버튼의 글자색
    const { container, label } = theme.buttons[tone];

    return (
        // 누를 수 있는 영역
        <Pressable
            accessibilityRole="button"
            // 누를 수 있는 여부를 전달 받아 그 값에 따라 버튼의 활성화 상태를 결정
            accessibilityState={{ disabled }}
            // 누를 수 있는 여부를 전달 받음
            disabled={disabled}
            // 실행할 함수를 전달 받음
            onPress={onPress}
            style={({ pressed }) => [
                styles.action,
                container,
                style,
                pressed && styles.pressed,
                disabled && styles.disabled,
            ]}
        >
            <Text style={[styles.actionLabel, label]}>{title}</Text>
        </Pressable>
    );
}
