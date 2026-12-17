package project.dailytodo.dao;

import project.dailytodo.model.Todo;
import project.dailytodo.model.TodoDaySummary;
import project.dailytodo.model.command.UpdateTodoCompletionCommand;
import project.dailytodo.model.command.UpdateTodoCommand;

import java.time.LocalDate;
import java.util.List;

public interface TodoMapper {
    /**
     * 할 일 조회
     * @param date 조회할 날짜
     * @return 조회된 할 일 리스트
     */
    List<Todo> findByDate(LocalDate date);

    /**
     * 할 일 추가
     * @param todo 추가할 할 일
     * @return 성공:true, 실패:false
     */
    int insert(Todo todo);

    /**
     * 할 일 완료 여부 수정
     * @param command {@link UpdateTodoCompletionCommand}
     * @return 성공:true, 실패:false
     */
    int updateCompleted(UpdateTodoCompletionCommand command);

    /**
     * 할 일 수정
     * @param command {@link UpdateTodoCommand}
     * @return 성공:true, 실패:false
     */
    int updateTodo(UpdateTodoCommand command);

    /**
     * 할 일 삭제
     *
     * @param id 삭제할 todo id
     */
    void deleteById(Long id);

    /**
     * 할 일 알림용 할 일 조회
     * @return {@link List<Todo>}
     */
    List<Todo> findReminderTodos();

    /**
     * 월별 할 일 개수 조회
     * @param startDate 조회 시작 날짜
     * @param endDate 조회 종료 날짜
     * @return {@link List<TodoDaySummary>}
     */
    List<TodoDaySummary> findCalendarSummary(LocalDate startDate, LocalDate endDate);
}
