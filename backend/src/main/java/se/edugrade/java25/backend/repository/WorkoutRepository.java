package se.edugrade.java25.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import se.edugrade.java25.backend.model.Workout;

import java.util.List;

public interface WorkoutRepository extends JpaRepository<Workout, Long> {

    List<Workout> findByUserId(Long userId);
}
