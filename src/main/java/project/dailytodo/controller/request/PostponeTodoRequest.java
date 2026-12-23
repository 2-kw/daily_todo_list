package project.dailytodo.controller.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import project.dailytodo.model.command.PostponeTodoCommand;

import java.time.LocalDate;

@Getter
@Setter
public class PostponeTodoRequest {

    /**
     * 요청할 할 일의 날짜
     */
    @NotNull
    private LocalDate todoDate;


    /**
     * command로 변환
     * @param id 요청할 할 일의 ID
     * @return {@link PostponeTodoCommand}
     */
    public PostponeTodoCommand toCommand(Long id) {
        return new PostponeTodoCommand(id, todoDate);
    }
}
