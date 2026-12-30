package project.dailytodo.model.command;

import java.time.LocalTime;

///
/// @param id       할 일 id
/// @param title    할 일 제목
/// @param todoTime 할 일 시간
public record UpdateTodoCommand(Long id, String title, LocalTime todoTime) {}
