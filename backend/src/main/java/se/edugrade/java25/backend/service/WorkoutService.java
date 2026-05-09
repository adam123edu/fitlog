package se.edugrade.java25.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import se.edugrade.java25.backend.exception.ForbiddenException;
import se.edugrade.java25.backend.exception.UserNotFoundException;
import se.edugrade.java25.backend.exception.WorkoutNotFoundException;
import se.edugrade.java25.backend.model.User;
import se.edugrade.java25.backend.model.Workout;
import se.edugrade.java25.backend.repository.UserRepository;
import se.edugrade.java25.backend.repository.WorkoutRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutService {

    private final WorkoutRepository workoutRepository;
    private final UserRepository userRepository;

    public List<Workout> getWorkoutsForUser(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UserNotFoundException("User not found: " + username));
        return workoutRepository.findByUserId(user.getId());
    }

    public Workout addWorkout(String username, Workout workout) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UserNotFoundException("User not found: " + username));
        workout.setUser(user);
        return workoutRepository.save(workout);
    }

    public Workout updateWorkout(Long workoutId, String username, Workout updates) {
        Workout workout = workoutRepository.findById(workoutId)
                .orElseThrow(() -> new WorkoutNotFoundException("Workout not found with id: " + workoutId));
        if (!workout.getUser().getUsername().equals(username)) {
            throw new ForbiddenException("Not authorized to edit this workout");
        }
        workout.setType(updates.getType());
        workout.setDurationMinutes(updates.getDurationMinutes());
        workout.setDate(updates.getDate());
        workout.setNotes(updates.getNotes());
        return workoutRepository.save(workout);
    }

    public void deleteWorkout(Long workoutId, String username) {
        Workout workout = workoutRepository.findById(workoutId)
                .orElseThrow(() -> new WorkoutNotFoundException("Workout not found with id: " + workoutId));
        if (!workout.getUser().getUsername().equals(username)) {
            throw new ForbiddenException("Not authorized to delete this workout");
        }
        workoutRepository.delete(workout);
    }
}
