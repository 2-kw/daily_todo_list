package project.dailytodo.controller.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import project.dailytodo.model.command.UpdateTodoCompletionCommand;

/**
 * 할 일 완료 여부 업데이트 요청
 */
@Getter
@Setter
public class UpdateTodoCompletionRequest {

    /**
     * 할 일 완료 여부
     */
    @NotNull
    private Boolean completed;

    /**
     * command 객체로 변환
     * @param id 할 일 id
     * @return {@link UpdateTodoCompletionCommand}
     */
    public UpdateTodoCompletionCommand toCommand(Long id) {
        return new UpdateTodoCompletionCommand(id, completed);
    }
}
