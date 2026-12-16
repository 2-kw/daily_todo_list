package project.dailytodo.model.command;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@RequiredArgsConstructor
public class CreateTodoCommand {

    /**
     * 할 일 제목
     */
    private final String title;
    /**
     * 할 일 날짜
     */
    private final LocalDate todoDate;
    /**
     * 할 일 시간
     */
    private final LocalTime todoTime;
}
