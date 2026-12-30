package project.dailytodo;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;
import project.dailytodo.dao.TodoMapper;
import project.dailytodo.model.Todo;
import project.dailytodo.model.TodoDaySummary;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class TodoControllerTest {
    private static final String DATE = "2026-12-31";
    private static final String NEXT = "2027-01-01";

    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private TodoMapper todoMapper;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp(@Autowired WebApplicationContext context) {
        mockMvc = MockMvcBuilders.webAppContextSetup(context).build();
    }

    @Test
    @DisplayName("할 일을 저장하면 ID가 발급되고 미완료로 저장")
    void whenSaveTodo_thenUnCompletedTodo() throws Exception {
        String title = "Test Work1";
        MvcResult mvcResult = mockMvc.perform(post("/api/todos")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", title, "todoDate", DATE, "todoTime", "09:30"))))
            .andDo(print())
            .andExpect(status().isCreated())
            .andReturn();

        Todo todo = objectMapper.readValue(mvcResult.getResponse().getContentAsByteArray(), Todo.class);

        assertThat(todo.getId()).isNotNull();
        assertThat(todo.getTitle()).isEqualTo(title);
        assertThat(todo.getTodoDate()).isEqualTo(LocalDate.parse(DATE));
        assertThat(todo.getTodoTime()).isEqualTo(LocalTime.of(9, 30));
        assertThat(todo.isCompleted()).isFalse();
        assertThat(todoMapper.findByDate(LocalDate.parse(DATE)).getFirst().getId()).isEqualTo(todo.getId());
    }

    @Test
    @DisplayName("200자 제목은 등록 가능")
    void whenTitleHas200Characters_thenCreated() throws Exception {
        String title = "가".repeat(200);
        mockMvc.perform(post("/api/todos")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", title, "todoDate", DATE, "todoTime", "09:30"))))
        .andDo(print())
        .andExpect(status().isCreated());

        assertThat(todoMapper.findByDate(LocalDate.parse(DATE)).getFirst().getTitle()).isEqualTo(title);
    }

    @Test
    @DisplayName("해당 날짜의 할 일만 등록순으로 조회")
    @Sql("/sql/todo-controller-test.sql")
    void whenFindByDate_thenReturnMatchingTodosInOrder() throws Exception {
        MvcResult mvcResult = mockMvc.perform(get("/api/todos")
                .param("date", DATE))
            .andDo(print())
            .andExpect(status().isOk())
            .andReturn();

        Todo[] todos = objectMapper.readValue(mvcResult.getResponse().getContentAsByteArray(), Todo[].class);

        assertThat(todos).hasSize(3);
        assertThat(todos[0].getId()).isEqualTo(101L);
        assertThat(todos[1].getId()).isEqualTo(102L);
        assertThat(todos[2].getId()).isEqualTo(103L);
    }

    @Test
    @DisplayName("공백 제목, 200자 초과, 날짜 누락은 등록 불가능")
    void whenInvalidCreateRequest_thenBadRequest() throws Exception {
        mockMvc.perform(post("/api/todos")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", "   ", "todoDate", DATE))))
            .andDo(print())
            .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/todos")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", "가".repeat(201), "todoDate", DATE))))
            .andDo(print())
            .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/todos")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", "날짜 누락"))))
            .andDo(print())
            .andExpect(status().isBadRequest());

        assertThat(todoMapper.findByDate(LocalDate.parse(DATE))).isEmpty();
    }

    @Test
    @DisplayName("완료 여부가 변경 테스트")
    @Sql("/sql/todo-controller-test.sql")
    void whenToggleCompletion_thenPersistEachChange() throws Exception {
        mockMvc.perform(post("/api/todos/101/completed")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("completed", true))))
            .andDo(print())
            .andExpect(status().isNoContent());

        assertThat(todoMapper.findByDate(LocalDate.parse(DATE)).getFirst().isCompleted()).isTrue();

        mockMvc.perform(post("/api/todos/101/completed")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("completed", false))))
            .andDo(print())
            .andExpect(status().isNoContent());

        assertThat(todoMapper.findByDate(LocalDate.parse(DATE)).getFirst().isCompleted()).isFalse();
    }

    @Test
    @DisplayName("없는 할 일의 수정과 완료 요청은 404를 반환")
    void whenTodoMissing_thenNotFound() throws Exception {
        mockMvc.perform(patch("/api/todos/999")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", "수정"))))
            .andDo(print())
            .andExpect(status().isNotFound());

        mockMvc.perform(post("/api/todos/999/completed")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("completed", true))))
            .andDo(print())
            .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("정상 삭제 테스트")
    @Sql("/sql/todo-controller-test.sql")
    void whenDeleteTodo_thenRemoveOnlyTarget() throws Exception {
        mockMvc.perform(delete("/api/todos/101"))
            .andDo(print())
            .andExpect(status().isNoContent());

        var remaining = todoMapper.findByDate(LocalDate.parse(DATE));
        assertThat(remaining).hasSize(2);
        assertThat(remaining.get(0).getId()).isEqualTo(102L);
        assertThat(remaining.get(1).getId()).isEqualTo(103L);
    }

    @Test
    @DisplayName("할 일 미루기 테스트")
    @Sql("/sql/todo-controller-test.sql")
    void whenPostponeAtYearEnd_thenKeepTime() throws Exception {
        mockMvc.perform(patch("/api/todos/101/date")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("todoDate", NEXT))))
            .andDo(print())
            .andExpect(status().isNoContent());

        assertThat(todoMapper.findByDate(LocalDate.parse(DATE))).hasSize(2);
        Todo moved = todoMapper.findByDate(LocalDate.parse(NEXT)).getFirst();
        assertThat(moved.getId()).isEqualTo(101L);
        assertThat(moved.getTodoTime()).isEqualTo(LocalTime.of(18, 30));
    }

    @ParameterizedTest
    @ValueSource(strings = {"2026-12-30", DATE, "2027-01-02"})
    @DisplayName("다음날이 아닐 경우 미루기 거절")
    @Sql("/sql/todo-controller-test.sql")
    void whenNotNextDay_thenConflict(String target) throws Exception {
        mockMvc.perform(patch("/api/todos/101/date")
                .contentType(APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("todoDate", target))))
            .andDo(print())
            .andExpect(status().isConflict());

        assertThat(todoMapper.findByDate(LocalDate.parse(DATE)).getFirst().getId()).isEqualTo(101L);
    }

    @Test
    @DisplayName("해당 월의 첫날부터 말일까지 날짜별로 집계한다")
    @Sql("/sql/todo-controller-test.sql")
    void whenFindCalendarSummary_thenCountByDay() throws Exception {
        MvcResult mvcResult = mockMvc.perform(get("/api/todos/calendar-summary")
                        .param("month", "2026-12"))
                .andDo(print())
                .andExpect(status().isOk())
                .andReturn();

        TodoDaySummary[] days = objectMapper.readValue(
                mvcResult.getResponse().getContentAsByteArray(), TodoDaySummary[].class);

        assertThat(days).hasSize(2);
        assertThat(days[0].getTodoDate()).isEqualTo(LocalDate.of(2026, 12, 1));
        assertThat(days[0].getTotalCount()).isEqualTo(1);
        assertThat(days[0].getCompletedCount()).isEqualTo(0);
        assertThat(days[1].getTodoDate()).isEqualTo(LocalDate.parse(DATE));
        assertThat(days[1].getTotalCount()).isEqualTo(3);
        assertThat(days[1].getCompletedCount()).isEqualTo(1);
    }
}
