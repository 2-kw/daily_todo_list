package project.dailytodo.service;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;
import project.dailytodo.dao.TodoMapper;
import project.dailytodo.model.Todo;
import project.dailytodo.model.TodoDaySummary;
import project.dailytodo.model.command.CreateTodoCommand;
import project.dailytodo.model.command.PostponeTodoCommand;
import project.dailytodo.model.command.UpdateTodoCommand;
import project.dailytodo.model.command.UpdateTodoCompletionCommand;

/**
 * 할 일 서비스
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TodoService {
    private final TodoMapper todoMapper;

    /**
     * 날짜별 할 일 조회
     * @param date 날짜
     * @return {@link List<Todo>}
     */
    public List<Todo> findByDate(LocalDate date) {
        return todoMapper.findByDate(date);
    }

    /**
     * 할 일 생성
     * @param command {@link CreateTodoCommand}
     * @return {@link Todo}
     */
    @Transactional
    public Todo create(CreateTodoCommand command) {
        Todo todo = new Todo();
        todo.setTitle(command.title());
        todo.setCompleted(false);
        todo.setTodoDate(command.todoDate());
        todo.setTodoTime(command.todoTime());

        todoMapper.insertTodo(todo);
        return todo;
    }

    /**
     * 완료 상태 업데이트
     * @param command {@link UpdateTodoCompletionCommand}
     * @return {성공:true, 실패:false}
     */
    @Transactional
    public boolean updateCompleted(UpdateTodoCompletionCommand command) {
        return todoMapper.updateCompleted(command) > 0;
    }

    /**
     * 할 일 수정
     * @param command {@link UpdateTodoCommand}
     * @return {성공:true, 실패:false}
     */
    @Transactional
    public boolean updateTodo(UpdateTodoCommand command) {
        return todoMapper.updateTodo(command) > 0;
    }

    /**
     * 할 일 삭제
     * @param id 삭제할 할 일 id
     */
    @Transactional
    public void deleteById(Long id) {
        todoMapper.deleteById(id);
    }

    /**
     * 월별 할 일 개수 조회
     * @param month {@link YearMonth}
     * @return {@link List<TodoDaySummary>}
     */
    public List<TodoDaySummary> findCalendarSummary(YearMonth month) {
        LocalDate startDate = month.atDay(1);
        LocalDate endDate = month.plusMonths(1).atDay(1);

        return todoMapper.findCalendarSummary(startDate, endDate);
    }

    /**
     * 할 일 연기하기
     * @param command {@link PostponeTodoCommand}
     * @return 영향받은 행의 수
     */
    @Transactional
    public boolean postponeTodo(PostponeTodoCommand command) {
        return todoMapper.postponeTodo(command) > 0;
    }
}
