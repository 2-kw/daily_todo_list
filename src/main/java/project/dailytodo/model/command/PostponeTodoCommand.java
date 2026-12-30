package project.dailytodo.model.command;

import java.time.LocalDate;

///
/// @param id       요청할 할 일의 ID
/// @param todoDate 요청할 할 일의 날짜
public record PostponeTodoCommand(Long id, LocalDate todoDate) {}
