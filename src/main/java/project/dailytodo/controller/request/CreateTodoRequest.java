package project.dailytodo.controller.request;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import project.dailytodo.model.command.CreateTodoCommand;

/**
 * 할 일 생성 요청
 */
@Getter
@Setter
public class CreateTodoRequest {

    /**
     * 할 일 제목
     */
    @NotBlank
    @Size(max = 200)
    private String title;
    /**
     * 할 일 날짜
     */
    @NotNull
    private LocalDate todoDate;
    /**
     * 할 일 시간
     */
    private LocalTime todoTime;

    /**
     * command 객체로 변환
     * @return {@link CreateTodoCommand}
     */
    public CreateTodoCommand toCommand() {
        return new CreateTodoCommand(title, todoDate, todoTime);
    }
}
