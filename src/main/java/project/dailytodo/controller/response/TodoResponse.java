package project.dailytodo.controller.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import project.dailytodo.model.Todo;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * 할 일 응답
 */
@Getter
@RequiredArgsConstructor
public class TodoResponse {
    /**
     * 할 일 ID
     */
    private final Long id;
    /**
     * 할 일 제목
     */
    private final String title;
    /**
     * 할 일 완료 여부
     */
    private final boolean completed;
    /**
     * 할 일 날짜
     */
    private final LocalDate todoDate;
    /**
     * 할 일 시간
     */
    @JsonFormat(pattern = "HH:mm")
    private final LocalTime todoTime;

    /**
     * 모델로부터 {@link Todo} 생성
     * @param todo {@link Todo}
     * @return {@link TodoResponse}
     */
    public static TodoResponse fromModel(Todo todo) {
        return new TodoResponse(todo.getId(), todo.getTitle(), todo.isCompleted(), todo.getTodoDate(), todo.getTodoTime());
    }
}
