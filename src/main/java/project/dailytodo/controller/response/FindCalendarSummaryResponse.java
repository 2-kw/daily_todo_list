package project.dailytodo.controller.response;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import project.dailytodo.model.TodoDaySummary;

import java.time.LocalDate;

@Getter
@RequiredArgsConstructor

/**
 * 달력 요약 정보 응답
 */
public class FindCalendarSummaryResponse {
    /**
     * 할 일 날짜
     */
    private final LocalDate todoDate;
    /**
     * 할 일 총 개수
     */
    private final long totalCount;
    /**
     * 완료한 할 일 개수
     */
    private final long completedCount;

    /**
     * 모델로부터 {@link TodoDaySummary} 생성
     * @param summary {@link TodoDaySummary}
     * @return {@link FindCalendarSummaryResponse}
     */
    public static FindCalendarSummaryResponse fromModel(TodoDaySummary summary) {
        return new FindCalendarSummaryResponse(summary.getTodoDate(), summary.getTotalCount(), summary.getCompletedCount());
    }
}
