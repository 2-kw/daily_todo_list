package project.dailytodo.model.command;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class UpdateTodoCompletionCommand {

    /**
     * 할 일 id
     */
    private final Long id;
    /**
     * 할 일 완료 여부
     */
    private final boolean completed;
}
