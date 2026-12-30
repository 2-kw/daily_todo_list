package project.dailytodo.model.command;

///
/// @param id        할 일 id
/// @param completed 할 일 완료 여부
public record UpdateTodoCompletionCommand(Long id, boolean completed) {}
