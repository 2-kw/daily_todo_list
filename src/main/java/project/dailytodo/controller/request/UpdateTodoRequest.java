package project.dailytodo.controller.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import project.dailytodo.model.command.UpdateTodoCommand;

import java.time.LocalTime;

/**
 * 할 일 수정 요청
 */
@Getter
@Setter
public class UpdateTodoRequest {
    /**
     * 할 일 제목
     */
    @NotBlank
    @Size(max = 200)
    private String title;
    /**
     * 할 일 시간
     */
    private LocalTime todoTime;

    /**
     * command 객체로 변환
     * @param id 할 일 id
     * @return {@link UpdateTodoCommand}
     */
    public UpdateTodoCommand toCommand(Long id) {
        return new UpdateTodoCommand(id, title, todoTime);
    }
}
