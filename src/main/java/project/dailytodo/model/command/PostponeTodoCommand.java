package project.dailytodo.model.command;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;

@Getter
@RequiredArgsConstructor
public class PostponeTodoCommand {

    /**
     * 요청할 할 일의 ID
     */
    private final Long id;
    /**
     * 요청할 할 일의 날짜
     */
    private final LocalDate todoDate;
}
