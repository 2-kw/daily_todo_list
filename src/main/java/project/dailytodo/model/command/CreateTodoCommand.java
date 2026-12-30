package project.dailytodo.model.command;

import java.time.LocalDate;
import java.time.LocalTime;

/// @param title    할 일 제목
/// @param todoDate 할 일 날짜
/// @param todoTime 할 일 시간
public record CreateTodoCommand(String title, LocalDate todoDate, LocalTime todoTime) {}
