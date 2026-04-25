package se.edugrade.java25.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import se.edugrade.java25.backend.model.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);
    boolean existByUsername(String username);
    boolean existByEmail(String email);
}
