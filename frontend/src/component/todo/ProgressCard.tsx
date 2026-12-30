import {Text, View} from "react-native";
import {useTheme} from "../../context/ThemeContext";

type ProgressCardProps = {
    totalCount: number;
    completedCount: number;
    completedRate: number;
};

// 달성률 카드
export default function ProgressCard({completedRate, totalCount, completedCount}: ProgressCardProps) {

  const {styles} = useTheme();

  return (
      <View style={styles.progress}>
          <Text style={styles.progressLabel}>달성률</Text>
          <Text style={styles.progressDetail}>{totalCount}개 중 {completedCount}개 완료</Text>
        <View
            style={styles.progressTrack(completedRate)}
            accessibilityRole="progressbar"
            accessibilityValue={{min: 0, max: 100, now: completedRate}}
        >
            <Text style={styles.percentage}>{completedRate}%</Text>
        </View>
      </View>
  )
}