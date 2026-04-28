package se.edugrade.java25.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDate;

@Data
public class WorkoutRequest {

    @NotBlank(message = "Workout type is required")
    private String type;

    @Positive(message = "Duration must be positive")
    private int durationMinutes;

    @NotNull(message = "Date is required")
    private LocalDate date;

    private String notes;
}
