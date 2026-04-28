package se.edugrade.java25.backend.controller;


import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import se.edugrade.java25.backend.dto.WorkoutRequest;
import se.edugrade.java25.backend.dto.WorkoutResponse;
import se.edugrade.java25.backend.model.Workout;
import se.edugrade.java25.backend.service.WorkoutService;

import java.util.List;

@RestController
@RequestMapping("/api/workouts")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class WorkoutController {

    private final WorkoutService workoutService;

    @GetMapping
    public ResponseEntity<List<WorkoutResponse>> getWorkouts(Authentication authentication) {
        List<WorkoutResponse> workouts = workoutService
                .getWorkoutsForUser(authentication.getName())
                .stream()
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(workouts);
    }

    @PostMapping
    public ResponseEntity<WorkoutResponse> addWorkout(
            @Valid @RequestBody WorkoutRequest request,
            Authentication authentication) {

        Workout workout = new Workout();
        workout.setType(request.getType());
        workout.setDurationMinutes(request.getDurationMinutes());
        workout.setDate(request.getDate());
        workout.setNotes(request.getNotes());

        Workout saved = workoutService.addWorkout(authentication.getName(), workout);
        return ResponseEntity.ok(toResponse(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWorkout(
            @PathVariable Long id,
            Authentication authentication) {
        workoutService.deleteWorkout(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    private WorkoutResponse toResponse(Workout workout) {
        return new WorkoutResponse(
                workout.getId(),
                workout.getType(),
                workout.getDurationMinutes(),
                workout.getDate(),
                workout.getNotes()
        );
    }
}
