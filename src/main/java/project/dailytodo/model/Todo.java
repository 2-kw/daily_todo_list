package project.dailytodo.model;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class Todo {
    /**
     * 할 일 아이디
     */
    private Long id;
    /**
     * 할 일 제목
     */
    private String title;
    /**
     * 할 일 완료 여부
     */
    private boolean completed;
    /**
     * 할 일 생성일자
     */
    private LocalDate todoDate;
    /**
     * 할 일 생성시간
     */
    @JsonFormat(pattern = "HH:mm")
    private LocalTime todoTime;
}
