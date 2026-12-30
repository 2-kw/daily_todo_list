import {StyleSheet} from "react-native";
import {palettes} from "./palette";

function createStyles(c: typeof palettes.light) {
    const surface = {backgroundColor: c.surface, borderColor: c.border, borderWidth: 1};
    const field = {
        backgroundColor: c.field, borderColor: c.border, borderWidth: 1,
        color: c.text, fontSize: 16, minHeight: 48, borderRadius: 12,
        paddingHorizontal: 12, paddingVertical: 8, marginBottom: 9,
    };
    const feedback = {
        padding: 13, borderRadius: 14, marginBottom: 10,
        fontSize: 14, lineHeight: 20, color: c.muted, backgroundColor: c.surface,
    };

    const styles = StyleSheet.create({
        safeArea: {
            flex: 1,
            backgroundColor: c.background,
        },
        // 화면과 상단 영역
        screen: {
            flex: 1,
            width: "100%",
            maxWidth: 560,
            alignSelf: "center",
            paddingHorizontal: 20,
            backgroundColor: c.background,
        },
        heading: {
            marginVertical: 16, minHeight: 66, flexDirection: "row",
            alignItems: "center", justifyContent: "flex-end",
        },
        date: {
            position: "absolute", top: 0, left: 0, color: c.accent,
            fontSize: 13, fontWeight: "800", letterSpacing: 0.6, fontVariant: ["tabular-nums"],
        },
        title: {
            position: "absolute", bottom: 0, left: 0, color: c.text,
            fontSize: 30, lineHeight: 46, fontWeight: "800", letterSpacing: -1.5,
        },
        modeLabel: {
            marginRight: 10, lineHeight: 18,
            fontSize: 12, fontWeight: "700", color: c.muted, marginBottom: 14,
        },
        toggle: {alignSelf: "center", flexShrink: 0, marginBottom: 14},
        navigation: {
            ...surface, flexDirection: "row", gap: 2, padding: 4, borderRadius: 17, marginBottom: 14,
        },
        calendar: {...surface, padding: 10, borderRadius: 21, overflow: "hidden"},

        // 달성률
        progress: {
            backgroundColor: c.progress, padding: 18, borderRadius: 22, marginBottom: 14,
            backgroundImage: `radial-gradient(circle at 84% 0%, transparent 72px, ${c.progressHalo} 73px, ${c.progressHalo} 90px, transparent 91px)`,
        },
        progressLabel: {color: c.progressText, fontSize: 16, fontWeight: "800"},
        progressDetail: {color: c.progressMuted, marginTop: 5, fontSize: 13, fontWeight: "600"},
        percentage: {
            position: "absolute", right: 0, bottom: 18, color: c.progressText,
            fontSize: 40, lineHeight: 49, fontWeight: "800", letterSpacing: -2,
        },

        // 목록과 검색
        create: {marginBottom: 14},
        list: {flex: 1},
        listContent: {paddingBottom: 36},
        input: field,
        section: {marginTop: 5, marginBottom: 10, fontSize: 19, fontWeight: "800", color: c.text},
        empty: {...feedback, ...surface, textAlign: "center", padding: 22, borderRadius: 16},
        loading: feedback,
        error: {...feedback, backgroundColor: c.errorSurface, color: c.error},
        card: {
            ...surface, minHeight: 70, flexDirection: "row", alignItems: "center",
            paddingVertical: 10, paddingLeft: 13, paddingRight: 5, borderRadius: 16, marginBottom: 8,
        },
        checkbox: {width: 24, height: 24, marginRight: 10, borderRadius: 8},
        task: {flex: 1, fontSize: 16, lineHeight: 22, fontWeight: "700", color: c.text},
        timedTask: {paddingBottom: 20},
        completed: {textDecorationLine: "line-through", color: c.muted},
        time: {
            position: "absolute", left: 47, bottom: 12, color: c.muted,
            fontSize: 12, lineHeight: 17, fontWeight: "600", fontVariant: ["tabular-nums"],
        },
        doneTime: {color: c.success},

        // 등록 및 수정 모달
        backdrop: {flex: 1, backgroundColor: "rgba(0,0,0,0.42)", justifyContent: "flex-end",},
        sheet: {
            width: "100%", maxWidth: 560, alignSelf: "center", backgroundColor: c.surface,
            borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 16,
            paddingTop: 16, paddingBottom: 20, gap: 6,
        },
        formTitle: {fontSize: 17, fontWeight: "800", color: c.text, marginBottom: 4},
        picker: {backgroundColor: c.field, padding: 8, borderRadius: 14},
        pressed: {opacity: 0.72},
        disabled: {opacity: 0.48},
    });

    return {
        ...styles,
        placeholder: c.muted,
        checkColor: c.success,
        switchColors: {
            trackColor: {false: c.border, true: c.switchTrack},
            thumbColor: c.progressText, ios_backgroundColor: c.border,
        },
        progressTrack: (rate: number) => ({
            marginTop: 15, height: 8, borderRadius: 4, backgroundColor: c.progressTrack,
            backgroundImage: `linear-gradient(to right, ${c.progressFill} 0%, ${c.progressFill} ${rate}%, ${c.progressTrack} ${rate}%, ${c.progressTrack} 100%)`,
        }),
        buttons: {
            primary: button(c.accent, c.onAccent),
            accent: button(c.accentSurface, c.accent),
            neutral: button(c.field, c.text),
            quiet: button("transparent", c.muted),
            date: button(c.field, c.text, "date"),
            calendar: button(c.accentSurface, c.accent, "date"),
            task: button(c.field, c.text, "task"),
            delete: button("transparent", c.error, "task"),
        },
        calendarTheme: {
            calendarBackground: c.surface, dayTextColor: c.text, monthTextColor: c.text,
            textSectionTitleColor: c.muted, textDisabledColor: c.muted, todayTextColor: c.accent,
            arrowColor: c.accent, selectedDayTextColor: c.onAccent, textMonthFontWeight: "800",
            textDayHeaderFontWeight: "600", textDayFontSize: 15,
        } as const,
        selectedColor: c.accent,
        dotColor: (completed: boolean) => completed ? c.success : c.red,
    };
}

function button(backgroundColor: string, color: string, size?: "date" | "task") {
    return StyleSheet.create({
        container: {
            backgroundColor, minHeight: 44, justifyContent: "center", alignItems: "center",
            paddingHorizontal: 12, paddingVertical: 7, borderRadius: 12,
            ...(size === "date" && {flex: 1, paddingHorizontal: 4}),
            ...(size === "task" && {minWidth: 44, paddingHorizontal: 5, marginLeft: 2}),
        },
        label: {color, fontSize: 14, lineHeight: 19, fontWeight: "700", textAlign: "center"},
    });
}

export const light = createStyles(palettes.light);
export const dark = createStyles(palettes.dark);
export type ScreenStyles = typeof light;
export type ButtonStyle = ReturnType<typeof button>;