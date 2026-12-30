import {type ScreenStyles} from "../../styles/appStyles";
import {Text, View} from "react-native";

type ProgressCardProps = {
    styles: ScreenStyles;
    totalCount: number;
    completedCount: number;
    completedRate: number;
};

// 달성률 카드
export default function ProgressCard({styles, completedRate, totalCount, completedCount}: ProgressCardProps) {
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