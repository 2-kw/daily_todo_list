package project.dailytodo.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import project.dailytodo.controller.request.CreateTodoRequest;
import project.dailytodo.controller.request.PostponeTodoRequest;
import project.dailytodo.controller.request.UpdateTodoCompletionRequest;
import project.dailytodo.controller.request.UpdateTodoRequest;
import project.dailytodo.model.Todo;
import project.dailytodo.model.TodoDaySummary;
import project.dailytodo.service.TodoService;

import java.lang.annotation.Retention;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {
    private final TodoService todoService;

    /**
     * 날짜별 할 일 조회
     * @param date 조회 날짜
     * @return {@link List<Todo>}
     */
    @GetMapping
    public List<Todo> findByDate(@RequestParam("date") @DateTimeFormat(iso= DateTimeFormat.ISO.DATE) LocalDate date) {
        return todoService.findByDate(date);
    }

    /**
     * 할 일 생성
     * @param request {@link CreateTodoRequest}
     * @return {@link Todo}
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Todo create(@Valid @RequestBody CreateTodoRequest request) {
        return todoService.create(request.toCommand());
    }

    /**
     * 할 일 완료 여부 수정
     * @param id 할 일 id
     * @param request {@link UpdateTodoCompletionRequest}
     * @return {@link ResponseEntity<Void>}
     */
    @PostMapping("/{id}/completed")
    public ResponseEntity<Void> updateCompletion(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTodoCompletionRequest request
    ) {
        if (!todoService.updateCompleted(request.toCommand(id))) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }

    /**
     * 할 일 수정
     * @param id 할 일 id
     * @param request {@link UpdateTodoRequest}
     * @return {@link ResponseEntity<Void>}
     */
    @PatchMapping("/{id}")
    public ResponseEntity<Void> updateTodo(
            @PathVariable("id") Long id,
            @Valid @RequestBody UpdateTodoRequest request
    ) {
        if(!todoService.updateTodo(request.toCommand(id))) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }

    /**
     * 할 일 삭제
     * @param id 삭제할 할 일 id
     */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id) {
        todoService.deleteById(id);
    }

    /**
     * 알림이 필요한 할 일 목록 조회
     * @return {@link List<Todo>}
     */
    @GetMapping("/reminders")
    public List<Todo> findReminderTodos() {
        return todoService.findReminderTodos();
    }

    /**
     * 월별 할 일 개수 조회
     * @param month {@link YearMonth}
     * @return {@link List<TodoDaySummary>}
     */
    @GetMapping("/calendar-summary")
    public List<TodoDaySummary> findCalendarSummary(@RequestParam("month") YearMonth month) {
        return todoService.findCalendarSummary(month);
    }

    /**
     * 할 일 연기하기
     * @param id 연기할 할 일 id
     * @param request {@link PostponeTodoRequest}
     * @return {@link ResponseEntity<Void>}
     */
    @PatchMapping("/{id}/date")
    public ResponseEntity<Void> postponeTodo(
            @PathVariable("id") Long id,
            @Valid @RequestBody PostponeTodoRequest request
    ) {
        if (!todoService.postponeTodo(request.toCommand(id))) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        return ResponseEntity.noContent().build();
    }
}
