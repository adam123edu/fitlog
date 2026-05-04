package se.edugrade.java25.backend.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import se.edugrade.java25.backend.exception.ForbiddenException;
import se.edugrade.java25.backend.exception.UserNotFoundException;
import se.edugrade.java25.backend.model.User;
import se.edugrade.java25.backend.model.Workout;
import se.edugrade.java25.backend.repository.UserRepository;
import se.edugrade.java25.backend.repository.WorkoutRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("WorkoutService")
class WorkoutServiceTest {

    @Mock
    private WorkoutRepository workoutRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private WorkoutService workoutService;

    private User testUser;
    private Workout testWorkout;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("testuser");

        testWorkout = new Workout();
        testWorkout.setId(1L);
        testWorkout.setType("Running");
        testWorkout.setDurationMinutes(30);
        testWorkout.setDate(LocalDate.now());
        testWorkout.setUser(testUser);
    }

    @Test
    @DisplayName("returns workouts for user")
    void getWorkoutsForUser_success() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(workoutRepository.findByUserId(1L)).thenReturn(List.of(testWorkout));

        List<Workout> result = workoutService.getWorkoutsForUser("testuser");

        assertEquals(1, result.size());
        assertEquals("Running", result.get(0).getType());
    }

    @Test
    @DisplayName("throws exception when user not found")
    void getWorkoutsForUser_userNotFound_throwsException() {
        when(userRepository.findByUsername("unknown")).thenReturn(Optional.empty());

        assertThrows(UserNotFoundException.class,
                () -> workoutService.getWorkoutsForUser("unknown"));
    }

    @Test
    @DisplayName("adds workout for user")
    void addWorkout_success() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(workoutRepository.save(any(Workout.class))).thenReturn(testWorkout);

        Workout result = workoutService.addWorkout("testuser", testWorkout);

        assertNotNull(result);
        assertEquals("Running", result.getType());
        verify(workoutRepository).save(any(Workout.class));
    }

    @Test
    @DisplayName("deletes workout when user is the owner")
    void deleteWorkout_success() {
        when(workoutRepository.findById(1L)).thenReturn(Optional.of(testWorkout));

        workoutService.deleteWorkout(1L, "testuser");

        verify(workoutRepository).delete(testWorkout);
    }

    @Test
    @DisplayName("throws exception when user tries to delete another user's workout")
    void deleteWorkout_notOwner_throwsException() {
        when(workoutRepository.findById(1L)).thenReturn(Optional.of(testWorkout));

        assertThrows(ForbiddenException.class,
                () -> workoutService.deleteWorkout(1L, "otheruser"));

        verify(workoutRepository, never()).delete(any());
    }

    @Test
    @DisplayName("throws exception when workout not found on delete")
    void deleteWorkout_workoutNotFound_throwsException() {
        when(workoutRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> workoutService.deleteWorkout(99L, "testuser"));
    }
}