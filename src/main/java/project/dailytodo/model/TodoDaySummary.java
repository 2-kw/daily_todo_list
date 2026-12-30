package project.dailytodo.model;

import java.time.LocalDate;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 할 일 일자별 요약
 */
@Getter
@Setter
@NoArgsConstructor
public class TodoDaySummary {

    /**
     * 할 일 날짜
     */
    private LocalDate todoDate;
    /**
     * 할 일 총 개수
     */
    private long totalCount;
    /**
     * 완료된 할 일 개수
     */
    private long completedCount;
}
