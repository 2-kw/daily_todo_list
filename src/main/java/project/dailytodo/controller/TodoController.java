package project.dailytodo.controller;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import project.dailytodo.controller.request.CreateTodoRequest;
import project.dailytodo.controller.request.PostponeTodoRequest;
import project.dailytodo.controller.request.UpdateTodoCompletionRequest;
import project.dailytodo.controller.request.UpdateTodoRequest;
import project.dailytodo.controller.response.FindCalendarSummaryResponse;
import project.dailytodo.controller.response.TodoResponse;
import project.dailytodo.model.Todo;
import project.dailytodo.model.TodoDaySummary;
import project.dailytodo.service.TodoService;

/**
 * 할 일 컨트롤러
 */
@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {
    private final TodoService todoService;

    /**
     * 날짜별 할 일 조회
     * @param date 조회 날짜
     * @return {@link List<TodoResponse>}
     */
    @GetMapping
    public List<TodoResponse> findByDate(@RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return todoService.findByDate(date)
            .stream()
            .map(TodoResponse::fromModel)
            .collect(Collectors.toList());
    }

    /**
     * 할 일 생성
     * @param request {@link CreateTodoRequest}
     * @return {@link TodoResponse}
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TodoResponse create(@Valid @RequestBody CreateTodoRequest request) {
        Todo createdTodo = todoService.create(request.toCommand());
        return TodoResponse.fromModel(createdTodo);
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
     * 월별 할 일 개수 조회
     * @param month {@link YearMonth}
     * @return {@link List<FindCalendarSummaryResponse>}
     */
    @GetMapping("/calendar-summary")
    public List<FindCalendarSummaryResponse> findCalendarSummary(@RequestParam("month") YearMonth month) {
        return todoService.findCalendarSummary(month)
            .stream()
            .map(FindCalendarSummaryResponse::fromModel)
            .collect(Collectors.toList());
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
