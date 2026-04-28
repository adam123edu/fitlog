package se.edugrade.java25.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDate;

@Data
@AllArgsConstructor
public class WorkoutResponse {

    private Long id;
    private String type;
    private int durationMinutes;
    private LocalDate date;
    private String notes;

}
